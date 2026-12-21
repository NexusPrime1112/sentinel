import React, { useState } from 'react';
import {
  CheckCircle2,
  Crown,
  Lock,
  Megaphone,
  Send,
  Shield,
  Trash2,
  UserCheck,
  Users,
} from 'lucide-react';
import {
  AdminAnnouncement,
  Community,
  GlobalTeam,
} from '../../types/sentinel';

interface AdminGovernanceViewProps {
  communities: Community[];
  teams: GlobalTeam[];
  announcements: AdminAnnouncement[];
  onUpdateCommunities: (next: Community[]) => void;
  onUpdateTeams: (next: GlobalTeam[]) => void;
  onAddAnnouncement: (next: AdminAnnouncement) => void;
}

const HIERARCHY_TIERS = [
  {
    tier: 'Tier 1',
    role: 'Platform Super-Admin (Operator)',
    scope: 'Global Infrastructure & Governance',
    permissions:
      'Pushes Global Hackathons & Announcements, verifies Global Teams, posts pinned team opportunities, and manages infrastructure.',
    icon: Crown,
    badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  },
  {
    tier: 'Tier 2',
    role: 'Community Owner',
    scope: 'Single Community Root',
    permissions:
      'Creates communities, starts rank-matched Community Wars, appoints Admins/Moderators, and manages invite codes.',
    icon: Shield,
    badge: 'bg-[#16A36A]/20 text-[#A3E6C1] border-[#16A36A]/40',
  },
  {
    tier: 'Tier 3',
    role: 'Community Admin / Moderator',
    scope: 'Channels & Member Safety',
    permissions:
      'Creates channels, pins announcements, promotes/demotes regular Members, and bans/unbans disruptive accounts.',
    icon: UserCheck,
    badge: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  },
  {
    tier: 'Tier 4',
    role: 'Member (End User)',
    scope: 'User Portal Experience',
    permissions:
      'Joins 1 community & multiple Global Teams, posts 24h team opportunities, claims daily points, and uses Streaming Portals.',
    icon: Users,
    badge: 'bg-[#182822] text-[#94A89F] border-[#1E332B]',
  },
];

