import React, { useState, useEffect } from 'react';
import { getMetaConfig, saveMetaConfig, trackMetaEvent, trackDemoLeadEvent } from '../utils/metaPixel';

interface MetaAdsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MetaAdsModal: React.FC<MetaAdsModalProps> = ({ isOpen, onClose }) => {
  const [pixelId, setPixelId] = useState('');
  const [capiToken, setCapiToken] = useState('');
  const [testCode, setTestCode] = useState('');
  const [enabled, setEnabled] = useState(true);

  const [testStatus, setTestStatus] = useState<string | null>(null);
  const [testLog, setTestLog] = useState<any>(null);
  const [isTesting, setIsTesting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const config = getMetaConfig();
      setPixelId(config.pixelId);
      setCapiToken(config.capiToken);
      setTestCode(config.testEventCode);
      setEnabled(config.enabled);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    saveMetaConfig({
      pixelId,
      capiToken,
      testEventCode: testCode,
      enabled,
    });
    setTestStatus('Configuration saved successfully! Meta Pixel re-initialized.');
    setTimeout(() => setTestStatus(null), 3000);
  };

  const handleFireTestLead = async () => {
    setIsTesting(true);
    setTestStatus('Firing test Meta "Lead" & Custom "DemoFormSubmitted" event...');
    setTestLog(null);

    try {
      const result = await trackDemoLeadEvent({
        name: 'Meta Ads Tester',
        email: 'test.lead@example.com',
        phone: '+15550192834',
        location: 'Bali, Indonesia',
        propertyType: 'Boutique Hotel',
      });

      setTestLog(result);
      setTestStatus('✅ Test Lead event fired successfully! Check server CAPI logs below & Meta Events Manager.');
    } catch (err: any) {
      setTestStatus(`❌ Error firing test event: ${err?.message || 'Failed'}`);
    } finally {
      setIsTesting(false);
    }
  };

