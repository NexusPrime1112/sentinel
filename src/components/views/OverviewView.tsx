import React from 'react';
import {
  Activity,
  ArrowUpRight,
  Cpu,
  Globe,
  Shield,
  Zap,
} from 'lucide-react';
import {
  EpochRecord,
  NodeStatus,
  PeerNode,
  TelemetryPoint,
} from '../../types/sentinel';
import { TelemetryChart } from '../TelemetryChart';

interface OverviewViewProps {
  nodeStatus: NodeStatus;
  telemetry: TelemetryPoint[];
  peers: PeerNode[];
  epochs: EpochRecord[];
  totalEarnedSNT: number;
  sessionUptimeSeconds: number;
  onNavigateTab: (tab: 'mesh' | 'node' | 'ledger') => void;
}

function formatDuration(seconds: number): string {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  nodeStatus,
  telemetry,
  peers,
  epochs,
  totalEarnedSNT,
  sessionUptimeSeconds,
  onNavigateTab,
}) => {
  const latest = telemetry[telemetry.length - 1];
  const onlinePeers = peers.filter((p) => p.status === 'online').length;

  const kpis = [
    {
      label: 'Relay Throughput',
      value: nodeStatus === 'active' ? `${latest.throughputMbps} Mbps` : '0 Mbps',
      delta: nodeStatus === 'active' ? '+14.2% vs 1h avg' : 'Daemon paused',
      icon: Zap,
      accent: 'text-indigo-600',
    },
    {
      label: 'Connected Peers',
      value: nodeStatus === 'active' ? `${latest.peers} / ${peers.length * 6}` : '0',
      delta: `${onlinePeers} core relays healthy`,
      icon: Globe,
      accent: 'text-emerald-600',
    },
    {
      label: 'Edge Latency (p50)',
      value: nodeStatus === 'active' ? `${latest.latencyMs} ms` : '—',
      delta: 'Cloudflare Anycast',
      icon: Activity,
      accent: 'text-blue-600',
    },
    {
      label: 'Accrued Rewards',
      value: `${totalEarnedSNT.toFixed(2)} SNT`,
      delta: `Session ${formatDuration(sessionUptimeSeconds)}`,
      icon: Shield,
      accent: 'text-amber-600',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="rounded-xl bg-white border border-slate-200 p-4 hover:border-slate-300 transition-colors shadow-2xs"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">
                  {kpi.label}
                </span>
                <Icon className={`w-4 h-4 ${kpi.accent}`} />
              </div>
              <div className="mt-2.5 text-2xl font-semibold tracking-tight text-slate-900 font-mono">
                {kpi.value}
              </div>
              <div className="mt-1 text-xs text-slate-500">{kpi.delta}</div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 rounded-xl bg-white border border-slate-200 p-5 shadow-2xs">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Mesh Relay Throughput
              </h2>
              <p className="text-xs text-slate-500">
                Aggregated browser WebRTC & QUIC edge bandwidth (Mbps)
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-[11px] font-mono text-slate-600">
              Window: 45m live
            </span>
          </div>
          <TelemetryChart data={telemetry} />
        </div>

        <div className="rounded-xl bg-white border border-slate-200 p-5 flex flex-col justify-between shadow-2xs">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-slate-900">
                Sentinel Protocol Stack
              </h2>
              <Cpu className="w-4 h-4 text-indigo-600" />
            </div>
            <div className="space-y-2.5 text-xs">
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
                <span className="text-slate-500">Frontend Edge</span>
                <span className="font-mono text-emerald-700 font-medium">
                  Cloudflare Pages
                </span>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
                <span className="text-slate-500">Transport Layer</span>
                <span className="font-mono text-slate-800">
                  WebRTC + WSS
                </span>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
                <span className="text-slate-500">Consensus Proofs</span>
                <span className="font-mono text-slate-800">
                  Ed25519 Signed
                </span>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
                <span className="text-slate-500">Backend Sync</span>
                <span className="font-mono text-indigo-600 font-medium">
                  GitHub Cluster Ready
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigateTab('node')}
            className="mt-5 w-full py-2 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-medium text-slate-800 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <span>Inspect Browser Node</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-2xs">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-slate-900">
              Recent Epoch Settlements
            </h2>
            <button
              type="button"
              onClick={() => onNavigateTab('ledger')}
              className="text-xs text-indigo-600 hover:text-indigo-700 font-medium cursor-pointer"
            >
              View ledger
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="pb-2.5 font-medium">Epoch</th>
                  <th className="pb-2.5 font-medium">Bandwidth</th>
                  <th className="pb-2.5 font-medium">Reward</th>
                  <th className="pb-2.5 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {epochs.slice(0, 4).map((ep) => (
                  <tr key={ep.epoch} className="text-slate-700">
                    <td className="py-2.5 font-mono text-slate-900">
                      #{ep.epoch}
                    </td>
                    <td className="py-2.5 font-mono">
                      {ep.bandwidthMB.toFixed(1)} MB
                    </td>
                    <td className="py-2.5 font-mono text-emerald-700">
                      +{ep.rewardSNT.toFixed(2)} SNT
                    </td>
                    <td className="py-2.5 text-right">
                      <span
                        className={`inline-flex px-2 py-0.5 rounded text-[11px] font-mono ${
                          ep.status === 'finalized'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {ep.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-2xs">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-slate-900">
              Primary Edge Relays
            </h2>
            <button
              type="button"
              onClick={() => onNavigateTab('mesh')}
              className="text-xs text-indigo-600 hover:text-indigo-700 font-medium cursor-pointer"
            >
              Open topology
            </button>
          </div>
          <div className="space-y-2.5">
            {peers.slice(0, 4).map((peer) => (
              <div
                key={peer.id}
                className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-200"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      peer.status === 'online'
                        ? 'bg-emerald-500'
                        : 'bg-amber-500'
                    }`}
                  />
                  <div>
                    <div className="text-xs font-mono font-medium text-slate-900">
                      {peer.codename}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {peer.region}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-mono text-slate-800">
                    {peer.latencyMs} ms
                  </div>
                  <div className="text-[11px] font-mono text-slate-500">
                    {peer.protocol}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
