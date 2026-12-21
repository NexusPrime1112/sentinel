import React, { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Coins,
  ExternalLink,
  Megaphone,
  MessageCircle,
  Rocket,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import {
  HackathonApplication,
  HackathonTrackId,
  NavTab,
  UserProfile,
} from '../../types/sentinel';

interface HackathonJoinViewProps {
  userProfile: UserProfile;
  initialTrack?: HackathonTrackId;
  applications: HackathonApplication[];
  onSubmitApplication: (app: HackathonApplication) => void;
  onNavigateTab: (tab: NavTab) => void;
}

const TRACKS: {
  id: HackathonTrackId;
  title: string;
  badge: string;
  summary: string;
  highlights: string[];
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'crypto-build',
    title: 'Crypto Build in Public Hackathon',
    badge: '0 Funds Needed',
    summary:
      'Ever thought of launching your own crypto? Join & register now! You just need an idea — we will support and promote you in every way. Best earning opportunity: apply even with 0 funds — we will provide you funds! You find the team.',
    highlights: [
      '0 funds needed — Sentinel provides project funds',
      'Full promotion, launch support & technical mentorship',
      'You bring the idea and find your team',
    ],
    icon: Trophy,
  },
  {
    id: 'earn-posts',
    title: 'Next Hackathon — Earn via Posts',
    badge: 'Jan 5, 2027',
    summary:
      'Announcing on January 5th for all communities and members: earn directly via posts! Just 100 followers needed — join now and earn; more followers = more rewards.',
    highlights: [
      'Open to anyone with 100+ social followers',
      'Higher follower reach unlocks bigger reward tiers',
      'Official kickoff announcement on Jan 5, 2027',
    ],
    icon: Megaphone,
  },
  {
    id: 'networkathon-2026',
    title: 'Networkathon 2026 — Global Edge Sprint',
    badge: 'Live Now',
    summary:
      'Started by Baylight Community. Participate with your community and daily support codes to unlock Claude Pro, cash prizes, BigBasket & Starbucks vouchers.',
    highlights: [
      'Daily sharable support codes (+100 pts registered / +5 pts guest)',
      'Boosts both personal rewards & community rank',
      'Active across all Sentinel communities',
    ],
    icon: Coins,
  },
];

