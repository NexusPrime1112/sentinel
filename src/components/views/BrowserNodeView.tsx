import React, { useState } from 'react';
import { Check, Copy, Cpu, KeyRound, Terminal } from 'lucide-react';
import { NodeStatus } from '../../types/sentinel';

interface BrowserNodeViewProps {
  nodeStatus: NodeStatus;
  nodeFingerprint: string;
  logs: string[];
}

export const BrowserNodeView: React.FC<BrowserNodeViewProps> = ({
  nodeStatus,
  nodeFingerprint,
  logs,
}) => {
  const [bandwidthLimit, setBandwidthLimit] = useState(65);
  const [maxPeers, setMaxPeers] = useState(32);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(nodeFingerprint);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-emerald-600" />
              <h2 className="text-sm font-semibold text-slate-900">
                Cryptographic Node Identity
              </h2>
            </div>
            <span
              className={`px-2 py-0.5 rounded-full text-[11px] font-mono ${
                nodeStatus === 'active'
                  ? 'bg-emerald-600/20 text-emerald-700'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {nodeStatus.toUpperCase()}
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[11px] text-slate-500 uppercase tracking-wider">
                Ed25519 Fingerprint
              </div>
              <div className="text-sm font-mono text-slate-900 truncate mt-0.5">
                {nodeFingerprint}
              </div>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-xs text-emerald-700 flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-slate-500">Runtime Mode</div>
              <div className="font-mono text-slate-900 mt-1">
                Browser Worker + WebRTC
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-slate-500">Key Storage</div>
              <div className="font-mono text-slate-900 mt-1">
                Local IndexedDB / WebCrypto
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-5">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-emerald-600" />
            <h2 className="text-sm font-semibold text-slate-900">
              Browser Resource Allocation
            </h2>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-slate-600">Max Bandwidth Cap</span>
              <span className="font-mono text-emerald-700 font-medium">
                {bandwidthLimit}%
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={100}
              value={bandwidthLimit}
              onChange={(e) => setBandwidthLimit(Number(e.target.value))}
              className="w-full accent-[#16A36A] cursor-pointer"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-slate-600">Max Concurrent Mesh Peers</span>
              <span className="font-mono text-emerald-700 font-medium">
                {maxPeers} peers
              </span>
            </div>
            <input
              type="range"
              min={8}
              max={64}
              step={4}
              value={maxPeers}
              onChange={(e) => setMaxPeers(Number(e.target.value))}
              className="w-full accent-[#16A36A] cursor-pointer"
            />
          </div>

          <p className="text-[11px] text-slate-500 leading-relaxed">
            Settings apply locally to the browser relay scheduler. No native
            binary installation is required.
          </p>
        </div>
      </div>

      <div className="rounded-2xl bg-white border border-slate-200 p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-emerald-600" />
            <h2 className="text-sm font-semibold text-slate-900">
              Live Verification Stream
            </h2>
          </div>
          <span className="text-[11px] font-mono text-slate-500">
            stdout / browser-daemon
          </span>
        </div>

        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 font-mono text-xs space-y-1.5 max-h-72 overflow-y-auto">
          {logs.map((line, i) => (
            <div key={i} className="text-emerald-700 leading-relaxed">
              <span className="text-slate-500 mr-2">$</span>
              {line}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
