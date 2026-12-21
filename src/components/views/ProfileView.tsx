import React, { useState } from 'react';
import { Check, Copy, KeyRound, Shield, Trophy, User } from 'lucide-react';
import { Community, NetworkathonState, UserProfile } from '../../types/sentinel';

interface ProfileViewProps {
  profile: UserProfile;
  communities: Community[];
  networkathon: NetworkathonState;
  onSaveProfile: (next: UserProfile) => void;
}

const AVATAR_GRADIENTS = [
  'from-indigo-600 to-blue-600',
  'from-slate-800 to-slate-900',
  'from-emerald-600 to-teal-600',
  'from-amber-500 to-orange-600',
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

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Identity Card */}
      <div className="rounded-xl bg-white border border-slate-200 p-6 space-y-5 h-fit shadow-2xs">
        <div className="flex items-center gap-3.5">
          <div
            className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${form.avatarColor} flex items-center justify-center text-lg font-bold text-white shrink-0`}
          >
            {form.displayName.slice(0, 2).toUpperCase()}
          </div>
          <div className="min-w-0">
            <h2 className="text-base font-semibold text-slate-900 truncate">
              {form.displayName}
            </h2>
            <div className="text-xs font-mono text-indigo-600 truncate">
              {form.handle}
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed">{form.bio}</p>

        <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
          <div className="flex items-center justify-between text-[11px] text-slate-500">
            <span className="flex items-center gap-1.5">
              <KeyRound className="w-3.5 h-3.5 text-indigo-600" />
              Decentralized Identity
            </span>
            <button
              type="button"
              onClick={handleCopyKey}
              className="text-slate-700 hover:text-slate-900 flex items-center gap-1 cursor-pointer"
            >
              {copiedKey ? (
                <>
                  <Check className="w-3 h-3 text-emerald-600" />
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
          <div className="text-xs font-mono text-slate-900">
            {form.identityKey}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-lg bg-indigo-50 border border-indigo-200">
            <div className="text-indigo-700 flex items-center gap-1">
              <Trophy className="w-3.5 h-3.5" />
              <span>Your Points</span>
            </div>
            <div className="text-lg font-mono font-bold text-indigo-900 mt-0.5">
              {networkathon.points.toLocaleString()} pts
            </div>
          </div>
          <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
            <div className="text-slate-500">Share Code</div>
            <div className="text-xs font-mono font-semibold text-slate-900 mt-1.5 truncate">
              {networkathon.myShareCode}
            </div>
          </div>
          <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
            <div className="text-slate-500">Community</div>
            <div className="text-xs font-semibold text-slate-900 mt-1.5 truncate">
              {communities.find((c) => c.joined)?.name ?? 'None'}
            </div>
          </div>
          <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
            <div className="text-slate-500">Wallet</div>
            <div className="text-xs font-mono text-emerald-600 mt-1.5 truncate">
              {form.walletAddress}
            </div>
          </div>
        </div>
      </div>

      {/* Edit Profile Form */}
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-2 rounded-xl bg-white border border-slate-200 p-6 space-y-5 shadow-2xs"
      >
        <div className="flex items-center gap-2 border-b border-slate-200 pb-4">
          <User className="w-4 h-4 text-indigo-600" />
          <h3 className="text-sm font-semibold text-slate-900">
            User Profile & Identity Settings
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">
              Display Name
            </label>
            <input
              type="text"
              value={form.displayName}
              onChange={(e) =>
                setForm({ ...form, displayName: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">
              Sentinel Handle
            </label>
            <input
              type="text"
              value={form.handle}
              onChange={(e) => setForm({ ...form, handle: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono text-slate-900 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">
            Bio
          </label>
          <textarea
            rows={3}
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
            className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">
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
                    ? 'ring-2 ring-slate-900 ring-offset-2 ring-offset-white'
                    : 'opacity-70 hover:opacity-100'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="flex items-center gap-1.5 text-xs text-slate-500">
            <Shield className="w-3.5 h-3.5 text-emerald-600" />
            Stored locally in browser WebStorage
          </span>
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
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
    </div>
  );
};