export const AdminGovernanceView: React.FC<AdminGovernanceViewProps> = ({
  communities,
  teams,
  announcements,
  onUpdateCommunities,
  onUpdateTeams,
  onAddAnnouncement,
}) => {
  const [annTitle, setAnnTitle] = useState('');
  const [annMessage, setAnnMessage] = useState('');
  const [annAudience, setAnnAudience] = useState<AdminAnnouncement['audience']>(
    'All Communities',
  );

  const toggleVisibility = (id: string) => {
    onUpdateCommunities(
      communities.map((c) =>
        c.id === id
          ? {
              ...c,
              visibility: c.visibility === 'public' ? 'private' : 'public',
            }
          : c,
      ),
    );
  };

  const removeCommunity = (id: string) => {
    onUpdateCommunities(communities.filter((c) => c.id !== id));
  };

  const handlePushAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim() || !annMessage.trim()) return;
    onAddAnnouncement({
      id: `ann-${Date.now()}`,
      title: annTitle.trim(),
      message: annMessage.trim(),
      audience: annAudience,
      createdAt: 'Just now',
    });
    setAnnTitle('');
    setAnnMessage('');
  };

  const handleVerifyTeam = (teamId: string) => {
    onUpdateTeams(
      teams.map((t) => (t.id === teamId ? { ...t, status: 'verified' } : t)),
    );
  };

  const handleRemoveTeam = (teamId: string) => {
    onUpdateTeams(teams.filter((t) => t.id !== teamId));
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Megaphone className="w-4 h-4 text-[#16A36A]" />
          <div>
            <h2 className="text-sm font-semibold text-[#F1F5F2]">
              Push Admin Announcements
            </h2>
            <p className="text-xs text-[#94A89F]">
              Broadcast announcements to Communities, Members, Team Leaders, or
              Community Owners.
            </p>
          </div>
        </div>

        <form
          onSubmit={handlePushAnnouncement}
          className="grid grid-cols-1 md:grid-cols-4 gap-3"
        >
          <input
            type="text"
            required
            value={annTitle}
            onChange={(e) => setAnnTitle(e.target.value)}
            placeholder="Announcement title..."
            className="px-3 py-2 rounded-xl bg-[#0B1210] border border-[#1E332B] text-xs text-[#F1F5F2] focus:outline-none focus:border-[#16A36A]"
          />
          <input
            type="text"
            required
            value={annMessage}
            onChange={(e) => setAnnMessage(e.target.value)}
            placeholder="Announcement message..."
            className="md:col-span-2 px-3 py-2 rounded-xl bg-[#0B1210] border border-[#1E332B] text-xs text-[#F1F5F2] focus:outline-none focus:border-[#16A36A]"
          />
          <div className="flex gap-2">
            <select
              value={annAudience}
              onChange={(e) =>
                setAnnAudience(e.target.value as AdminAnnouncement['audience'])
              }
              className="flex-1 px-2.5 py-2 rounded-xl bg-[#0B1210] border border-[#1E332B] text-xs text-[#F1F5F2] focus:outline-none focus:border-[#16A36A]"
            >
              <option value="All Communities">All Communities</option>
              <option value="All Members">All Members</option>
              <option value="Team Leaders">Team Leaders</option>
              <option value="Community Owners">Community Owners</option>
            </select>
            <button
              type="submit"
              className="px-3.5 py-2 rounded-xl bg-[#16A36A] hover:bg-[#19B577] text-[#0B1210] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Push</span>
            </button>
          </div>
        </form>

        {announcements.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-[#1E332B]">
            {announcements.slice(0, 3).map((a) => (
              <div
                key={a.id}
                className="p-3 rounded-xl bg-[#0B1210] border border-[#1E332B] flex items-center justify-between gap-3 text-xs"
              >
                <div>
                  <span className="font-semibold text-[#F1F5F2]">
                    {a.title}:
                  </span>{' '}
                  <span className="text-[#94A89F]">{a.message}</span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#16A36A]/15 border border-[#16A36A]/35 text-[10px] font-mono text-[#A3E6C1] shrink-0">
                  {a.audience}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-5 space-y-4">
        <div>
          <h2 className="text-sm font-semibold text-[#F1F5F2]">
            Global Teams Verification &amp; Management
          </h2>
          <p className="text-xs text-[#94A89F]">
            Approve unverified team applications submitted by users or remove
            teams.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#1E332B] text-[#6E857B]">
                <th className="pb-3 font-medium">Team Name</th>
                <th className="pb-3 font-medium">Purpose</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E332B]/70">
              {teams.map((t) => (
                <tr key={t.id} className="hover:bg-[#182822]/50">
                  <td className="py-3 font-semibold text-[#F1F5F2]">
                    {t.name}
                  </td>
                  <td className="py-3 text-[#94A89F] max-w-md">{t.purpose}</td>
                  <td className="py-3">
                    <span
                      className={`px-2 py-0.5 rounded-full border text-[11px] font-mono ${
                        t.status === 'verified'
                          ? 'bg-[#16A36A]/20 text-[#A3E6C1] border-[#16A36A]/40'
                          : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                      }`}
                    >
                      {t.status}
                    </span>
                  </td>
                  <td className="py-3 text-right space-x-2">
                    {t.status === 'unverified' && (
                      <button
                        type="button"
                        onClick={() => handleVerifyTeam(t.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#16A36A] hover:bg-[#19B577] text-[#0B1210] text-[11px] font-semibold cursor-pointer"
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Verify</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleRemoveTeam(t.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 text-[11px] font-medium cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Remove</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-5">
        <div className="mb-4">
          <h2 className="text-sm font-semibold text-[#F1F5F2]">
            Sentinel Role &amp; Permission Hierarchy
          </h2>
          <p className="text-xs text-[#94A89F] mt-0.5">
            Strict separation between User Portal participation and Platform
            Admin operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {HIERARCHY_TIERS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.tier}
                className="p-4 rounded-xl bg-[#0B1210] border border-[#1E332B] space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`px-2 py-0.5 rounded-full border text-[11px] font-mono font-medium ${item.badge}`}
                  >
                    {item.tier}
                  </span>
                  <Icon className="w-4 h-4 text-[#94A89F]" />
                </div>
                <div className="text-sm font-semibold text-[#F1F5F2]">
                  {item.role}
                </div>
                <div className="text-[11px] font-medium text-[#A3E6C1]">
                  Scope: {item.scope}
                </div>
                <p className="text-xs text-[#94A89F] leading-relaxed">
                  {item.permissions}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-5">
        <div className="mb-4">
          <h2 className="text-sm font-semibold text-[#F1F5F2]">
            Global Community Registry
          </h2>
          <p className="text-xs text-[#94A89F]">
            Platform-level oversight across all hosted Sentinel communities.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#1E332B] text-[#6E857B]">
                <th className="pb-3 font-medium">Community</th>
                <th className="pb-3 font-medium">Category</th>
                <th className="pb-3 font-medium">Invite Code</th>
                <th className="pb-3 font-medium">Rank Points</th>
                <th className="pb-3 font-medium">Visibility</th>
                <th className="pb-3 font-medium text-right">Admin Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E332B]/70">
              {communities.map((comm) => (
                <tr key={comm.id} className="hover:bg-[#182822]/50">
                  <td className="py-3">
                    <div className="font-semibold text-[#F1F5F2]">
                      {comm.name}
                    </div>
                    <div className="text-[11px] font-mono text-[#6E857B]">
                      /{comm.slug}
                    </div>
                  </td>
                  <td className="py-3 text-[#94A89F]">{comm.category}</td>
                  <td className="py-3 font-mono text-[#94A89F]">
                    {comm.inviteCode}
                  </td>
                  <td className="py-3 font-mono text-[#A3E6C1]">
                    {comm.communityPoints.toLocaleString()} pts
                  </td>
                  <td className="py-3">
                    <button
                      type="button"
                      onClick={() => toggleVisibility(comm.id)}
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[11px] font-mono cursor-pointer ${
                        comm.visibility === 'public'
                          ? 'bg-[#16A36A]/20 text-[#A3E6C1] border-[#16A36A]/40'
                          : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                      }`}
                    >
                      {comm.visibility === 'private' && (
                        <Lock className="w-3 h-3" />
                      )}
                      {comm.visibility}
                    </button>
                  </td>
                  <td className="py-3 text-right">
                    <button
                      type="button"
                      onClick={() => removeCommunity(comm.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 text-[11px] font-medium cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Remove</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
