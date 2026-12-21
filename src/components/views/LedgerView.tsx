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
        <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-4">
          <div className="text-xs text-[#94A89F]">Total Verified Balance</div>
          <div className="mt-1.5 text-2xl font-mono font-semibold text-[#A3E6C1]">
            {totalEarnedSNT.toFixed(2)} SNT
          </div>
        </div>
        <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-4">
          <div className="text-xs text-[#94A89F]">Relayed Bandwidth (Window)</div>
          <div className="mt-1.5 text-2xl font-mono font-semibold text-[#F1F5F2]">
            {(totalMB / 1024).toFixed(2)} GB
          </div>
        </div>
        <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-4">
          <div className="text-xs text-[#94A89F]">Current Epoch</div>
          <div className="mt-1.5 text-2xl font-mono font-semibold text-[#16A36A]">
            #{epochs[0]?.epoch ?? 4182}
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-5">
        <div className="flex items-center gap-2 mb-4">
          <Layers className="w-4 h-4 text-[#16A36A]" />
          <h2 className="text-sm font-semibold text-[#F1F5F2]">
            Epoch Proof Ledger
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#1E332B] text-[#6E857B]">
                <th className="pb-3 font-medium">Epoch</th>
                <th className="pb-3 font-medium">Timestamp</th>
                <th className="pb-3 font-medium">Packets Verified</th>
                <th className="pb-3 font-medium">Bandwidth</th>
                <th className="pb-3 font-medium">Proof Hash</th>
                <th className="pb-3 font-medium">Reward</th>
                <th className="pb-3 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E332B]/70">
              {epochs.map((ep) => (
                <tr key={ep.epoch} className="hover:bg-[#182822]/50">
                  <td className="py-3 font-mono text-[#F1F5F2]">#{ep.epoch}</td>
                  <td className="py-3 font-mono text-[#94A89F]">
                    {ep.timestamp}
                  </td>
                  <td className="py-3 font-mono text-[#94A89F]">
                    {ep.packetsVerified.toLocaleString()}
                  </td>
                  <td className="py-3 font-mono text-[#94A89F]">
                    {ep.bandwidthMB.toFixed(1)} MB
                  </td>
                  <td className="py-3 font-mono text-[#6E857B]">
                    {ep.proofHash}
                  </td>
                  <td className="py-3 font-mono text-[#A3E6C1]">
                    +{ep.rewardSNT.toFixed(2)} SNT
                  </td>
                  <td className="py-3 text-right">
                    <span
                      className={`inline-flex px-2 py-0.5 rounded-full text-[11px] font-mono ${
                        ep.status === 'finalized'
                          ? 'bg-[#16A36A]/20 text-[#A3E6C1]'
                          : 'bg-amber-500/15 text-amber-300'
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
