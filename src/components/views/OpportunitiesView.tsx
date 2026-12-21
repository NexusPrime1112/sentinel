import React from 'react';
import {
  ArrowRight,
  Briefcase,
  Calendar,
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

const EVENTS_CALENDAR = [
  {
    date: 'Dec 15 – 31, 2026',
    title: 'Networkathon 2026 (Baylight Community)',
    status: 'Live Now',
  },
  {
    date: 'Jan 5, 2027',
    title: 'Earn via Posts Hackathon (100+ Followers)',
    status: 'Upcoming',
  },
  {
    date: 'Jan 5, 2027',
    title: 'Crypto Build in Public Hackathon (0 Funds)',
    status: 'Open to Apply',
  },
];

export const OpportunitiesView: React.FC<OpportunitiesViewProps> = ({
  teams,
  onNavigateTab,
}) => {
  const activeTeams = teams.filter(
    (t) => t.status === 'verified' && t.isActiveNow,
  );

  return (
    <div className="space-y-6">
      {/* Featured Opportunity — Networkathon 2026 */}
      <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-6 space-y-5 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#16A36A]/20 border border-[#16A36A]/40 flex items-center justify-center shrink-0">
              <Coins className="w-5 h-5 text-[#16A36A]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-[#F1F5F2]">
                  Opportunities to Earn — Networkathon 2026
                </h2>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#16A36A]/20 border border-[#16A36A]/40 text-[10px] font-semibold text-[#A3E6C1]">
                  <Flame className="w-3 h-3" />
                  LIVE
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#94A89F] mt-1 max-w-2xl">
                Claim daily points during Networkathon 2026 (
                <strong className="text-[#F1F5F2]">+100 pts</strong> registered,{' '}
                <strong className="text-[#F1F5F2]">+5 pts</strong> guest),
                contribute to active teams, and unlock the Rewards Gateway.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigateTab('hackathons')}
            className="px-4 py-2.5 rounded-xl bg-[#16A36A] hover:bg-[#19B577] text-[#0B1210] text-xs font-semibold flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <Trophy className="w-4 h-4" />
            <span>Open Networkathon</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2 border-t border-[#1E332B]">
          {NETWORKATHON_REWARDS.map((rew) => (
            <div
              key={rew.id}
              className="p-4 rounded-xl bg-[#0B1210] border border-[#1E332B] hover:border-[#16A36A]/40 transition-colors space-y-1.5"
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-mono text-[#6E857B]">{rew.category}</span>
                <span className="font-mono font-semibold text-[#A3E6C1]">
                  {rew.requirement}
                </span>
              </div>
              <div className="text-sm font-semibold text-[#F1F5F2] flex items-center gap-1.5">
                <Gift className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>{rew.title}</span>
              </div>
              <p className="text-xs text-[#94A89F] leading-relaxed">
                {rew.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Earning Opportunities — Jan 5, 2027 */}
      <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CalendarClock className="w-4 h-4 text-[#16A36A]" />
            <div>
              <h3 className="text-sm font-semibold text-[#F1F5F2]">
                Upcoming Earning Opportunities
              </h3>
              <p className="text-xs text-[#94A89F]">
                Two major launches announced together on{' '}
                <strong className="text-[#A3E6C1]">January 5, 2027</strong>.
              </p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#16A36A]/15 border border-[#16A36A]/35 text-[11px] font-mono font-semibold text-[#A3E6C1]">
            Launch: Jan 5, 2027
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#0B1210] border border-[#1E332B] space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-[#F1F5F2] flex items-center gap-1.5">
                <Megaphone className="w-4 h-4 text-[#16A36A]" />
                <span>Next Hackathon — Earn via Posts</span>
              </span>
              <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-[10px] font-mono font-semibold text-amber-300">
                Jan 5, 2027
              </span>
            </div>
            <p className="text-xs text-[#94A89F] leading-relaxed">
              Announcing on{' '}
              <strong className="text-[#F1F5F2]">5th January 2027</strong> for
              all communities &amp; members: earn via posts!{' '}
              <strong className="text-[#A3E6C1]">
                Just 100 followers needed
              </strong>{' '}
              — more followers = more rewards.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => onNavigateTab('join-hackathon')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#16A36A]/20 hover:bg-[#16A36A]/30 border border-[#16A36A]/40 text-[11px] font-semibold text-[#A3E6C1] cursor-pointer"
              >
                <span>Join &amp; Register</span>
                <ArrowRight className="w-3 h-3" />
              </button>
              <a
                href="https://whatsapp.com/channel/0029Vb9jbRQElagmpJuS9M3D"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#121E19] hover:bg-[#182822] border border-[#1E332B] text-[11px] font-semibold text-[#F1F5F2]"
              >
                <span>WhatsApp Channel</span>
                <ArrowRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#0B1210] border border-[#1E332B] space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-[#F1F5F2] flex items-center gap-1.5">
                <Trophy className="w-4 h-4 text-emerald-400" />
                <span>Crypto Build in Public Hackathon</span>
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#16A36A]/20 border border-[#16A36A]/40 text-[10px] font-mono font-semibold text-[#A3E6C1]">
                0 Funds Needed
              </span>
            </div>
            <p className="text-xs text-[#94A89F] leading-relaxed">
              Ever thought of launching your own crypto?{' '}
              <strong className="text-[#F1F5F2]">Join &amp; register now!</strong>{' '}
              You just need an idea — we will support and promote you in every
              way.{' '}
              <strong className="text-[#A3E6C1]">
                Best earning opportunity: apply even with 0 funds — we will
                provide you funds! You find the team.
              </strong>
            </p>
            <div className="text-[11px] text-[#94A89F]">
              Meeting: <strong className="text-[#F1F5F2]">Jan 6, 2027 • 4:55 – 5:55 PM</strong>
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => onNavigateTab('join-hackathon')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#16A36A] hover:bg-[#19B577] text-[11px] font-bold text-[#0B1210] cursor-pointer"
              >
                <span>Join &amp; Register Now</span>
                <ArrowRight className="w-3 h-3" />
              </button>
              <a
                href="https://calendar.app.google/fRx5u6ByZirH3LsY6"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#121E19] hover:bg-[#182822] border border-[#16A36A]/40 text-[11px] font-semibold text-[#A3E6C1]"
              >
                <span>View details &amp; RSVP</span>
                <ArrowRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Events Calendar & Active Team Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#16A36A]" />
            <h3 className="text-sm font-semibold text-[#F1F5F2]">
              Events Calendar
            </h3>
          </div>
          <div className="space-y-2.5">
            {EVENTS_CALENDAR.map((ev, i) => (
              <div
                key={i}
                className="p-3 rounded-xl bg-[#0B1210] border border-[#1E332B] flex items-center justify-between gap-3 text-xs"
              >
                <div>
                  <div className="font-semibold text-[#F1F5F2]">{ev.title}</div>
                  <div className="font-mono text-[11px] text-[#6E857B] mt-0.5">
                    {ev.date}
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#16A36A]/15 border border-[#16A36A]/35 text-[10px] font-mono text-[#A3E6C1] shrink-0">
                  {ev.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[#16A36A]" />
              <h3 className="text-sm font-semibold text-[#F1F5F2]">
                Active Team Projects (Running Now)
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('teams')}
              className="text-xs font-medium text-[#A3E6C1] hover:underline cursor-pointer"
            >
              View Teams
            </button>
          </div>

          <div className="space-y-3">
            {activeTeams.map((team) => (
              <div
                key={team.id}
                className="p-4 rounded-xl bg-[#16A36A]/10 border border-[#16A36A]/35 space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#F1F5F2]">
                    {team.name}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#16A36A]/20 text-[#A3E6C1] text-[10px] font-semibold">
                    <Sparkles className="w-3 h-3" />
                    Running Now
                  </span>
                </div>
                <p className="text-xs text-[#DCE7E1] leading-relaxed">
                  {team.activeProjectNote}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