export const HackathonJoinView: React.FC<HackathonJoinViewProps> = ({
  userProfile,
  initialTrack = 'crypto-build',
  applications,
  onSubmitApplication,
  onNavigateTab,
}) => {
  const [selectedTrack, setSelectedTrack] =
    useState<HackathonTrackId>(initialTrack);
  const [applicantName, setApplicantName] = useState(userProfile.displayName);
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [ideaTitle, setIdeaTitle] = useState('');
  const [ideaPitch, setIdeaPitch] = useState('');
  const [teamStatus, setTeamStatus] = useState<
    'looking-for-team' | 'have-team'
  >('looking-for-team');
  const [teamNotes, setTeamNotes] = useState('');
  const [socialHandle, setSocialHandle] = useState('');
  const [justSubmitted, setJustSubmitted] =
    useState<HackathonApplication | null>(null);

  const activeTrack =
    TRACKS.find((t) => t.id === selectedTrack) ?? TRACKS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !applicantName.trim() ||
      !applicantEmail.trim() ||
      !ideaTitle.trim() ||
      !ideaPitch.trim()
    ) {
      return;
    }
    const newApp: HackathonApplication = {
      id: `APP-${selectedTrack === 'crypto-build' ? 'CRYPTO' : selectedTrack === 'earn-posts' ? 'POSTS' : 'NET'}-${Math.random()
        .toString(36)
        .slice(2, 7)
        .toUpperCase()}`,
      trackId: selectedTrack,
      trackTitle: activeTrack.title,
      applicantName: applicantName.trim(),
      applicantEmail: applicantEmail.trim(),
      applicantPhone: applicantPhone.trim() || undefined,
      applicantDid: userProfile.identityKey,
      ideaTitle: ideaTitle.trim(),
      ideaPitch: ideaPitch.trim(),
      teamStatus,
      teamNotes: teamNotes.trim(),
      socialHandle: socialHandle.trim(),
      submittedAt: new Date().toLocaleString(),
      status: 'Submitted',
    };
    onSubmitApplication(newApp);
    setJustSubmitted(newApp);
    setIdeaTitle('');
    setIdeaPitch('');
    setTeamNotes('');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Hero Banner */}
      <div className="rounded-2xl bg-gradient-to-br from-[#121E19] via-[#13261F] to-[#0B1210] border border-[#16A36A]/35 p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#16A36A]/15 border border-[#16A36A]/35 text-[11px] font-mono font-semibold text-[#A3E6C1]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>OFFICIAL HACKATHON JOINING PORTAL</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#F1F5F2] tracking-tight">
              Join &amp; Register for Sentinel Hackathons
            </h2>
            <p className="text-xs sm:text-sm text-[#94A89F] leading-relaxed">
              Choose a track below and submit your application. For{' '}
              <strong className="text-[#F1F5F2]">
                Crypto Build in Public
              </strong>
              , you need <strong className="text-[#A3E6C1]">0 funds</strong> —
              we provide the funds &amp; promotion, and you find your team.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('hackathons')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B1210] border border-[#1E332B] hover:border-[#16A36A]/40 text-xs font-semibold text-[#94A89F] hover:text-[#F1F5F2] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Hackathons</span>
          </button>
        </div>
      </div>

      {/* Track Selector Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {TRACKS.map((track) => {
          const Icon = track.icon;
          const active = track.id === selectedTrack;
          return (
            <button
              key={track.id}
              type="button"
              onClick={() => setSelectedTrack(track.id)}
              className={`text-left p-5 rounded-2xl border transition-all cursor-pointer space-y-3 ${
                active
                  ? 'bg-[#152921] border-[#16A36A] shadow-[0_0_24px_rgba(22,163,106,0.18)]'
                  : 'bg-[#121E19] border-[#1E332B] hover:border-[#16A36A]/40'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                    active
                      ? 'bg-[#16A36A] text-[#0B1210]'
                      : 'bg-[#0B1210] border border-[#1E332B] text-[#A3E6C1]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#16A36A]/15 border border-[#16A36A]/35 text-[10px] font-mono font-semibold text-[#A3E6C1]">
                  {track.badge}
                </span>
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-[#F1F5F2]">
                  {track.title}
                </h3>
                <p className="text-xs text-[#94A89F] leading-relaxed line-clamp-3">
                  {track.summary}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Grid: Registration Form + Track Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 rounded-2xl bg-[#121E19] border border-[#1E332B] p-6 space-y-4"
        >
          <div className="flex items-center justify-between gap-3 border-b border-[#1E332B] pb-4">
            <div>
              <h3 className="text-base font-bold text-[#F1F5F2]">
                Registration Form — {activeTrack.title}
              </h3>
              <p className="text-xs text-[#94A89F] mt-0.5">
                Linked Identity:{' '}
                <span className="font-mono text-[#A3E6C1]">
                  {userProfile.identityKey}
                </span>
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#0B1210] border border-[#1E332B] text-[11px] font-mono text-[#A3E6C1]">
              {activeTrack.badge}
            </span>
          </div>

          {justSubmitted && (
            <div className="p-4 rounded-xl bg-[#16A36A]/15 border border-[#16A36A]/40 flex items-start gap-3 animate-fade-in">
              <CheckCircle2 className="w-5 h-5 text-[#16A36A] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="text-sm font-bold text-[#F1F5F2]">
                  Application Registered! ({justSubmitted.id})
                </div>
                <p className="text-xs text-[#A3E6C1]">
                  Your entry &ldquo;{justSubmitted.ideaTitle}&rdquo; for{' '}
                  {justSubmitted.trackTitle} has been saved. Our team will
                  review and reach out with support &amp; funding next steps.
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#F1F5F2]">
                Your Name / Builder Handle *
              </span>
              <input
                type="text"
                required
                value={applicantName}
                onChange={(e) => setApplicantName(e.target.value)}
                placeholder="e.g. Alex Rivera"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B1210] border border-[#1E332B] focus:border-[#16A36A] focus:outline-none text-xs text-[#F1F5F2]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#F1F5F2]">
                Email Address *
              </span>
              <input
                type="email"
                required
                value={applicantEmail}
                onChange={(e) => setApplicantEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B1210] border border-[#1E332B] focus:border-[#16A36A] focus:outline-none text-xs text-[#F1F5F2]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#F1F5F2]">
                Mobile Number (Optional)
              </span>
              <input
                type="tel"
                value={applicantPhone}
                onChange={(e) => setApplicantPhone(e.target.value)}
                placeholder="+91 98765 43210 (Optional)"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B1210] border border-[#1E332B] focus:border-[#16A36A] focus:outline-none text-xs text-[#F1F5F2]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#F1F5F2]">
                Social Profile (X / IG / YouTube){' '}
                {selectedTrack === 'earn-posts' ? '*' : '(Optional)'}
              </span>
              <input
                type="text"
                required={selectedTrack === 'earn-posts'}
                value={socialHandle}
                onChange={(e) => setSocialHandle(e.target.value)}
                placeholder="@yourhandle (100+ followers for Earn via Posts)"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B1210] border border-[#1E332B] focus:border-[#16A36A] focus:outline-none text-xs text-[#F1F5F2]"
              />
            </label>
          </div>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-[#F1F5F2]">
              Project / Crypto Idea Title *
            </span>
            <input
              type="text"
              required
              value={ideaTitle}
              onChange={(e) => setIdeaTitle(e.target.value)}
              placeholder={
                selectedTrack === 'crypto-build'
                  ? 'e.g. EcoPulse Token — Community Carbon Rewards'
                  : 'e.g. My Hackathon Entry Title'
              }
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B1210] border border-[#1E332B] focus:border-[#16A36A] focus:outline-none text-xs text-[#F1F5F2]"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-[#F1F5F2]">
              Idea Pitch &amp; What Support You Need *
            </span>
            <textarea
              required
              rows={4}
              value={ideaPitch}
              onChange={(e) => setIdeaPitch(e.target.value)}
              placeholder="Describe your idea in a few lines. Remember: 0 funds needed — tell us what you want to launch and how we can fund & promote it!"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B1210] border border-[#1E332B] focus:border-[#16A36A] focus:outline-none text-xs text-[#F1F5F2] resize-none"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-[#F1F5F2] flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#16A36A]" />
                <span>Team Status</span>
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setTeamStatus('looking-for-team')}
                  className={`px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                    teamStatus === 'looking-for-team'
                      ? 'bg-[#16A36A]/20 border-[#16A36A] text-[#A3E6C1]'
                      : 'bg-[#0B1210] border-[#1E332B] text-[#94A89F]'
                  }`}
                >
                  Finding a Team
                </button>
                <button
                  type="button"
                  onClick={() => setTeamStatus('have-team')}
                  className={`px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                    teamStatus === 'have-team'
                      ? 'bg-[#16A36A]/20 border-[#16A36A] text-[#A3E6C1]'
                      : 'bg-[#0B1210] border-[#1E332B] text-[#94A89F]'
                  }`}
                >
                  Have a Team
                </button>
              </div>
            </div>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#F1F5F2]">
                Team Members / Roles Needed
              </span>
              <input
                type="text"
                value={teamNotes}
                onChange={(e) => setTeamNotes(e.target.value)}
                placeholder="e.g. Need 1 smart contract dev & 1 designer"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B1210] border border-[#1E332B] focus:border-[#16A36A] focus:outline-none text-xs text-[#F1F5F2]"
              />
            </label>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <span className="text-[11px] text-[#94A89F]">
              0 entry fee • 0 funds needed • Instant registration receipt
            </span>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#16A36A] hover:bg-[#19B577] text-xs font-bold text-[#0B1210] transition-colors cursor-pointer shadow-sm"
            >
              <Rocket className="w-4 h-4" />
              <span>Submit Application</span>
            </button>
          </div>
        </form>

        {/* Right Column: Track Highlights & Submitted Applications */}
        <div className="space-y-5">
          <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-5 space-y-3">
            <h3 className="text-sm font-bold text-[#F1F5F2]">
              What You Get — {activeTrack.title}
            </h3>
            <p className="text-xs text-[#94A89F] leading-relaxed">
              {activeTrack.summary}
            </p>
            <ul className="space-y-2 pt-1">
              {activeTrack.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs text-[#A3E6C1]"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#16A36A] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 space-y-2 border-t border-[#1E332B]">
              <div className="p-3 rounded-xl bg-[#0B1210] border border-[#16A36A]/35 space-y-1.5">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#F1F5F2]">
                  <Calendar className="w-3.5 h-3.5 text-[#16A36A]" />
                  <span>Crypto Build in Public — Live Meeting</span>
                </div>
                <p className="text-[11px] text-[#94A89F]">
                  Jan 6, 2027 • 4:55 – 5:55 PM
                </p>
                <a
                  href="https://calendar.app.google/fRx5u6ByZirH3LsY6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#16A36A] hover:bg-[#19B577] text-[11px] font-bold text-[#0B1210] transition-colors"
                >
                  <span>View details &amp; RSVP</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="p-3 rounded-xl bg-[#0B1210] border border-emerald-500/30 space-y-1.5">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#F1F5F2]">
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Social Media Share &amp; Earn Channel</span>
                </div>
                <p className="text-[11px] text-[#94A89F]">
                  Official WhatsApp channel for Earn via Posts updates &amp;
                  campaigns.
                </p>
                <a
                  href="https://whatsapp.com/channel/0029Vb9jbRQElagmpJuS9M3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-[11px] font-semibold text-[#A3E6C1] transition-colors"
                >
                  <span>Join WhatsApp Channel</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#F1F5F2]">
                Your Applications
              </h3>
              <span className="text-[11px] font-mono text-[#A3E6C1]">
                {applications.length}
              </span>
            </div>
            {applications.length === 0 ? (
              <p className="text-xs text-[#94A89F]">
                No applications submitted yet. Fill out the form to join!
              </p>
            ) : (
              <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                {applications.map((app) => (
                  <div
                    key={app.id}
                    className="p-3 rounded-xl bg-[#0B1210] border border-[#1E332B] space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#F1F5F2] truncate">
                        {app.ideaTitle}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[#16A36A]/15 text-[10px] font-mono text-[#A3E6C1] shrink-0">
                        {app.status}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#94A89F]">
                      {app.trackTitle}
                    </div>
                    <div className="flex items-center justify-between text-[10px] font-mono text-[#6E857B]">
                      <span>{app.id}</span>
                      <span>{app.submittedAt}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
