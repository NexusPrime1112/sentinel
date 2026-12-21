import React, { useState } from 'react';
import {
  Award,
  Check,
  Clock,
  Copy,
  Flame,
  KeyRound,
  Shield,
  Sparkles,
  Trophy,
  User,
} from 'lucide-react';
import { Community, NetworkathonState, UserProfile } from '../../types/sentinel';

interface ProfileViewProps {
  profile: UserProfile;
  communities: Community[];
  networkathon: NetworkathonState;
  onSaveProfile: (next: UserProfile) => void;
}

const AVATAR_GRADIENTS = [
  'from-[#16A36A] to-emerald-700',
  'from-emerald-500 to-teal-700',
  'from-sky-500 to-indigo-600',
  'from-amber-500 to-orange-600',
];

const ACHIEVEMENTS = [
  {
    id: 'ach-pioneer',
    title: 'Networkathon Pioneer',
    desc: 'Active participant in Networkathon 2026',
    icon: Flame,
    unlocked: true,
  },
  {
    id: 'ach-builder',
    title: 'Multi-Team Builder',
    desc: 'Joined Global Teams to learn & earn',
    icon: Sparkles,
    unlocked: true,
  },
  {
    id: 'ach-rank',
    title: 'Rewards Eligible',
    desc: 'Reached 100+ pts for Lucky Draw & Tiers',
    icon: Award,
    unlocked: true,
  },
];

