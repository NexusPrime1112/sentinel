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
      {/* Hero & Animated Network Visualization */}
      <div className="rounded-2xl bg-white border border-slate-200 p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        <div className="lg:col-span-2 space-y-2.5">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-600/15 border border-emerald-600/35 text-[11px] font-mono text-emerald-700">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Sentinel Architecture &amp; Guide</span>
          </div>
          <h2 className="text-lg font-bold text-slate-900">
            About Sentinel — How the Network Works
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Sentinel is a browser-native decentralized community and edge
            network. Users collaborate inside structured communities, join
            multiple Global Teams, compete in Community Wars &amp; Networkathon,
            and earn rewards together.
          </p>
        </div>

        {/* Animated SVG Mesh Node Diagram */}
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
          <svg
            viewBox="0 0 220 120"
            className="w-full h-28"
            role="img"
            aria-label="Animated Sentinel network nodes"
          >
            <line
              x1="40"
              y1="60"
              x2="110"
              y2="30"
              stroke="#CBD5E1"
              strokeWidth="1.5"
            />
            <line
              x1="40"
              y1="60"
              x2="110"
              y2="90"
              stroke="#CBD5E1"
              strokeWidth="1.5"
            />
            <line
              x1="110"
              y1="30"
              x2="180"
              y2="60"
              stroke="#059669"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <line
              x1="110"
              y1="90"
              x2="180"
              y2="60"
              stroke="#059669"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <circle cx="40" cy="60" r="9" fill="#059669" fillOpacity="0.16" />
            <circle cx="40" cy="60" r="4" fill="#059669" />
            <circle cx="110" cy="30" r="9" fill="#059669" fillOpacity="0.16" />
            <circle cx="110" cy="30" r="4" fill="#047857" />
            <circle cx="110" cy="90" r="9" fill="#059669" fillOpacity="0.16" />
            <circle cx="110" cy="90" r="4" fill="#047857" />
            <circle cx="180" cy="60" r="11" fill="#059669" fillOpacity="0.2" />
            <circle cx="180" cy="60" r="5" fill="#059669" />
          </svg>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Users className="w-4 h-4 text-emerald-600" />
            <span>1-Community Rule &amp; Multi-Team Membership</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            <strong className="text-slate-900">
              One Community per Person:
            </strong>{' '}
            Every user belongs to only <strong>1 community</strong> at a time to
            keep loyalty and Community Wars fair.
          </p>
          <p className="text-xs text-slate-600 leading-relaxed">
            <strong className="text-slate-900">Multiple Global Teams:</strong>{' '}
            Join multiple teams (<em>Growth &amp; Outreach</em>,{' '}
            <em>Media Team</em>, <em>Technical Team</em>, <em>Design Team</em>,{' '}
            <em>Security Team</em>) to learn and earn.
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Crown className="w-4 h-4 text-amber-600" />
            <span>Community Role Hierarchy</span>
          </div>
          <ul className="text-xs text-slate-600 space-y-1.5 leading-relaxed">
            <li>
              <strong className="text-slate-900">1. Regional Leader:</strong>{' '}
              Oversees regional communities, events, and major Community Wars.
            </li>
            <li>
              <strong className="text-slate-900">2. Community Leader:</strong>{' '}
              Leads the community, starts rank-matched Wars, and manages channels.
            </li>
            <li>
              <strong className="text-slate-900">3. Community Promoter:</strong>{' '}
              Drives member growth, Networkathon support codes, and onboarding.
            </li>
            <li>
              <strong className="text-slate-900">4. Community Media Manager:</strong>{' '}
              Publishes social updates, announcements, and campaign media.
            </li>
            <li>
              <strong className="text-slate-900">5. Member:</strong> Joins 1
              community + multiple teams, earns daily points, and competes.
            </li>
          </ul>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Gift className="w-4 h-4 text-emerald-600" />
            <span>Networkathon, Daily Codes &amp; Rewards</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            During <strong className="text-slate-900">Networkathon</strong>,
            registered users can click{' '}
            <strong className="text-emerald-700">Claim Daily Points</strong>{' '}
            once per day to support another member:
          </p>
          <ul className="text-xs text-slate-600 space-y-1">
            <li>
              • <strong className="text-slate-900">Registered users only</strong>{' '}
              earn <strong className="text-emerald-700">+50 points</strong> per
              support code (1 code/day).
            </li>
            <li>
              • Sign in with your <strong className="text-slate-900">Name &amp; Email</strong>{' '}
              to unlock support code points and rewards.
            </li>
          </ul>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Swords className="w-4 h-4 text-rose-600" />
            <span>Community Wars &amp; Secret Annual Rewards</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Community Owners challenge other communities by rank to fight for
            War Points. Member Networkathon points boost Community Points —
            top-ranked communities win{' '}
            <strong className="text-emerald-700">Secret Annual Rewards</strong>{' '}
            and can{' '}
            <strong className="text-emerald-700">
              arrange Hackathon Events
            </strong>
            .
          </p>
        </div>
      </div>

      <div className="rounded-2xl bg-white border border-slate-200 p-4 flex items-center justify-between text-xs text-slate-600">
        <span className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          Security &amp; Transparency · Pure Browser Frontend on GitHub Pages
        </span>
        <span className="flex items-center gap-1.5 font-mono text-slate-500">
          <Layers className="w-3.5 h-3.5" />
          Sentinel v2.0
        </span>
      </div>
    </div>
  );
};
