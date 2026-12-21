import React from 'react';
import {
  ArrowRight,
  Briefcase,
  CalendarClock,
  Coins,
  Flame,
  Gift,
  Megaphone,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { NETWORKATHON_REWARDS } from '../../data/mockNetwork';
import { GlobalTeam, NavTab, NetworkathonState } from '../../types/sentinel';

interface OpportunitiesViewProps {
  networkathon: NetworkathonState;
  teams: GlobalTeam[];
  onNavigateTab: (tab: NavTab) => void;
}

export const OpportunitiesView: React.FC<OpportunitiesViewProps> = ({
  teams,
  onNavigateTab,
}) => {
  const activeTeams = teams.filter(
    (t) => t.status === 'verified' && t.isActiveNow,
  );

  return (
    <div className="space-y-6">
      {/* Networkathon Earning Overview */}
      <div className="rounded-xl bg-white border border-slate-200 p-6 shadow-2xs space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
              <Coins className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-slate-900">
                  Opportunities to Earn — Networkathon 2026
                </h2>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-semibold text-emerald-700">
                  <Flame className="w-3 h-3" />
                  LIVE
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
                Earn points every day during Networkathon 2026 and unlock the
                Rewards Gateway: share your daily code (
                <strong>+100 pts</strong> for registered users,{' '}
                <strong>+5 pts</strong> for unregistered users), contribute to
                active teams, and compete in Community Wars.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigateTab('hackathons')}
            className="px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <Trophy className="w-4 h-4" />
            <span>Open Networkathon</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Rewards Gateway Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
          {NETWORKATHON_REWARDS.map((rew) => (
            <div
              key={rew.id}
              className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5"
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-mono text-slate-500">{rew.category}</span>
                <span className="font-mono font-semibold text-indigo-600">
                  {rew.requirement}
                </span>
              </div>
              <div className="text-sm font-semibold text-slate-900 flex items-center gap-1.5">
                <Gift className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>{rew.title}</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {rew.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Earning Opportunities — January 5, 2027 */}
      <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CalendarClock className="w-4 h-4 text-indigo-600" />
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Upcoming Earning Opportunities
              </h3>
              <p className="text-xs text-slate-500">
                Two major launches announced together on{' '}
                <strong>January 5, 2027</strong>.
              </p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-[11px] font-mono font-semibold text-indigo-700">
            Launch: Jan 5, 2027
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-slate-900 flex items-center gap-1.5">
                <Megaphone className="w-4 h-4 text-indigo-600" />
                <span>Media Promotion</span>
              </span>
              <span className="px-2 py-0.5 rounded bg-amber-50 border border-amber-200 text-[10px] font-mono font-semibold text-amber-700">
                Jan 5, 2027
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Announcing on <strong>5th January 2027</strong> for all
              communities &amp; members: earn via posts!{' '}
              <strong>Just 100 followers needed</strong> — more followers = more
              rewards.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-slate-900 flex items-center gap-1.5">
                <Trophy className="w-4 h-4 text-emerald-600" />
                <span>Crypto Build in Public Hackathon</span>
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-[10px] font-mono font-semibold text-emerald-700">
                0 Funds Needed
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Ever thought of launching your own crypto? Join &amp; register now!
              You just need an idea — we support and promote you in every way.
              Apply even with <strong>0 funds — we will provide you! (team needed)</strong>
            </p>
          </div>
        </div>
      </div>

      {/* Active Team Earning Sprints */}
      <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-2xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-indigo-600" />
            <h3 className="text-sm font-semibold text-slate-900">
              Active Team Projects (Running Now)
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('teams')}
            className="text-xs font-medium text-indigo-600 hover:text-indigo-700 cursor-pointer"
          >
            View all Global Teams
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activeTeams.map((team) => (
            <div
              key={team.id}
              className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-900">
                  {team.name}
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-semibold">
                  <Sparkles className="w-3 h-3" />
                  Running Now
                </span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                {team.activeProjectNote}
              </p>
              <button
                type="button"
                onClick={() => onNavigateTab('teams')}
                className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:text-indigo-900 cursor-pointer"
              >
                <span>Open Team Board</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
