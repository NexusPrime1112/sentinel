import React, { useState } from 'react';
import { Lock, Plus, Swords, Trophy } from 'lucide-react';
import {
  Community,
  CommunityWar,
  GlobalHackathon,
} from '../../types/sentinel';

interface AdminHackathonPushViewProps {
  communities: Community[];
  hackathons: GlobalHackathon[];
  wars: CommunityWar[];
  onUpdateHackathons: (next: GlobalHackathon[]) => void;
  onUpdateWars: (next: CommunityWar[]) => void;
}

export const AdminHackathonPushView: React.FC<AdminHackathonPushViewProps> = ({
  communities,
  hackathons,
  wars,
  onUpdateHackathons,
  onUpdateWars,
}) => {
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [dates, setDates] = useState('Jan 15 – Jan 30, 2027');
  const [prizeSummary, setPrizeSummary] = useState(
    'Claude Pro, Cash Prizes, BigBasket & Starbucks Vouchers',
  );

  const [warTitle, setWarTitle] = useState('');
  const [warTheme, setWarTheme] = useState('');
  const [commAId, setCommAId] = useState(communities[0]?.id ?? '');
  const [commBId, setCommBId] = useState(
    communities[1]?.id ?? communities[0]?.id ?? '',
  );
  const [warPrize, setWarPrize] = useState('2,000 War Points + Goodies');

  const handlePushHackathon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const next: GlobalHackathon = {
      id: `hack-${Date.now()}`,
      title: title.trim(),
      subtitle:
        subtitle.trim() ||
        'Admin-published global hackathon event on Sentinel.',
      isCurrent: true,
      status: 'live',
      dates,
      prizeSummary,
    };
    onUpdateHackathons([
      next,
      ...hackathons.map((h) => ({ ...h, isCurrent: false })),
    ]);
    setTitle('');
    setSubtitle('');
  };

  const handlePushWar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!warTitle.trim() || commAId === commBId) return;
    const commA = communities.find((c) => c.id === commAId);
    const commB = communities.find((c) => c.id === commBId);
    if (!commA || !commB) return;

    const nextWar: CommunityWar = {
      id: `war-${Date.now()}`,
      title: warTitle.trim(),
      theme: warTheme.trim() || 'Community vs Community Build Sprint',
      communityAId: commA.id,
      communityAName: commA.name,
      communityAScore: 0,
      communityBId: commB.id,
      communityBName: commB.name,
      communityBScore: 0,
      endsIn: '7d 00h',
      prizePool: warPrize,
      status: 'live',
    };
    onUpdateWars([nextWar, ...wars]);
    setWarTitle('');
    setWarTheme('');
  };

  const toggleHackathonStatus = (id: string) => {
    onUpdateHackathons(
      hackathons.map((h) =>
        h.id === id
          ? {
              ...h,
              status: h.status === 'live' ? 'ended' : 'live',
            }
          : h,
      ),
    );
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4 flex items-center gap-3 text-xs text-amber-200">
        <Lock className="w-4 h-4 text-amber-400 shrink-0" />
        <span>
          <strong>Admin-Only Publishing Console:</strong> Only the Platform
          Super-Admin can push new Global Hackathons and launch 1v1 Community
          Wars to the User Portal.
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form
          onSubmit={handlePushHackathon}
          className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-5 space-y-4"
        >
          <div className="flex items-center gap-2 border-b border-[#1E332B] pb-3">
            <Trophy className="w-4 h-4 text-[#16A36A]" />
            <h2 className="text-sm font-semibold text-[#F1F5F2]">
              Push Global Hackathon
            </h2>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#94A89F] mb-1">
              Hackathon Title
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Networkathon Season 2"
              className="w-full px-3 py-2 rounded-xl bg-[#0B1210] border border-[#1E332B] text-xs text-[#F1F5F2] focus:outline-none focus:border-[#16A36A]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#94A89F] mb-1">
              Description
            </label>
            <textarea
              rows={2}
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="Theme, rules, and goals..."
              className="w-full px-3 py-2 rounded-xl bg-[#0B1210] border border-[#1E332B] text-xs text-[#F1F5F2] focus:outline-none focus:border-[#16A36A]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#94A89F] mb-1">
                Dates
              </label>
              <input
                type="text"
                value={dates}
                onChange={(e) => setDates(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#0B1210] border border-[#1E332B] text-xs text-[#F1F5F2] focus:outline-none focus:border-[#16A36A]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#94A89F] mb-1">
                Rewards Summary
              </label>
              <input
                type="text"
                value={prizeSummary}
                onChange={(e) => setPrizeSummary(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#0B1210] border border-[#1E332B] text-xs text-[#F1F5F2] focus:outline-none focus:border-[#16A36A]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-[#16A36A] hover:bg-[#19B577] text-[#0B1210] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Push Live to User Portal</span>
          </button>
        </form>

        <form
          onSubmit={handlePushWar}
          className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-5 space-y-4"
        >
          <div className="flex items-center gap-2 border-b border-[#1E332B] pb-3">
            <Swords className="w-4 h-4 text-rose-400" />
            <h2 className="text-sm font-semibold text-[#F1F5F2]">
              Launch Community War (1v1)
            </h2>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#94A89F] mb-1">
              War Title
            </label>
            <input
              type="text"
              required
              value={warTitle}
              onChange={(e) => setWarTitle(e.target.value)}
              placeholder="e.g. Edge Speed Showdown"
              className="w-full px-3 py-2 rounded-xl bg-[#0B1210] border border-[#1E332B] text-xs text-[#F1F5F2] focus:outline-none focus:border-rose-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#94A89F] mb-1">
                Community A
              </label>
              <select
                value={commAId}
                onChange={(e) => setCommAId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#0B1210] border border-[#1E332B] text-xs text-[#F1F5F2] focus:outline-none focus:border-rose-400"
              >
                {communities.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#94A89F] mb-1">
                Community B
              </label>
              <select
                value={commBId}
                onChange={(e) => setCommBId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#0B1210] border border-[#1E332B] text-xs text-[#F1F5F2] focus:outline-none focus:border-rose-400"
              >
                {communities.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#94A89F] mb-1">
                Theme
              </label>
              <input
                type="text"
                value={warTheme}
                onChange={(e) => setWarTheme(e.target.value)}
                placeholder="UI / Media / Latency"
                className="w-full px-3 py-2 rounded-xl bg-[#0B1210] border border-[#1E332B] text-xs text-[#F1F5F2] focus:outline-none focus:border-rose-400"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#94A89F] mb-1">
                Prize Pool
              </label>
              <input
                type="text"
                value={warPrize}
                onChange={(e) => setWarPrize(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#0B1210] border border-[#1E332B] text-xs text-[#F1F5F2] focus:outline-none focus:border-rose-400"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={commAId === commBId}
            className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:bg-[#1E332B] text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Swords className="w-4 h-4" />
            <span>Launch Community War</span>
          </button>
        </form>
      </div>

      <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-5">
        <h3 className="text-sm font-semibold text-[#F1F5F2] mb-3">
          Published Hackathons Control
        </h3>
        <div className="divide-y divide-[#1E332B]">
          {hackathons.map((h) => (
            <div
              key={h.id}
              className="py-3 flex items-center justify-between gap-3 text-xs"
            >
              <div>
                <div className="font-semibold text-[#F1F5F2]">{h.title}</div>
                <div className="text-[#94A89F]">{h.dates}</div>
              </div>
              <button
                type="button"
                onClick={() => toggleHackathonStatus(h.id)}
                className={`px-3 py-1 rounded-lg font-mono font-medium cursor-pointer ${
                  h.status === 'live'
                    ? 'bg-[#16A36A]/20 text-[#A3E6C1] border border-[#16A36A]/40'
                    : 'bg-[#182822] text-[#94A89F] border border-[#1E332B]'
                }`}
              >
                {h.status.toUpperCase()} (Toggle)
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