  const handleFireTestCustomEvent = async () => {
    setIsTesting(true);
    setTestStatus('Firing test Meta "CompleteRegistration" event...');
    setTestLog(null);

    try {
      const result = await trackMetaEvent({
        eventName: 'CompleteRegistration',
        eventId: `test_reg_${Date.now()}`,
        userData: {
          email: 'sample.register@zleeperglobal.com',
          fullName: 'Zleeper Test Resort',
          location: 'Singapore',
        },
        customData: {
          content_name: 'Meta CAPI Verification',
          status: 'verified',
        },
      });

      setTestLog(result);
      setTestStatus('✅ Test CompleteRegistration event fired successfully!');
    } catch (err: any) {
      setTestStatus(`❌ Error firing test event: ${err?.message || 'Failed'}`);
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden border border-slate-200">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-slate-950 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#0058bc] text-white rounded-2xl flex items-center justify-center shadow-lg">
              <span className="material-symbols-outlined text-[24px]">ads_click</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-extrabold text-white">Meta Ads Pixel &amp; CAPI Settings</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold border border-blue-500/30">
                  Dual-Tracking Ready
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Configure Meta Pixel (Browser) &amp; Conversions API (Server-side CAPI) for form submissions &amp; leads.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
          >
            <span className="material-symbols-outlined text-[24px]">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 p-5 sm:p-6 overflow-y-auto space-y-6 bg-slate-50">
          {/* Status Message */}
          {testStatus && (
            <div className={`p-4 rounded-2xl text-xs font-bold flex items-center gap-2 border ${
              testStatus.includes('❌') ? 'bg-red-50 text-red-800 border-red-200' : 'bg-emerald-50 text-emerald-800 border-emerald-200'
            }`}>
              <span className="material-symbols-outlined text-[18px]">
                {testStatus.includes('❌') ? 'error' : 'check_circle'}
              </span>
              <span>{testStatus}</span>
            </div>
          )}

          {/* Config form */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900">Meta Pixel &amp; CAPI Credentials</h3>
                <p className="text-xs text-slate-500">Enter your Meta Business Manager credentials below.</p>
              </div>

              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={enabled}
                  onChange={(e) => setEnabled(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#0058bc]"></div>
                <span className="ml-2 text-xs font-extrabold text-slate-700">
                  {enabled ? 'Active' : 'Disabled'}
                </span>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-extrabold text-slate-700 uppercase tracking-wider block">
                  Meta Pixel ID
                </label>
                <input
                  type="text"
                  value={pixelId}
                  onChange={(e) => setPixelId(e.target.value)}
                  placeholder="e.g. 102938475610293"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold text-slate-900 outline-none focus:bg-white focus:border-[#0058bc]"
                />
                <p className="text-[11px] text-slate-500">Used for browser-side Meta Pixel (`fbq` tracking)</p>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-extrabold text-slate-700 uppercase tracking-wider block">
                  Test Event Code (Optional)
                </label>
                <input
                  type="text"
                  value={testCode}
                  onChange={(e) => setTestCode(e.target.value)}
                  placeholder="e.g. TEST12345"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold text-slate-900 outline-none focus:bg-white focus:border-[#0058bc]"
                />
                <p className="text-[11px] text-slate-500">Found in Meta Events Manager &gt; Test Events tab</p>
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-extrabold text-slate-700 uppercase tracking-wider block">
                  CAPI Access Token (Server Token)
                </label>
                <input
                  type="password"
                  value={capiToken}
                  onChange={(e) => setCapiToken(e.target.value)}
                  placeholder="e.g. EAAG..."
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold text-slate-900 outline-none focus:bg-white focus:border-[#0058bc]"
                />
                <p className="text-[11px] text-slate-500">
                  Optional. Generated in Meta Events Manager &gt; Settings &gt; Conversions API &gt; Generate Access Token. If left blank, server CAPI logs and validates events in test mode.
                </p>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={handleSave}
                className="px-5 py-2.5 bg-[#0058bc] text-white text-xs font-extrabold rounded-xl hover:bg-[#004493] transition-all shadow-md glow-primary flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[16px]">save</span>
                Save Meta Ads Settings
              </button>
            </div>
          </div>

          {/* Test Action Panel */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">Live Test Conversion Firing</h3>
              <p className="text-xs text-slate-500">
                Trigger simulated Meta Ads custom events to verify Pixel + CAPI SHA-256 hashing and deduplication.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleFireTestLead}
                disabled={isTesting}
                className="px-4 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-[#0058bc] transition-all disabled:opacity-50 flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[16px] text-emerald-400">send</span>
                Test "Lead" &amp; "DemoFormSubmitted" Event
              </button>

              <button
                onClick={handleFireTestCustomEvent}
                disabled={isTesting}
                className="px-4 py-2.5 bg-slate-100 text-slate-800 rounded-xl text-xs font-bold hover:bg-slate-200 transition-all disabled:opacity-50 flex items-center gap-2 border border-slate-300"
              >
                <span className="material-symbols-outlined text-[16px] text-blue-600">published_with_changes</span>
                Test "CompleteRegistration" Event
              </button>
            </div>

            {testLog && (
              <div className="mt-3 p-4 bg-slate-950 text-slate-200 rounded-2xl text-[11px] font-mono overflow-x-auto space-y-2 border border-slate-800">
                <div className="text-emerald-400 font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">terminal</span>
                  <span>Event Dispatch Output Log:</span>
                </div>
                <pre>{JSON.stringify(testLog, null, 2)}</pre>
              </div>
            )}
          </div>

          {/* Conversion Details Summary */}
          <div className="bg-blue-50/70 p-4 sm:p-5 rounded-2xl border border-blue-200/80 text-xs text-slate-800 space-y-2">
            <h4 className="font-extrabold text-[#0058bc] flex items-center gap-1.5 text-sm">
              <span className="material-symbols-outlined text-[18px]">verified_user</span>
              Configured Tracking Events Summary
            </h4>
            <ul className="space-y-1.5 text-slate-700 pl-5 list-disc">
              <li>
                <strong>Demo Request Submission:</strong> Automatically fires Meta standard event <code>Lead</code> and custom event <code>DemoFormSubmitted</code> with SHA-256 hashed email, phone, name, location, and unique <code>eventID</code> deduplication.
              </li>
              <li>
                <strong>Free Trial Form:</strong> Automatically fires Meta standard event <code>CompleteRegistration</code> with property name, email, plan details, and server CAPI sync.
              </li>
              <li>
                <strong>Meta Events Manager Verification:</strong> Supports <code>test_event_code</code> for instant live debugging in Meta Ads Manager.
              </li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-white border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-slate-800 transition-all"
          >
            Close Settings
          </button>
        </div>
      </div>
    </div>
  );
};
