import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  Compass,
  Copy,
  Hash,
  Heart,
  Lock,
  Megaphone,
  MessageSquare,
  Pin,
  Plus,
  Send,
  Settings,
  Shield,
  Users,
  X,
} from 'lucide-react';
import {
  AdminAnnouncement,
  Community,
  CommunityRole,
  UserProfile,
} from '../../types/sentinel';

interface CommunityHubViewProps {
  communities: Community[];
  announcements: AdminAnnouncement[];
  userProfile: UserProfile;
  onUpdateCommunities: (next: Community[]) => void;
}

type HubMode = 'workspace' | 'discover';
type CommunitySubTab = 'feed' | 'members' | 'manage';

const ROLE_COLORS: Record<CommunityRole, string> = {
  Owner: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  Admin: 'bg-[#16A36A]/20 text-[#A3E6C1] border-[#16A36A]/40',
  Moderator: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  Member: 'bg-[#182822] text-[#94A89F] border-[#1E332B]',
};

const ACCENT_OPTIONS = [
  'from-[#16A36A] to-emerald-700',
  'from-emerald-500 to-teal-700',
  'from-sky-500 to-indigo-600',
  'from-amber-500 to-orange-600',
];

export const CommunityHubView: React.FC<CommunityHubViewProps> = ({
  communities,
  announcements,
  userProfile,
  onUpdateCommunities,
}) => {
  const joinedCommunity = useMemo(
    () => communities.find((c) => c.joined),
    [communities],
  );

  const [hubMode, setHubMode] = useState<HubMode>(
    joinedCommunity ? 'workspace' : 'discover',
  );
  const [subTab, setSubTab] = useState<CommunitySubTab>('feed');
  const [selectedChannelId, setSelectedChannelId] = useState<string>('');
  const [postDraft, setPostDraft] = useState('');
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});
  const [openCommentsPostId, setOpenCommentsPostId] = useState<string | null>(
    null,
  );
  const [ruleAlert, setRuleAlert] = useState<string>('');

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState('Decentralized Social');
  const [newDescription, setNewDescription] = useState('');
  const [newVisibility, setNewVisibility] = useState<'public' | 'private'>(
    'public',
  );
  const [newAccent, setNewAccent] = useState(ACCENT_OPTIONS[0]);

  const [showNewChannel, setShowNewChannel] = useState(false);
  const [newChannelName, setNewChannelName] = useState('');

  const [inviteInput, setInviteInput] = useState('');
  const [inviteFeedback, setInviteFeedback] = useState('');
  const [copiedInvite, setCopiedInvite] = useState(false);

  const activeCommunity = joinedCommunity;

  const activeChannel = useMemo(() => {
    if (!activeCommunity) return undefined;
    return (
      activeCommunity.channels.find((ch) => ch.id === selectedChannelId) ??
      activeCommunity.channels[0]
    );
  }, [activeCommunity, selectedChannelId]);

  const myMemberRecord = useMemo(() => {
    if (!activeCommunity) return undefined;
    return activeCommunity.members.find(
      (m) => m.handle === userProfile.handle || m.id === 'mem-me',
    );
  }, [activeCommunity, userProfile.handle]);

  const canManage =
    myMemberRecord?.role === 'Owner' ||
    myMemberRecord?.role === 'Admin' ||
    myMemberRecord?.role === 'Moderator';

  const updateCommunity = (
    communityId: string,
    updater: (c: Community) => Community,
  ) => {
    onUpdateCommunities(
      communities.map((c) => (c.id === communityId ? updater(c) : c)),
    );
  };

  const handleOpenCreateModal = () => {
    if (joinedCommunity) {
      setRuleAlert(
        `1-Community Rule: You are already a member of "${joinedCommunity.name}". Leave your current community in Manage before creating a new one.`,
      );
      return;
    }
    setRuleAlert('');
    setShowCreateModal(true);
  };

  const handleCreateCommunity = (e: React.FormEvent) => {
    e.preventDefault();
    if (joinedCommunity) return;
    const trimmed = newName.trim();
    if (!trimmed) return;

    const slug = trimmed
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const id = `comm-${Date.now()}`;
    const inviteCode = `SNT-${slug.slice(0, 6).toUpperCase() || 'HUB'}-${Math.floor(
      100 + Math.random() * 900,
    )}`;

    const annId = `ch-${Date.now()}-1`;
    const created: Community = {
      id,
      name: trimmed,
      slug: slug || id,
      category: newCategory,
      description:
        newDescription.trim() ||
        'User-created decentralized community space on Sentinel.',
      visibility: newVisibility,
      inviteCode,
      accentColor: newAccent,
      joined: true,
      rank: communities.length + 1,
      communityPoints: 100,
      channels: [
        {
          id: annId,
          name: 'announcements',
          topic: 'Community announcements & rules',
        },
        {
          id: `ch-${Date.now()}-2`,
          name: 'general',
          topic: 'General chat and member threads',
        },
      ],
      members: [
        {
          id: 'mem-me',
          displayName: userProfile.displayName,
          handle: userProfile.handle,
          role: 'Owner',
          joinedAt: new Date().toISOString().slice(0, 10),
          status: 'online',
          keyFingerprint: userProfile.identityKey,
        },
      ],
      posts: [
        {
          id: `post-${Date.now()}`,
          channelId: annId,
          authorName: userProfile.displayName,
          authorHandle: userProfile.handle,
          authorRole: 'Owner',
          content: `Welcome to ${trimmed}! Share the invite code ${inviteCode} to bring members in.`,
          createdAt: 'Just now',
          likes: 1,
          pinned: true,
          comments: [],
        },
      ],
    };

    onUpdateCommunities([created, ...communities]);
    setSelectedChannelId(annId);
    setHubMode('workspace');
    setSubTab('feed');
    setShowCreateModal(false);
    setNewName('');
    setNewDescription('');
  };

  const handleJoinCommunity = (communityId: string) => {
    if (joinedCommunity && joinedCommunity.id !== communityId) {
      setRuleAlert(
        `1-Community Rule: You are already in "${joinedCommunity.name}". Leave it first to join another community.`,
      );
      return;
    }
    setRuleAlert('');
    updateCommunity(communityId, (c) => {
      const alreadyMember = c.members.some(
        (m) => m.handle === userProfile.handle || m.id === 'mem-me',
      );
      return {
        ...c,
        joined: true,
        members: alreadyMember
          ? c.members
          : [
              ...c.members,
              {
                id: 'mem-me',
                displayName: userProfile.displayName,
                handle: userProfile.handle,
                role: 'Member',
                joinedAt: new Date().toISOString().slice(0, 10),
                status: 'online',
                keyFingerprint: userProfile.identityKey,
              },
            ],
      };
    });
    setHubMode('workspace');
    setSubTab('feed');
  };

  const handleLeaveCurrentCommunity = () => {
    if (!activeCommunity) return;
    updateCommunity(activeCommunity.id, (c) => ({
      ...c,
      joined: false,
      members: c.members.filter((m) => m.id !== 'mem-me'),
    }));
    setRuleAlert('');
    setHubMode('discover');
  };

  const handleJoinByInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (joinedCommunity) {
      setInviteFeedback(
        `1-Community Rule: Leave "${joinedCommunity.name}" first before joining via invite.`,
      );
      return;
    }
    const code = inviteInput.trim().toUpperCase();
    if (!code) return;
    const match = communities.find(
      (c) => c.inviteCode.toUpperCase() === code,
    );
    if (!match) {
      setInviteFeedback('No community found for that invite code.');
      return;
    }
    handleJoinCommunity(match.id);
    setInviteInput('');
    setInviteFeedback('');
  };

  const handleCreateChannel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCommunity) return;
    const clean = newChannelName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-');
    if (!clean) return;
    const chId = `ch-${Date.now()}`;
    updateCommunity(activeCommunity.id, (c) => ({
      ...c,
      channels: [
        ...c.channels,
        { id: chId, name: clean, topic: `Discussion in #${clean}` },
      ],
    }));
    setSelectedChannelId(chId);
    setNewChannelName('');
    setShowNewChannel(false);
  };

  const handlePublishPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCommunity || !activeChannel || !postDraft.trim()) return;
    const newPost = {
      id: `post-${Date.now()}`,
      channelId: activeChannel.id,
      authorName: userProfile.displayName,
      authorHandle: userProfile.handle,
      authorRole: myMemberRecord?.role ?? 'Member',
      content: postDraft.trim(),
      createdAt: 'Just now',
      likes: 0,
      likedByMe: false,
      comments: [],
    };
    updateCommunity(activeCommunity.id, (c) => ({
      ...c,
      posts: [newPost, ...c.posts],
    }));
    setPostDraft('');
  };

  const handleToggleLike = (postId: string) => {
    if (!activeCommunity) return;
    updateCommunity(activeCommunity.id, (c) => ({
      ...c,
      posts: c.posts.map((p) =>
        p.id === postId
          ? {
              ...p,
              likedByMe: !p.likedByMe,
              likes: p.likedByMe ? Math.max(0, p.likes - 1) : p.likes + 1,
            }
          : p,
      ),
    }));
  };

  const handleAddComment = (postId: string) => {
    if (!activeCommunity) return;
    const text = (commentDrafts[postId] ?? '').trim();
    if (!text) return;
    updateCommunity(activeCommunity.id, (c) => ({
      ...c,
      posts: c.posts.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  id: `c-${Date.now()}`,
                  authorName: userProfile.displayName,
                  authorHandle: userProfile.handle,
                  content: text,
                  createdAt: 'Just now',
                },
              ],
            }
          : p,
      ),
    }));
    setCommentDrafts((prev) => ({ ...prev, [postId]: '' }));
  };

  const handleRoleChange = (memberId: string, role: CommunityRole) => {
    if (!activeCommunity) return;
    updateCommunity(activeCommunity.id, (c) => ({
      ...c,
      members: c.members.map((m) =>
        m.id === memberId ? { ...m, role } : m,
      ),
    }));
  };

  const handleToggleBan = (memberId: string) => {
    if (!activeCommunity) return;
    updateCommunity(activeCommunity.id, (c) => ({
      ...c,
      members: c.members.map((m) =>
        m.id === memberId
          ? { ...m, status: m.status === 'banned' ? 'online' : 'banned' }
          : m,
      ),
    }));
  };

  const handleCopyInvite = async () => {
    if (!activeCommunity) return;
    try {
      await navigator.clipboard.writeText(activeCommunity.inviteCode);
      setCopiedInvite(true);
      setTimeout(() => setCopiedInvite(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const channelPosts = useMemo(() => {
    if (!activeCommunity || !activeChannel) return [];
    return activeCommunity.posts
      .filter((p) => p.channelId === activeChannel.id)
      .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));
  }, [activeCommunity, activeChannel]);

  const latestAnnouncement = announcements[0];

  return (
    <div className="space-y-5">
      {/* Rich Admin Announcement Card */}
      {latestAnnouncement && (
        <div className="rounded-2xl bg-gradient-to-r from-[#121E19] via-[#152821] to-[#121E19] border border-[#16A36A]/35 p-4 flex items-start gap-3 shadow-sm">
          <div className="w-8 h-8 rounded-lg bg-[#16A36A]/20 text-[#A3E6C1] flex items-center justify-center shrink-0">
            <Megaphone className="w-4 h-4" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-semibold text-[#F1F5F2]">
                {latestAnnouncement.title}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#16A36A]/15 border border-[#16A36A]/30 text-[10px] font-mono text-[#A3E6C1]">
                {latestAnnouncement.audience}
              </span>
            </div>
            <p className="text-xs text-[#94A89F] mt-1">
              {latestAnnouncement.message}
            </p>
          </div>
        </div>
      )}

      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setHubMode('workspace')}
            disabled={!joinedCommunity}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50 ${
              hubMode === 'workspace'
                ? 'bg-[#16A36A]/15 text-[#A3E6C1] border border-[#16A36A]/40'
                : 'bg-[#121E19] text-[#94A89F] border border-[#1E332B] hover:text-[#F1F5F2]'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>My Community</span>
          </button>
          <button
            type="button"
            onClick={() => setHubMode('discover')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
              hubMode === 'discover'
                ? 'bg-[#16A36A]/15 text-[#A3E6C1] border border-[#16A36A]/40'
                : 'bg-[#121E19] text-[#94A89F] border border-[#1E332B] hover:text-[#F1F5F2]'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>Discover &amp; Join</span>
          </button>
        </div>

        <button
          type="button"
          onClick={handleOpenCreateModal}
          className="px-4 py-2 rounded-xl bg-[#16A36A] hover:bg-[#19B577] text-[#0B1210] text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Create Community</span>
        </button>
      </div>

      {ruleAlert && (
        <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 p-3.5 flex items-center justify-between gap-3 text-xs text-amber-200">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{ruleAlert}</span>
          </div>
          <button
            type="button"
            onClick={() => setRuleAlert('')}
            className="p-1 text-amber-300 hover:text-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Discover & Join — Invite Code ONLY */}
      {hubMode === 'discover' ? (
        <form
          onSubmit={handleJoinByInvite}
          className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-6 max-w-2xl space-y-4 shadow-sm"
        >
          <div>
            <h2 className="text-base font-semibold text-[#F1F5F2]">
              Enter Code to Find &amp; Join Community
            </h2>
            <p className="text-xs text-[#94A89F] mt-1">
              Communities are invite-only to discover. Enter a valid community
              invite code below to join.
            </p>
            {inviteFeedback && (
              <p className="text-xs text-rose-400 mt-2 font-medium">
                {inviteFeedback}
              </p>
            )}
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <input
              type="text"
              value={inviteInput}
              onChange={(e) => setInviteInput(e.target.value)}
              placeholder="Enter community invite code (e.g. SNT-CINEMA-88)"
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#0B1210] border border-[#1E332B] text-xs font-mono text-[#F1F5F2] placeholder:text-[#6E857B] focus:outline-none focus:border-[#16A36A]"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#16A36A] hover:bg-[#19B577] text-[#0B1210] text-xs font-semibold cursor-pointer"
            >
              Find &amp; Join
            </button>
          </div>
        </form>
      ) : activeCommunity ? (
        <div className="space-y-4">
          {/* Community Cover Banner & Header */}
          <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] overflow-hidden shadow-sm">
            <div className="h-28 bg-gradient-to-r from-[#0F241B] via-[#16A36A]/25 to-[#0E1713] relative overflow-hidden flex items-center justify-end px-6">
              <img
                src="./images/hero-community.svg"
                alt="Community Banner"
                className="h-24 w-48 rounded-xl object-cover opacity-80 border border-[#1E332B] hidden sm:block animate-float-slow"
              />
            </div>

            <div className="p-5 -mt-6 relative flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="flex items-end gap-3.5">
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${activeCommunity.accentColor} border-4 border-[#121E19] flex items-center justify-center text-base font-bold text-white shrink-0 shadow-md`}
                >
                  {activeCommunity.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="pt-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-base font-bold text-[#F1F5F2]">
                      {activeCommunity.name}
                    </h2>
                    {activeCommunity.visibility === 'private' && (
                      <Lock className="w-3.5 h-3.5 text-amber-400" />
                    )}
                    {myMemberRecord && (
                      <span
                        className={`px-2 py-0.5 rounded-full border text-[10px] font-mono ${ROLE_COLORS[myMemberRecord.role]}`}
                      >
                        {myMemberRecord.role}
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded-full bg-[#16A36A]/15 border border-[#16A36A]/30 text-[10px] font-mono text-[#A3E6C1]">
                      Rank #{activeCommunity.rank}
                    </span>
                  </div>
                  <p className="text-xs text-[#94A89F] mt-1">
                    {activeCommunity.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Avatar Stack (no member counts) */}
                <div className="hidden sm:flex -space-x-2 mr-1">
                  {activeCommunity.members.slice(0, 4).map((m) => (
                    <div
                      key={m.id}
                      title={m.displayName}
                      className="w-7 h-7 rounded-full bg-[#182822] border-2 border-[#121E19] flex items-center justify-center text-[10px] font-bold text-[#A3E6C1]"
                    >
                      {m.displayName.slice(0, 1)}
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleCopyInvite}
                  className="px-3 py-1.5 rounded-xl bg-[#0B1210] hover:bg-[#182822] border border-[#1E332B] text-xs font-mono text-[#A3E6C1] flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedInvite ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#16A36A]" />
                      <span>Copied {activeCommunity.inviteCode}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#16A36A]" />
                      <span>Invite: {activeCommunity.inviteCode}</span>
                    </>
                  )}
                </button>

                <div className="flex items-center bg-[#0B1210] border border-[#1E332B] rounded-xl p-0.5">
                  {(
                    [
                      { id: 'feed', label: 'Channels', icon: Hash },
                      { id: 'members', label: 'Roles', icon: Shield },
                      { id: 'manage', label: 'Manage', icon: Settings },
                    ] as const
                  ).map((t) => {
                    const Icon = t.icon;
                    const active = subTab === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setSubTab(t.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 cursor-pointer ${
                          active
                            ? 'bg-[#16A36A] text-[#0B1210] font-semibold'
                            : 'text-[#94A89F] hover:text-[#F1F5F2]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{t.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Channels & Feed */}
          {subTab === 'feed' && (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
              <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-4 space-y-3 h-fit">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6E857B]">
                    Channels
                  </span>
                  {canManage && (
                    <button
                      type="button"
                      onClick={() => setShowNewChannel((v) => !v)}
                      className="p-1 rounded text-[#94A89F] hover:text-[#A3E6C1] hover:bg-[#182822] cursor-pointer"
                      title="Create channel"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {showNewChannel && (
                  <form onSubmit={handleCreateChannel} className="flex gap-1.5">
                    <input
                      type="text"
                      value={newChannelName}
                      onChange={(e) => setNewChannelName(e.target.value)}
                      placeholder="channel-name"
                      className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg bg-[#0B1210] border border-[#1E332B] text-xs font-mono text-[#F1F5F2] focus:outline-none focus:border-[#16A36A]"
                    />
                    <button
                      type="submit"
                      className="px-2.5 py-1.5 rounded-lg bg-[#16A36A] text-[#0B1210] text-xs font-semibold cursor-pointer"
                    >
                      Add
                    </button>
                  </form>
                )}

                <div className="space-y-1">
                  {activeCommunity.channels.map((ch, idx) => {
                    const isActive = activeChannel?.id === ch.id;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => setSelectedChannelId(ch.id)}
                        className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-medium text-left transition-all cursor-pointer ${
                          isActive
                            ? 'bg-[#16A36A]/15 text-[#A3E6C1] border border-[#16A36A]/35'
                            : 'text-[#94A89F] hover:text-[#F1F5F2] hover:bg-[#182822] border border-transparent'
                        }`}
                      >
                        <span className="flex items-center gap-2 truncate">
                          <Hash className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{ch.name}</span>
                        </span>
                        {!isActive && idx === 0 && (
                          <span className="w-2 h-2 rounded-full bg-[#16A36A] shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-3 space-y-4">
                {activeChannel && (
                  <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#F1F5F2]">
                      <Hash className="w-4 h-4 text-[#16A36A]" />
                      <span>{activeChannel.name}</span>
                    </div>
                    <p className="text-xs text-[#94A89F] mt-0.5">
                      {activeChannel.topic}
                    </p>

                    <form
                      onSubmit={handlePublishPost}
                      className="mt-4 flex flex-col sm:flex-row gap-2.5"
                    >
                      <input
                        type="text"
                        value={postDraft}
                        onChange={(e) => setPostDraft(e.target.value)}
                        placeholder={`Message #${activeChannel.name} as ${userProfile.displayName}...`}
                        className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#0B1210] border border-[#1E332B] text-xs text-[#F1F5F2] placeholder:text-[#6E857B] focus:outline-none focus:border-[#16A36A]"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2.5 rounded-xl bg-[#16A36A] hover:bg-[#19B577] text-[#0B1210] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Post</span>
                      </button>
                    </form>
                  </div>
                )}

                {channelPosts.length === 0 ? (
                  <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-8 text-center text-xs text-[#6E857B]">
                    No posts in #{activeChannel?.name} yet. Start the
                    conversation above!
                  </div>
                ) : (
                  channelPosts.map((post) => (
                    <div
                      key={post.id}
                      className="rounded-2xl bg-[#121E19] border border-[#1E332B] hover:border-[#2C4A3E] p-4 space-y-3 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <div className="w-7 h-7 rounded-full bg-[#182822] border border-[#1E332B] flex items-center justify-center text-[11px] font-bold text-[#A3E6C1]">
                            {post.authorName.slice(0, 1)}
                          </div>
                          <span className="text-xs font-semibold text-[#F1F5F2]">
                            {post.authorName}
                          </span>
                          <span className="text-[11px] font-mono text-[#6E857B]">
                            {post.authorHandle}
                          </span>
                          <span
                            className={`px-1.5 py-0.5 rounded-full border text-[10px] font-mono ${ROLE_COLORS[post.authorRole]}`}
                          >
                            {post.authorRole}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-[11px] text-[#6E857B]">
                          {post.pinned && (
                            <span className="flex items-center gap-1 text-amber-300 font-mono">
                              <Pin className="w-3 h-3" />
                              Pinned
                            </span>
                          )}
                          <span>{post.createdAt}</span>
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-[#DCE7E1] leading-relaxed">
                        {post.content}
                      </p>

                      <div className="flex items-center gap-4 pt-1">
                        <button
                          type="button"
                          onClick={() => handleToggleLike(post.id)}
                          className={`flex items-center gap-1.5 text-xs cursor-pointer ${
                            post.likedByMe
                              ? 'text-rose-400'
                              : 'text-[#94A89F] hover:text-[#F1F5F2]'
                          }`}
                        >
                          <Heart
                            className={`w-3.5 h-3.5 ${
                              post.likedByMe ? 'fill-current' : ''
                            }`}
                          />
                          <span>{post.likes}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setOpenCommentsPostId(
                              openCommentsPostId === post.id ? null : post.id,
                            )
                          }
                          className="flex items-center gap-1.5 text-xs text-[#94A89F] hover:text-[#F1F5F2] cursor-pointer"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>{post.comments.length} Replies</span>
                        </button>
                      </div>

                      {openCommentsPostId === post.id && (
                        <div className="pt-3 border-t border-[#1E332B] space-y-2.5">
                          {post.comments.map((c) => (
                            <div
                              key={c.id}
                              className="p-2.5 rounded-xl bg-[#0B1210] border border-[#1E332B] text-xs"
                            >
                              <div className="flex items-center justify-between text-[11px] text-[#6E857B]">
                                <span className="font-semibold text-[#F1F5F2]">
                                  {c.authorName}{' '}
                                  <span className="font-mono text-[#6E857B]">
                                    {c.authorHandle}
                                  </span>
                                </span>
                                <span>{c.createdAt}</span>
                              </div>
                              <p className="text-[#94A89F] mt-1">{c.content}</p>
                            </div>
                          ))}

                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={commentDrafts[post.id] ?? ''}
                              onChange={(e) =>
                                setCommentDrafts((prev) => ({
                                  ...prev,
                                  [post.id]: e.target.value,
                                }))
                              }
                              placeholder="Write a reply..."
                              className="flex-1 px-3 py-1.5 rounded-xl bg-[#0B1210] border border-[#1E332B] text-xs text-[#F1F5F2] focus:outline-none focus:border-[#16A36A]"
                            />
                            <button
                              type="button"
                              onClick={() => handleAddComment(post.id)}
                              className="px-3 py-1.5 rounded-xl bg-[#16A36A] hover:bg-[#19B577] text-xs font-semibold text-[#0B1210] cursor-pointer"
                            >
                              Reply
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Roles & Permissions (NO member counts) */}
          {subTab === 'members' && (
            <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-5">
              <div className="mb-4">
                <h3 className="text-sm font-semibold text-[#F1F5F2]">
                  Roles &amp; Permissions
                </h3>
                <p className="text-xs text-[#94A89F]">
                  Assign Admin/Moderator roles or moderate community access.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#1E332B] text-[#6E857B]">
                      <th className="pb-3 font-medium">Member</th>
                      <th className="pb-3 font-medium">Identity Key</th>
                      <th className="pb-3 font-medium">Joined</th>
                      <th className="pb-3 font-medium">Role</th>
                      <th className="pb-3 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1E332B]/70">
                    {activeCommunity.members.map((m) => (
                      <tr key={m.id} className="hover:bg-[#182822]/50">
                        <td className="py-3">
                          <div className="font-medium text-[#F1F5F2]">
                            {m.displayName}
                          </div>
                          <div className="text-[11px] font-mono text-[#6E857B]">
                            {m.handle}
                          </div>
                        </td>
                        <td className="py-3 font-mono text-[#94A89F]">
                          {m.keyFingerprint}
                        </td>
                        <td className="py-3 font-mono text-[#6E857B]">
                          {m.joinedAt}
                        </td>
                        <td className="py-3">
                          {canManage && m.role !== 'Owner' ? (
                            <select
                              value={m.role}
                              onChange={(e) =>
                                handleRoleChange(
                                  m.id,
                                  e.target.value as CommunityRole,
                                )
                              }
                              className="px-2 py-1 rounded-lg bg-[#0B1210] border border-[#1E332B] text-xs font-mono text-[#F1F5F2] focus:outline-none focus:border-[#16A36A]"
                            >
                              <option value="Admin">Admin</option>
                              <option value="Moderator">Moderator</option>
                              <option value="Member">Member</option>
                            </select>
                          ) : (
                            <span
                              className={`px-2 py-0.5 rounded-full border text-[11px] font-mono ${ROLE_COLORS[m.role]}`}
                            >
                              {m.role}
                            </span>
                          )}
                        </td>
                        <td className="py-3 text-right">
                          {canManage && m.role !== 'Owner' ? (
                            <button
                              type="button"
                              onClick={() => handleToggleBan(m.id)}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono cursor-pointer ${
                                m.status === 'banned'
                                  ? 'bg-[#16A36A]/20 text-[#A3E6C1]'
                                  : 'bg-rose-500/15 text-rose-300 hover:bg-rose-500/25'
                              }`}
                            >
                              {m.status === 'banned' ? 'Unban' : 'Ban'}
                            </button>
                          ) : (
                            <span className="text-[11px] font-mono text-[#6E857B]">
                              {m.status}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Manage */}
          {subTab === 'manage' && (
            <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-5 max-w-2xl space-y-4">
              <h3 className="text-sm font-semibold text-[#F1F5F2]">
                Community Settings
              </h3>

              <div>
                <label className="block text-xs text-[#94A89F] mb-1">
                  Community Name
                </label>
                <input
                  type="text"
                  value={activeCommunity.name}
                  disabled={!canManage}
                  onChange={(e) =>
                    updateCommunity(activeCommunity.id, (c) => ({
                      ...c,
                      name: e.target.value,
                    }))
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#0B1210] border border-[#1E332B] text-xs text-[#F1F5F2] disabled:opacity-60 focus:outline-none focus:border-[#16A36A]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#94A89F] mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={activeCommunity.description}
                  disabled={!canManage}
                  onChange={(e) =>
                    updateCommunity(activeCommunity.id, (c) => ({
                      ...c,
                      description: e.target.value,
                    }))
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#0B1210] border border-[#1E332B] text-xs text-[#F1F5F2] disabled:opacity-60 focus:outline-none focus:border-[#16A36A]"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-[#6E857B]">
                  Leaving frees your community slot so you can join another.
                </span>
                <button
                  type="button"
                  onClick={handleLeaveCurrentCommunity}
                  className="px-3 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 text-xs font-medium cursor-pointer"
                >
                  Leave Community
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-8 text-center space-y-3">
          <div className="text-sm font-semibold text-[#F1F5F2]">
            You are not in a community yet
          </div>
          <p className="text-xs text-[#94A89F]">
            Enter a community invite code in Discover &amp; Join, or create
            your own.
          </p>
          <button
            type="button"
            onClick={() => setHubMode('discover')}
            className="px-4 py-2 rounded-xl bg-[#16A36A] text-[#0B1210] text-xs font-semibold cursor-pointer"
          >
            Enter Invite Code
          </button>
        </div>
      )}

      {/* Create Community Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-[#121E19] border border-[#1E332B] p-6 space-y-4 shadow-2xl animate-pop-in">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#F1F5F2]">
                Create a Sentinel Community
              </h2>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="p-1 rounded text-[#94A89F] hover:text-[#F1F5F2] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateCommunity} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#94A89F] mb-1">
                  Community Name
                </label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Builders Guild"
                  className="w-full px-3 py-2 rounded-xl bg-[#0B1210] border border-[#1E332B] text-xs text-[#F1F5F2] focus:outline-none focus:border-[#16A36A]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#94A89F] mb-1">
                    Category
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#0B1210] border border-[#1E332B] text-xs text-[#F1F5F2] focus:outline-none focus:border-[#16A36A]"
                  >
                    <option>Decentralized Social</option>
                    <option>Movies &amp; Watch Parties</option>
                    <option>Gaming &amp; Tournaments</option>
                    <option>Tech &amp; Developers</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#94A89F] mb-1">
                    Visibility
                  </label>
                  <select
                    value={newVisibility}
                    onChange={(e) =>
                      setNewVisibility(e.target.value as 'public' | 'private')
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#0B1210] border border-[#1E332B] text-xs text-[#F1F5F2] focus:outline-none focus:border-[#16A36A]"
                  >
                    <option value="public">Public</option>
                    <option value="private">Private (Invite Only)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#94A89F] mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="What is this community about?"
                  className="w-full px-3 py-2 rounded-xl bg-[#0B1210] border border-[#1E332B] text-xs text-[#F1F5F2] focus:outline-none focus:border-[#16A36A]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#94A89F] mb-1.5">
                  Badge Accent
                </label>
                <div className="flex items-center gap-2">
                  {ACCENT_OPTIONS.map((grad) => (
                    <button
                      key={grad}
                      type="button"
                      onClick={() => setNewAccent(grad)}
                      className={`w-7 h-7 rounded-lg bg-gradient-to-br ${grad} cursor-pointer ${
                        newAccent === grad
                          ? 'ring-2 ring-[#A3E6C1] ring-offset-2 ring-offset-[#121E19]'
                          : 'opacity-70 hover:opacity-100'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-3.5 py-2 rounded-xl bg-[#182822] text-xs text-[#94A89F] hover:text-[#F1F5F2] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#16A36A] hover:bg-[#19B577] text-[#0B1210] text-xs font-semibold cursor-pointer"
                >
                  Create Community
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
