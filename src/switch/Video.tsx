import React, { useEffect, useRef, useState } from 'react';
import { VIDEO } from './copy';
import { FUNNEL_EVENTS, track } from './track';
import { Icon } from './ui';

// Brand video in the hero's right column, above the "included" card. It plays muted and on a
// loop by itself (browsers only allow muted autoplay); visitors can turn the sound on in the
// player or with the "Nyalakan suara" button, which restarts the video with sound. Until the page has finished loading it shows the thumbnail, so the YouTube player
// doesn't slow down the first paint.
export const Video: React.FC = () => {
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);
  const [sound, setSound] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  const id = VIDEO.youtubeId;

  // Commands to the YouTube player (enablejsapi=1), sent with postMessage.
  const send = (func: string, args: unknown[] = []) =>
    frame.current?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args }), 'https://www.youtube-nocookie.com');

  const unmute = () => {
    send('seekTo', [0, true]);
    send('unMute');
    send('setVolume', [100]);
    send('playVideo');
    setSound(true);
    track(FUNNEL_EVENTS.videoUnmuted, { video: id }, 'video-unmuted');
  };

  useEffect(() => {
    const start = () => setLoad(true);
    if (document.readyState === 'complete') return start();
    window.addEventListener('load', start, { once: true });
    return () => window.removeEventListener('load', start);
  }, []);

  return (
    <div id="video" className="scroll-mt-24 w-full aspect-video bg-ink rounded-3xl stk-lg overflow-hidden relative">
      <img
        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        alt=""
        width={480}
        height={360}
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover"
      />
      {load && (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&rel=0&playsinline=1&enablejsapi=1`}
          title={VIDEO.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          ref={frame}
          onLoad={() => setReady(true)}
          className="absolute inset-0 w-full h-full"
        />
      )}
      {ready && !sound && (
        <button
          type="button"
          onClick={unmute}
          className="absolute left-3 bottom-3 stk-btn inline-flex items-center gap-1.5 rounded-full bg-white text-ink pl-2.5 pr-3.5 py-1.5 text-[13px] sm:text-[14px] font-extrabold"
        >
          <Icon name="volume_up" className="text-[20px]" /> {VIDEO.unmute}
        </button>
      )}
    </div>
  );
};
