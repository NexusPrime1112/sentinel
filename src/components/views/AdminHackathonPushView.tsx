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
  // Push Global Hackathon form
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [dates, setDates] = useState('Jan 15 – Jan 30, 2027');
  const [prizeSummary, setPrizeSummary] = useState(
    'Claude Pro, Cash Prizes, BigBasket & Starbucks Vouchers',
  );

  // Push Community War form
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
      <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex items-center gap-3 text-xs text-amber-900">
        <Lock className="w-4 h-4 text-amber-700 shrink-0" />
        <span>
          <strong>Admin-Only Publishing Console:</strong> Only the Platform
          Super-Admin can push new Global Hackathons and launch 1v1 Community
          Wars to the User Portal.
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Push Global Hackathon */}
        <form
          onSubmit={handlePushHackathon}
          className="rounded-xl bg-white border border-slate-200 p-5 space-y-4 shadow-2xs"
        >
          <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
            <Trophy className="w-4 h-4 text-indigo-600" />
            <h2 className="text-sm font-semibold text-slate-900">
              Push Global Hackathon
            </h2>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Hackathon Title
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Networkathon Season 2"
              className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Description
            </label>
            <textarea
              rows={2}
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="Theme, rules, and goals..."
              className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Dates
              </label>
              <input
                type="text"
                value={dates}
                onChange={(e) => setDates(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Rewards Summary
              </label>
              <input
                type="text"
                value={prizeSummary}
                onChange={(e) => setPrizeSummary(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Push Live to User Portal</span>
          </button>
        </form>

        {/* Launch Community War */}
        <form
          onSubmit={handlePushWar}
          className="rounded-xl bg-white border border-slate-200 p-5 space-y-4 shadow-2xs"
        >
          <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
            <Swords className="w-4 h-4 text-rose-600" />
            <h2 className="text-sm font-semibold text-slate-900">
              Launch Community War (1v1)
            </h2>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              War Title
            </label>
            <input
              type="text"
              required
              value={warTitle}
              onChange={(e) => setWarTitle(e.target.value)}
              placeholder="e.g. Edge Speed Showdown"
              className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Community A
              </label>
              <select
                value={commAId}
                onChange={(e) => setCommAId(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
              >
                {communities.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Community B
              </label>
              <select
                value={commBId}
                onChange={(e) => setCommBId(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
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
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Theme
              </label>
              <input
                type="text"
                value={warTheme}
                onChange={(e) => setWarTheme(e.target.value)}
                placeholder="UI / Media / Latency"
                className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Prize Pool
              </label>
              <input
                type="text"
                value={warPrize}
                onChange={(e) => setWarPrize(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={commAId === commBId}
            className="w-full py-2.5 rounded-lg bg-rose-600 hover:bg-rose-700 disabled:bg-slate-300 text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Swords className="w-4 h-4" />
            <span>Launch Community War</span>
          </button>
        </form>
      </div>

      {/* Manage Existing Hackathons */}
      <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-2xs">
        <h3 className="text-sm font-semibold text-slate-900 mb-3">
          Published Hackathons Control
        </h3>
        <div className="divide-y divide-slate-100">
          {hackathons.map((h) => (
            <div
              key={h.id}
              className="py-3 flex items-center justify-between gap-3 text-xs"
            >
              <div>
                <div className="font-semibold text-slate-900">{h.title}</div>
                <div className="text-slate-500">{h.dates}</div>
              </div>
              <button
                type="button"
                onClick={() => toggleHackathonStatus(h.id)}
                className={`px-3 py-1 rounded-md font-mono font-medium cursor-pointer ${
                  h.status === 'live'
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-slate-100 text-slate-600 border border-slate-200'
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