export const ProfileView: React.FC<ProfileViewProps> = ({
  profile,
  communities,
  networkathon,
  onSaveProfile,
}) => {
  const [form, setForm] = useState<UserProfile>(profile);
  const [saved, setSaved] = useState(false);
  const [copiedKey, setCopiedKey] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  const handleCopyKey = async () => {
    try {
      await navigator.clipboard.writeText(form.identityKey);
      setCopiedKey(true);
      setTimeout(() => setCopiedKey(false), 1800);
    } catch {
      // Ignore clipboard errors
    }
  };

  const progressPct = Math.min(100, Math.round((networkathon.points / 1000) * 100));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Identity & Cover Card */}
        <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] overflow-hidden h-fit shadow-sm">
          <div className="h-24 bg-gradient-to-r from-[#16A36A]/30 via-[#121E19] to-emerald-900/40" />
          <div className="p-6 -mt-10 space-y-5">
            <div className="flex items-end gap-3.5">
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${form.avatarColor} border-4 border-[#121E19] flex items-center justify-center text-lg font-bold text-white shrink-0 shadow-md`}
              >
                {form.displayName.slice(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0 pb-1">
                <h2 className="text-base font-bold text-[#F1F5F2] truncate">
                  {form.displayName}
                </h2>
                <div className="text-xs font-mono text-[#A3E6C1] truncate">
                  {form.handle}
                </div>
              </div>
            </div>

            <p className="text-xs text-[#94A89F] leading-relaxed">{form.bio}</p>

            {/* Points Progress Bar */}
            <div className="p-3.5 rounded-xl bg-[#0B1210] border border-[#1E332B] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#94A89F] flex items-center gap-1.5">
                  <Trophy className="w-3.5 h-3.5 text-[#16A36A]" />
                  Reputation &amp; Points
                </span>
                <span className="font-mono font-bold text-[#A3E6C1]">
                  {networkathon.points.toLocaleString()} / 1,000 pts
                </span>
              </div>
              <div className="h-2 rounded-full bg-[#182822] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#16A36A] to-[#A3E6C1] transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#0B1210] border border-[#1E332B] space-y-2">
              <div className="flex items-center justify-between text-[11px] text-[#6E857B]">
                <span className="flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-[#16A36A]" />
                  Decentralized Identity
                </span>
                <button
                  type="button"
                  onClick={handleCopyKey}
                  className="text-[#A3E6C1] hover:text-white flex items-center gap-1 cursor-pointer"
                >
                  {copiedKey ? (
                    <>
                      <Check className="w-3 h-3 text-[#16A36A]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <div className="text-xs font-mono text-[#F1F5F2]">
                {form.identityKey}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-[#0B1210] border border-[#1E332B]">
                <div className="text-[#6E857B]">Share Code</div>
                <div className="text-xs font-mono font-semibold text-[#F1F5F2] mt-1 truncate">
                  {networkathon.myShareCode}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-[#0B1210] border border-[#1E332B]">
                <div className="text-[#6E857B]">Community</div>
                <div className="text-xs font-semibold text-[#A3E6C1] mt-1 truncate">
                  {communities.find((c) => c.joined)?.name ?? 'None'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Edit Form + Achievements + Activity Timeline */}
        <div className="lg:col-span-2 space-y-6">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-6 space-y-5"
          >
            <div className="flex items-center gap-2 border-b border-[#1E332B] pb-4">
              <User className="w-4 h-4 text-[#16A36A]" />
              <h3 className="text-sm font-semibold text-[#F1F5F2]">
                Profile &amp; Identity Settings
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#94A89F] mb-1.5">
                  Display Name
                </label>
                <input
                  type="text"
                  value={form.displayName}
                  onChange={(e) =>
                    setForm({ ...form, displayName: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#0B1210] border border-[#1E332B] text-xs text-[#F1F5F2] focus:outline-none focus:border-[#16A36A]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#94A89F] mb-1.5">
                  Sentinel Handle
                </label>
                <input
                  type="text"
                  value={form.handle}
                  onChange={(e) => setForm({ ...form, handle: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#0B1210] border border-[#1E332B] text-xs font-mono text-[#F1F5F2] focus:outline-none focus:border-[#16A36A]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#94A89F] mb-1.5">
                Bio
              </label>
              <textarea
                rows={2}
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#0B1210] border border-[#1E332B] text-xs text-[#F1F5F2] focus:outline-none focus:border-[#16A36A]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#94A89F] mb-1.5">
                Avatar Accent
              </label>
              <div className="flex items-center gap-2.5">
                {AVATAR_GRADIENTS.map((grad) => (
                  <button
                    key={grad}
                    type="button"
                    onClick={() => setForm({ ...form, avatarColor: grad })}
                    className={`w-8 h-8 rounded-lg bg-gradient-to-br ${grad} cursor-pointer ${
                      form.avatarColor === grad
                        ? 'ring-2 ring-[#A3E6C1] ring-offset-2 ring-offset-[#121E19]'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="flex items-center gap-1.5 text-xs text-[#6E857B]">
                <Shield className="w-3.5 h-3.5 text-[#16A36A]" />
                Stored locally in browser WebStorage
              </span>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#16A36A] hover:bg-[#19B577] text-[#0B1210] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                {saved ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Profile Saved</span>
                  </>
                ) : (
                  <span>Save Profile</span>
                )}
              </button>
            </div>
          </form>

          {/* Achievement Badges & Activity Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-5 space-y-3">
              <h3 className="text-sm font-semibold text-[#F1F5F2]">
                Achievement Badges
              </h3>
              <div className="space-y-2.5">
                {ACHIEVEMENTS.map((ach) => {
                  const Icon = ach.icon;
                  return (
                    <div
                      key={ach.id}
                      className="p-3 rounded-xl bg-[#0B1210] border border-[#1E332B] flex items-center gap-3"
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#16A36A]/20 text-[#A3E6C1] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[#F1F5F2]">
                          {ach.title}
                        </div>
                        <div className="text-[11px] text-[#94A89F]">
                          {ach.desc}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-5 space-y-3">
              <h3 className="text-sm font-semibold text-[#F1F5F2] flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#16A36A]" />
                <span>Recent Activity</span>
              </h3>
              <div className="space-y-2.5">
                {networkathon.redeemedCodes.slice(0, 3).map((entry, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-[#0B1210] border border-[#1E332B] flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-mono text-[#F1F5F2]">
                        {entry.code}
                      </div>
                      <div className="text-[11px] text-[#6E857B]">
                        {entry.date}
                      </div>
                    </div>
                    <span className="font-mono font-semibold text-[#A3E6C1]">
                      +{entry.pointsAwarded} pts
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
