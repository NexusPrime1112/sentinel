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
      <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        <div className="lg:col-span-2 space-y-2.5">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#16A36A]/15 border border-[#16A36A]/35 text-[11px] font-mono text-[#A3E6C1]">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Sentinel Architecture &amp; Guide</span>
          </div>
          <h2 className="text-lg font-bold text-[#F1F5F2]">
            About Sentinel — How the Network Works
          </h2>
          <p className="text-xs sm:text-sm text-[#94A89F] leading-relaxed">
            Sentinel is a browser-native decentralized community and edge
            network. Users collaborate inside structured communities, join
            multiple Global Teams, compete in Community Wars &amp; Networkathon,
            and earn rewards together.
          </p>
        </div>

        {/* Animated SVG Mesh Node Diagram */}
        <div className="rounded-xl bg-[#0B1210] border border-[#1E332B] p-3">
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
              stroke="#1E332B"
              strokeWidth="1.5"
            />
            <line
              x1="40"
              y1="60"
              x2="110"
              y2="90"
              stroke="#1E332B"
              strokeWidth="1.5"
            />
            <line
              x1="110"
              y1="30"
              x2="180"
              y2="60"
              stroke="#16A36A"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <line
              x1="110"
              y1="90"
              x2="180"
              y2="60"
              stroke="#16A36A"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <circle cx="40" cy="60" r="9" fill="#16A36A" fillOpacity="0.25" />
            <circle cx="40" cy="60" r="4" fill="#A3E6C1" />
            <circle cx="110" cy="30" r="9" fill="#16A36A" fillOpacity="0.25" />
            <circle cx="110" cy="30" r="4" fill="#16A36A" />
            <circle cx="110" cy="90" r="9" fill="#16A36A" fillOpacity="0.25" />
            <circle cx="110" cy="90" r="4" fill="#16A36A" />
            <circle cx="180" cy="60" r="11" fill="#16A36A" fillOpacity="0.3" />
            <circle cx="180" cy="60" r="5" fill="#A3E6C1" />
          </svg>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#F1F5F2]">
            <Users className="w-4 h-4 text-[#16A36A]" />
            <span>1-Community Rule &amp; Multi-Team Membership</span>
          </div>
          <p className="text-xs text-[#94A89F] leading-relaxed">
            <strong className="text-[#F1F5F2]">
              One Community per Person:
            </strong>{' '}
            Every user belongs to only <strong>1 community</strong> at a time to
            keep loyalty and Community Wars fair.
          </p>
          <p className="text-xs text-[#94A89F] leading-relaxed">
            <strong className="text-[#F1F5F2]">Multiple Global Teams:</strong>{' '}
            Join multiple teams (<em>Growth &amp; Outreach</em>,{' '}
            <em>Media Team</em>, <em>Technical Team</em>, <em>Design Team</em>,{' '}
            <em>Security Team</em>) to learn and earn.
          </p>
        </div>

        <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#F1F5F2]">
            <Crown className="w-4 h-4 text-amber-400" />
            <span>Role Hierarchy &amp; Powers</span>
          </div>
          <ul className="text-xs text-[#94A89F] space-y-1.5 leading-relaxed">
            <li>
              <strong className="text-[#F1F5F2]">
                1. Platform Super-Admin:
              </strong>{' '}
              Pushes Global Hackathons &amp; Announcements, verifies Global
              Teams, and manages infrastructure.
            </li>
            <li>
              <strong className="text-[#F1F5F2]">2. Community Owner:</strong>{' '}
              Starts rank-matched Community Wars, appoints Admins/Moderators,
              and manages invites.
            </li>
            <li>
              <strong className="text-[#F1F5F2]">
                3. Community Admin / Moderator:
              </strong>{' '}
              Creates channels, pins posts, and moderates members.
            </li>
            <li>
              <strong className="text-[#F1F5F2]">4. Member:</strong> Joins 1
              community + multiple teams, claims daily points, and competes.
            </li>
          </ul>
        </div>

        <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#F1F5F2]">
            <Gift className="w-4 h-4 text-[#16A36A]" />
            <span>Networkathon, Daily Codes &amp; Rewards</span>
          </div>
          <p className="text-xs text-[#94A89F] leading-relaxed">
            During <strong className="text-[#F1F5F2]">Networkathon</strong>,
            click <strong className="text-[#A3E6C1]">Claim Daily Points</strong>{' '}
            once per day:
          </p>
          <ul className="text-xs text-[#94A89F] space-y-1">
            <li>
              • <strong className="text-[#F1F5F2]">Unregistered user</strong> ={' '}
              <strong className="text-[#A3E6C1]">+5 points</strong>
            </li>
            <li>
              • <strong className="text-[#F1F5F2]">Registered user</strong> ={' '}
              <strong className="text-[#A3E6C1]">+100 points</strong>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#F1F5F2]">
            <Swords className="w-4 h-4 text-rose-400" />
            <span>Community Wars &amp; Secret Annual Rewards</span>
          </div>
          <p className="text-xs text-[#94A89F] leading-relaxed">
            Community Owners challenge other communities by rank to fight for
            War Points. Member Networkathon points boost Community Points —
            top-ranked communities win{' '}
            <strong className="text-[#A3E6C1]">Secret Annual Rewards</strong>{' '}
            and can{' '}
            <strong className="text-[#A3E6C1]">
              arrange Hackathon Events
            </strong>
            .
          </p>
        </div>
      </div>

      <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-4 flex items-center justify-between text-xs text-[#94A89F]">
        <span className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#16A36A]" />
          Security &amp; Transparency · Pure Browser Frontend on GitHub Pages
        </span>
        <span className="flex items-center gap-1.5 font-mono text-[#6E857B]">
          <Layers className="w-3.5 h-3.5" />
          Sentinel v2.0
        </span>
      </div>
    </div>
  );
};
