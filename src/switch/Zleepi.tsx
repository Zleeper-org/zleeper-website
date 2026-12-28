import React, { useEffect, useRef, useState } from 'react';
import { Koala } from '../home/ui';
import { CTA, ZLEEPI, ZLEEPI_CHAT, ZLEEPI_STARTERS } from './copy';
import { FUNNEL_EVENTS, SIGNUP_URL, startSignup, track } from './track';
import { Icon } from './ui';

/**
 * Optional helper that feels like a chat: the visitor picks a question, Zleepi "types" for a
 * moment and answers in short bubbles, then suggests what owners usually ask next.
 * Answers are written in copy.ts (no AI call, no sign-up). The full Zleepi lives in the CRS.
 */

type Msg = { id: number; who: 'you' | 'z'; text: string };

const BY_ID = Object.fromEntries(ZLEEPI_CHAT.map((c) => [c.id, c]));
const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
/** Typing time for a bubble: about a second at most, a little longer for longer text. */
const typingMs = (text: string) => (reduceMotion() ? 150 : Math.min(1000, 450 + text.length * 3));

const Bubble: React.FC<{ who: 'you' | 'z'; children: React.ReactNode }> = ({ who, children }) =>
  who === 'you' ? (
    <div className="flex justify-end lp-pop">
      <p className="max-w-[85%] bg-zblue text-white rounded-2xl rounded-br-md px-3 py-2 text-[14px] font-semibold">{children}</p>
    </div>
  ) : (
    <div className="flex items-end gap-2 lp-pop">
      <Koala className="w-7 h-7 shrink-0" />
      <p className="max-w-[85%] bg-white border-2 border-ink rounded-2xl rounded-bl-md px-3 py-2 text-[14px] font-medium text-ink leading-relaxed">{children}</p>
    </div>
  );

const Typing: React.FC = () => (
  <div className="flex items-end gap-2 lp-pop" role="status" aria-label={ZLEEPI.typing}>
    <Koala className="w-7 h-7 shrink-0" />
    <span className="bg-white border-2 border-ink rounded-2xl rounded-bl-md px-3 py-2.5 inline-flex gap-1">
      {[0, 1, 2].map((i) => (
        <span key={i} className="w-2 h-2 rounded-full bg-ink/50 lp-dot" style={{ animationDelay: `${i * 0.15}s` }} />
      ))}
    </span>
  </div>
);

export const ZleepiHelper: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [asked, setAsked] = useState<string[]>([]);
  const [suggest, setSuggest] = useState<string[]>([]);
  const timers = useRef<number[]>([]);
  const nextId = useRef(1);
  const end = useRef<HTMLDivElement>(null);
  const greeted = useRef(false);

  const later = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  /** Zleepi types, then sends each bubble in turn, then shows the suggestions. */
  const say = (texts: string[], then: string[]) => {
    setSuggest([]);
    let t = 0;
    texts.forEach((text, i) => {
      later(t, () => setTyping(true));
      t += typingMs(text) + (i ? 150 : 0);
      later(t, () => {
        setTyping(false);
        setMsgs((m) => [...m, { id: nextId.current++, who: 'z', text }]);
      });
      t += 120;
    });
    later(t, () => setSuggest(then));
  };

  useEffect(() => {
    if (!open) return;
    track(FUNNEL_EVENTS.zleepiOpened, {}, 'zleepi');
    if (!greeted.current) {
      greeted.current = true;
      say(ZLEEPI.hello, ZLEEPI_STARTERS);
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, onClose]);

  useEffect(() => {
    end.current?.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'end' });
  }, [msgs, typing, suggest]);

  const ask = (id: string) => {
    const c = BY_ID[id];
    if (!c || typing) return;
    const nowAsked = [...asked, id];
    setAsked(nowAsked);
    setMsgs((m) => [...m, { id: nextId.current++, who: 'you', text: c.q }]);
    track(FUNNEL_EVENTS.zleepiQuestion, { question: id, n: nowAsked.length });
    // Follow-ups first, then anything not asked yet, at most three.
    const rest = ZLEEPI_CHAT.map((x) => x.id);
    const next = [...c.next, ...rest].filter((x, i, all) => !nowAsked.includes(x) && all.indexOf(x) === i).slice(0, 3);
    later(250, () => say(c.a, next));
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-label="Zleepi"
      className="fixed z-50 inset-x-3 bottom-20 sm:inset-x-auto sm:right-6 sm:bottom-24 sm:w-[390px] h-[min(70vh,600px)] flex flex-col bg-white rounded-3xl stk-lg overflow-hidden lp-pop"
    >
      <div className="flex items-center gap-2 px-4 py-3 bg-zblue border-b-[3px] border-ink">
        <Koala className="w-9 h-9" />
        <div className="leading-tight">
          <p className="font-display font-extrabold text-white text-[17px]">Zleepi</p>
          <p className="text-[11.5px] font-semibold text-white/75 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-zmint" /> {typing ? `${ZLEEPI.typing}…` : 'Online'}
          </p>
        </div>
        <button type="button" onClick={onClose} aria-label={ZLEEPI.close} className="ml-auto w-8 h-8 rounded-lg bg-white stk-sm flex items-center justify-center">
          <Icon name="close" className="text-[18px] text-ink" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-2.5 bg-[#f6fafd]" aria-live="polite">
        {msgs.map((m) => <Bubble key={m.id} who={m.who}>{m.text}</Bubble>)}
        {typing && <Typing />}

        {!typing && asked.length >= 2 && suggest.length > 0 && (
          <div className="ml-9 lp-pop bg-zmoon/30 border-2 border-ink rounded-2xl p-3">
            <p className="text-[13px] font-semibold text-ink">{ZLEEPI.ctaLead}</p>
            <a
              href={SIGNUP_URL}
              onClick={() => startSignup('zleepi', { questions: asked.length })}
              className="stk-btn mt-2 inline-flex items-center gap-1.5 rounded-xl bg-zblue text-white px-3 py-2 text-[14px] font-extrabold"
            >
              {CTA.trial} <Icon name="arrow_forward" className="text-[18px]" />
            </a>
          </div>
        )}

        {!typing && suggest.length > 0 && (
          <div className="pt-1 flex flex-col items-end gap-1.5">
            {suggest.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => ask(id)}
                className="lp-pop text-right max-w-[90%] rounded-2xl rounded-br-md border-2 border-zblue bg-white px-3 py-2 text-[13.5px] font-bold text-zblue hover:bg-zblue hover:text-white transition-colors"
              >
                {BY_ID[id].q}
              </button>
            ))}
          </div>
        )}

        {!typing && msgs.length > 2 && suggest.length === 0 && (
          <p className="text-[12.5px] font-semibold text-ink/60 pt-1">{ZLEEPI.more}</p>
        )}
        <div ref={end} />
      </div>
    </div>
  );
};
