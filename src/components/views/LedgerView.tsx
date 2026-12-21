import React from 'react';
import { Layers } from 'lucide-react';
import { EpochRecord } from '../../types/sentinel';

interface LedgerViewProps {
  epochs: EpochRecord[];
  totalEarnedSNT: number;
}

export const LedgerView: React.FC<LedgerViewProps> = ({
  epochs,
  totalEarnedSNT,
}) => {
  const totalMB = epochs.reduce((acc, e) => acc + e.bandwidthMB, 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-2xs">
          <div className="text-xs text-slate-500">Total Verified Balance</div>
          <div className="mt-1.5 text-2xl font-mono font-semibold text-emerald-600">
            {totalEarnedSNT.toFixed(2)} SNT
          </div>
        </div>
        <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-2xs">
          <div className="text-xs text-slate-500">Relayed Bandwidth (Window)</div>
          <div className="mt-1.5 text-2xl font-mono font-semibold text-slate-900">
            {(totalMB / 1024).toFixed(2)} GB
          </div>
        </div>
        <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-2xs">
          <div className="text-xs text-slate-500">Current Epoch</div>
          <div className="mt-1.5 text-2xl font-mono font-semibold text-indigo-600">
            #{epochs[0]?.epoch ?? 4182}
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-2xs">
        <div className="flex items-center gap-2 mb-4">
          <Layers className="w-4 h-4 text-indigo-600" />
          <h2 className="text-sm font-semibold text-slate-900">
            Epoch Proof Ledger
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="pb-3 font-medium">Epoch</th>
                <th className="pb-3 font-medium">Timestamp</th>
                <th className="pb-3 font-medium">Packets Verified</th>
                <th className="pb-3 font-medium">Bandwidth</th>
                <th className="pb-3 font-medium">Proof Hash</th>
                <th className="pb-3 font-medium">Reward</th>
                <th className="pb-3 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {epochs.map((ep) => (
                <tr key={ep.epoch} className="hover:bg-slate-50">
                  <td className="py-3 font-mono text-slate-900">#{ep.epoch}</td>
                  <td className="py-3 font-mono text-slate-500">
                    {ep.timestamp}
                  </td>
                  <td className="py-3 font-mono text-slate-700">
                    {ep.packetsVerified.toLocaleString()}
                  </td>
                  <td className="py-3 font-mono text-slate-700">
                    {ep.bandwidthMB.toFixed(1)} MB
                  </td>
                  <td className="py-3 font-mono text-slate-500">
                    {ep.proofHash}
                  </td>
                  <td className="py-3 font-mono text-emerald-700">
                    +{ep.rewardSNT.toFixed(2)} SNT
                  </td>
                  <td className="py-3 text-right">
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
    </div>
  );
};
