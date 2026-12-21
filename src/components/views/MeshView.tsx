import React, { useMemo, useState } from 'react';
import { Globe, Search } from 'lucide-react';
import { PeerNode } from '../../types/sentinel';

interface MeshViewProps {
  peers: PeerNode[];
}

export const MeshView: React.FC<MeshViewProps> = ({ peers }) => {
  const [query, setQuery] = useState('');
  const [protocolFilter, setProtocolFilter] = useState<string>('ALL');

  const filteredPeers = useMemo(() => {
    return peers.filter((p) => {
      const matchesQuery =
        p.codename.toLowerCase().includes(query.toLowerCase()) ||
        p.region.toLowerCase().includes(query.toLowerCase()) ||
        p.id.toLowerCase().includes(query.toLowerCase());
      const matchesProto =
        protocolFilter === 'ALL' || p.protocol === protocolFilter;
      return matchesQuery && matchesProto;
    });
  }, [peers, query, protocolFilter]);

  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-indigo-600" />
            <h2 className="text-sm font-semibold text-slate-900">
              Global Relay Mesh
            </h2>
          </div>
          <div className="flex items-center gap-4 text-[11px] font-mono text-slate-500">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Online
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              Degraded
            </span>
          </div>
        </div>

        <div className="relative rounded-lg bg-slate-50 border border-slate-200 overflow-hidden">
          <svg
            viewBox="0 0 100 50"
            className="w-full h-64 sm:h-72 select-none"
            role="img"
            aria-label="Global Sentinel mesh topology"
          >
            <defs>
              <pattern
                id="meshGrid"
                width="10"
                height="10"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 10 0 L 0 0 0 10"
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="0.25"
                />
              </pattern>
            </defs>
            <rect width="100" height="50" fill="url(#meshGrid)" />

            {peers.map((peer, idx) => {
              const next = peers[(idx + 1) % peers.length];
              const cross = peers[(idx + 3) % peers.length];
              return (
                <g key={`link-${peer.id}`}>
                  <line
                    x1={peer.coordinates.x}
                    y1={peer.coordinates.y * 0.55}
                    x2={next.coordinates.x}
                    y2={next.coordinates.y * 0.55}
                    stroke="#cbd5e1"
                    strokeWidth="0.25"
                    strokeDasharray="0.8 0.6"
                  />
                  <line
                    x1={peer.coordinates.x}
                    y1={peer.coordinates.y * 0.55}
                    x2={cross.coordinates.x}
                    y2={cross.coordinates.y * 0.55}
                    stroke="#4f46e5"
                    strokeOpacity="0.22"
                    strokeWidth="0.22"
                  />
                </g>
              );
            })}

            {peers.map((peer) => {
              const cx = peer.coordinates.x;
              const cy = peer.coordinates.y * 0.55;
              const isOnline = peer.status === 'online';
              return (
                <g key={peer.id}>
                  <circle
                    cx={cx}
                    cy={cy}
                    r="1.9"
                    fill={isOnline ? '#10b981' : '#f59e0b'}
                    fillOpacity="0.2"
                  />
                  <circle
                    cx={cx}
                    cy={cy}
                    r="0.85"
                    fill={isOnline ? '#059669' : '#d97706'}
                  />
                  <text
                    x={cx + 1.4}
                    y={cy + 0.5}
                    className="fill-slate-700 font-mono"
                    style={{ fontSize: '2.1px' }}
                  >
                    {peer.codename}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search node ID, codename, or region..."
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="flex items-center gap-1.5">
            {['ALL', 'WebRTC-Mesh', 'QUIC-Relay', 'WSS-Edge'].map((proto) => (
              <button
                key={proto}
                type="button"
                onClick={() => setProtocolFilter(proto)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-mono transition-colors cursor-pointer ${
                  protocolFilter === proto
                    ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                    : 'bg-slate-50 text-slate-600 border border-slate-200 hover:text-slate-900'
                }`}
              >
                {proto}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="pb-3 font-medium">Node ID</th>
                <th className="pb-3 font-medium">Region</th>
                <th className="pb-3 font-medium">Protocol</th>
                <th className="pb-3 font-medium">Latency</th>
                <th className="pb-3 font-medium">Capacity</th>
                <th className="pb-3 font-medium">Trust</th>
                <th className="pb-3 font-medium text-right">State</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPeers.map((peer) => (
                <tr key={peer.id} className="hover:bg-slate-50">
                  <td className="py-3 font-mono text-slate-900">
                    <div>{peer.codename}</div>
                    <div className="text-[10px] text-slate-500">{peer.id}</div>
                  </td>
                  <td className="py-3 text-slate-600">{peer.region}</td>
                  <td className="py-3 font-mono text-slate-500">
                    {peer.protocol}
                  </td>
                  <td className="py-3 font-mono text-slate-800">
                    {peer.latencyMs} ms
                  </td>
                  <td className="py-3 font-mono text-slate-700">
                    {peer.bandwidthMbps} Mbps
                  </td>
                  <td className="py-3 font-mono text-indigo-600">
                    {peer.trustScore}%
                  </td>
                  <td className="py-3 text-right">
                    <span
                      className={`inline-flex px-2 py-0.5 rounded text-[11px] font-mono ${
                        peer.status === 'online'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {peer.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
