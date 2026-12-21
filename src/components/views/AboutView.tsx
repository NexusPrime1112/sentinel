import React from 'react';
import {
  BookOpen,
  Crown,
  Gift,
  Layers,
  ShieldCheck,
  Swords,
  Users,
} from 'lucide-react';

export const AboutView: React.FC = () => {
  return (
    <div className="space-y-6 max-w-5xl">
      <div className="rounded-xl bg-white border border-slate-200 p-6 shadow-2xs">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-indigo-50 border border-indigo-200 flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">
              About Sentinel — How Everything Works
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              Sentinel is a browser-native decentralized community and edge
              network. Users collaborate inside structured communities, join
              specialized teams, compete in Community Wars & Networkathon, and
              launch Movie & Game streaming portals — all delivered over
              Cloudflare Pages with GitHub-backed cluster state.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-xl bg-white border border-slate-200 p-5 space-y-2.5 shadow-2xs">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Users className="w-4 h-4 text-indigo-600" />
            <span>1-Community Rule & Multi-Team Membership</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            <strong>One Community per Person:</strong> Every user can belong to
            only <strong>1 community at a time</strong> to keep loyalty,
            governance, and Community Wars fair. To join a new community, leave
            your current one first.
          </p>
          <p className="text-xs text-slate-600 leading-relaxed">
            <strong>Multiple Teams Inside Your Community:</strong> Inside your
            community, you can join <strong>multiple Teams</strong> (such as{' '}
            <em>Technical Team</em>, <em>Media Team</em>, <em>Security Team</em>
            , and <em>Growth Team</em>) to collaborate across projects.
          </p>
        </div>

        <div className="rounded-xl bg-white border border-slate-200 p-5 space-y-2.5 shadow-2xs">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Crown className="w-4 h-4 text-amber-600" />
            <span>Role Hierarchy & Powers</span>
          </div>
          <ul className="text-xs text-slate-600 space-y-1.5 leading-relaxed">
            <li>
              <strong>1. Platform Super-Admin:</strong> Pushes Global
              Hackathons, launches Community Wars, and manages Cloudflare/GitHub
              infrastructure.
            </li>
            <li>
              <strong>2. Community Owner:</strong> Owns the community, appoints
              Admins/Moderators, and manages invite codes.
            </li>
            <li>
              <strong>3. Community Admin / Moderator:</strong> Creates channels
              & teams, pins posts, and moderates/bans members.
            </li>
            <li>
              <strong>4. Member:</strong> Joins 1 community + multiple teams,
              posts, enters 1 support code/day, and uses Streaming Gateways.
            </li>
          </ul>
        </div>

        <div className="rounded-xl bg-white border border-slate-200 p-5 space-y-2.5 shadow-2xs">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Gift className="w-4 h-4 text-emerald-600" />
            <span>Networkathon, Daily Codes & Rewards Gateway</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            During <strong>Networkathon</strong>, every member receives a
            unique shareable code. Every user can click{' '}
            <strong>Claim Daily Points</strong> once per day:
          </p>
          <ul className="text-xs text-slate-600 space-y-1">
            <li>
              • <strong>Unregistered user</strong> enters code ={' '}
              <strong>+5 points</strong>
            </li>
            <li>
              • <strong>Registered user</strong> enters code ={' '}
              <strong>+100 points</strong>
            </li>
          </ul>
          <p className="text-xs text-slate-600 leading-relaxed">
            Higher points unlock the <strong>Rewards Gateway</strong>: Claude
            Pro, Cash Prizes, Sentinel Goodies, BigBasket Vouchers, 5 Lucky
            Winners (₹5,000 vouchers), and Top 5 Starbucks Vouchers.
          </p>
        </div>

        <div className="rounded-xl bg-white border border-slate-200 p-5 space-y-2.5 shadow-2xs">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Swords className="w-4 h-4 text-rose-600" />
            <span>Community Wars & Streaming Portals</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            <strong>Community Wars & Ranks:</strong> Community Owners can
            challenge other communities according to their rank to fight for
            War Points. Member Networkathon points also increase Community
            Points — and every year, top-ranked communities unlock{' '}
            <strong>Secret Annual Rewards</strong> and the power to{' '}
            <strong>arrange their own Hackathon Events</strong>.
          </p>
          <p className="text-xs text-slate-600 leading-relaxed">
            <strong>Teams & Learn-to-Earn Projects:</strong> Visit the{' '}
            <strong>Teams</strong> tab to join multiple pre-existing teams
            (Technical, Media, Design, Security, etc.) where upcoming team
            projects will let you learn and earn together.
          </p>
        </div>
      </div>

      <div className="rounded-xl bg-slate-100 border border-slate-200 p-4 flex items-center justify-between text-xs text-slate-600">
        <span className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-indigo-600" />
          Frontend hosted on Cloudflare Pages · Backend state synced via GitHub
          Cluster Slots
        </span>
        <span className="flex items-center gap-1.5 font-mono text-slate-500">
          <Layers className="w-3.5 h-3.5" />
          Sentinel v2.0
        </span>
      </div>
    </div>
  );
};
