import React, { useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  LogOut,
  Plus,
  Search,
  Shield,
  Sparkles,
  Trophy,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import {
  GlobalHackathon,
  HackathonTeam,
  HackathonTeamRole,
  NavTab,
  UserProfile,
} from '../../types/sentinel';

interface HackathonTeamsViewProps {
  teams: HackathonTeam[];
  hackathons: GlobalHackathon[];
  userProfile: UserProfile;
  onUpdateTeams: (next: HackathonTeam[]) => void;
  onNavigateTab: (tab: NavTab) => void;
}

const ROLE_OPTIONS: HackathonTeamRole[] = [
  'Team Leader',
  'Smart Contract / Backend',
  'Frontend / UI',
  'Media & Promotion',
  'Community Promoter',
  'Designer',
  'Member',
];

const HACKATHON_CHOICES = [
  {
    id: 'crypto-build',
    title: 'Crypto Build in Public Hackathon',
    dates: 'Starts Jan 5, 2027 • Meeting Jan 6, 2027',
    description:
      'Launch your own crypto idea with 0 funds needed — Sentinel provides project funding, promotion, and technical mentorship. Bring your idea, join as a member or lead a team!',
    prizePool: '0 Funds Needed • Full Funding & Launch Support',
  },
  {
    id: 'networkathon-2026',
    title: 'Networkathon 2026 — Global Edge Sprint',
    dates: 'Dec 20, 2026 – Jan 20, 2027',
    description:
      'Started by Baylight Community. Grow your community, claim daily points (+50 pts/code), build in teams, and unlock the Rewards Gateway.',
    prizePool: 'Claude Pro, Cash Prizes, BigBasket & Starbucks Vouchers',
  },
  {
    id: 'webrtc-media',
    title: 'Sentinel WebRTC Media Challenge',
    dates: 'Jan 10 – Jan 24, 2027',
    description:
      'Build low-latency browser watch-party and cloud-gaming extensions for Sentinel communities.',
    prizePool: '$5,000 Pool + Goodies + Pro Subscriptions',
  },
];

export const HackathonTeamsView: React.FC<HackathonTeamsViewProps> = ({
  teams,
  hackathons,
  userProfile,
  onUpdateTeams,
  onNavigateTab,
}) => {
  const [subTab, setSubTab] = useState<'my' | 'find' | 'create' | 'hackathons'>('my');
  const [search, setSearch] = useState('');
  const [filterHackathon, setFilterHackathon] = useState('all');
  const [joinCodeInput, setJoinCodeInput] = useState('');
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Create team form state
  const [newTeamName, setNewTeamName] = useState('');
  const [newTeamHackathonId, setNewTeamHackathonId] = useState('crypto-build');
  const [newTeamDesc, setNewTeamDesc] = useState('');
  const [selectedHackathonId, setSelectedHackathonId] = useState<string | null>(null);
  const [joinedHackathonIds, setJoinedHackathonIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('sentinel_joined_hackathons_v1');
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const handleJoinHackathon = (hackathonId: string) => {
    if (!joinedHackathonIds.includes(hackathonId)) {
      const next = [...joinedHackathonIds, hackathonId];
      setJoinedHackathonIds(next);
      try {
        localStorage.setItem('sentinel_joined_hackathons_v1', JSON.stringify(next));
      } catch {}
    }
    setFeedback({
      ok: true,
      text: 'Joined hackathon! You can now Create a Team or Find & Apply to Teams below.',
    });
  };

  const allHackathons = useMemo(() => {
    const map = new Map<string, { id: string; title: string; dates: string; description?: string; prizePool?: string; status?: string }>();
    HACKATHON_CHOICES.forEach((h) => map.set(h.id, h));
    hackathons.forEach((h) => {
      if (!map.has(h.id)) {
        map.set(h.id, { id: h.id, title: h.title, dates: h.dates, description: h.subtitle, prizePool: h.prizeSummary, status: h.status });
      }
    });
    return Array.from(map.values());
  }, [hackathons]);

  const myTeams = useMemo(
    () =>
      teams.filter((t) =>
        t.members.some((m) => m.handle === userProfile.handle) ||
        t.leaderHandle === userProfile.handle,
      ),
    [teams, userProfile.handle],
  );

  const hasTeamForHackathon = (hackathonId: string, handle = userProfile.handle) =>
    teams.find(
      (t) =>
        t.hackathonId === hackathonId &&
        (t.leaderHandle === handle || t.members.some((m) => m.handle === handle)),
    );

  const copyCode = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedId(code);
    setTimeout(() => setCopiedId(null), 1600);
  };

  const handleCreateTeam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTeamName.trim()) return;
    const conflict = hasTeamForHackathon(newTeamHackathonId);
    if (conflict) {
      setFeedback({
        ok: false,
        text: `Same-Hackathon Rule: You are already in "${conflict.name}" for this hackathon. Leave it first or choose a different hackathon.`,
      });
      return;
    }
    const chosen = allHackathons.find((h) => h.id === newTeamHackathonId) || allHackathons[0];
    const code = `TEAM-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const created: HackathonTeam = {
      id: `HT-${Date.now().toString(36).toUpperCase()}`,
      code,
      name: newTeamName.trim(),
      hackathonId: chosen.id,
      hackathonTitle: chosen.title,
      leaderHandle: userProfile.handle,
      leaderName: userProfile.displayName,
      description: newTeamDesc.trim() || 'Building together for Sentinel Hackathons.',
      members: [
        {
          handle: userProfile.handle,
          name: userProfile.displayName,
          role: 'Team Leader',
          joinedAt: new Date().toLocaleDateString(),
        },
      ],
      joinRequests: [],
      createdAt: new Date().toLocaleDateString(),
    };
    onUpdateTeams([created, ...teams]);
    setNewTeamName('');
    setNewTeamDesc('');
    setFeedback({
      ok: true,
      text: `Created team "${created.name}"! Share code ${code} so members can join anytime.`,
    });
    setSubTab('my');
  };

  const handleJoinByCode = (e: React.FormEvent) => {
    e.preventDefault();
    const code = joinCodeInput.trim().toUpperCase();
    if (!code) return;
    const target = teams.find((t) => t.code.toUpperCase() === code);
    if (!target) {
      setFeedback({ ok: false, text: `No team found with code "${code}".` });
      return;
    }
    const conflict = hasTeamForHackathon(target.hackathonId);
    if (conflict) {
      setFeedback({
        ok: false,
        text: `You are already in "${conflict.name}" for ${target.hackathonTitle}. You can join multiple teams only across different hackathons.`,
      });
      return;
    }
    const updated = teams.map((t) =>
      t.id !== target.id
        ? t
        : {
            ...t,
            members: [
              ...t.members,
              {
                handle: userProfile.handle,
                name: userProfile.displayName,
                role: 'Member' as HackathonTeamRole,
                joinedAt: new Date().toLocaleDateString(),
              },
            ],
            joinRequests: t.joinRequests.filter((r) => r.handle !== userProfile.handle),
          },
    );
    onUpdateTeams(updated);
    setJoinCodeInput('');
    setFeedback({ ok: true, text: `Joined "${target.name}" (${target.hackathonTitle})!` });
    setSubTab('my');
  };

  const handleApplyToJoin = (team: HackathonTeam) => {
    const conflict = hasTeamForHackathon(team.hackathonId);
    if (conflict) {
      setFeedback({
        ok: false,
        text: `You are already in "${conflict.name}" for ${team.hackathonTitle}. Leave it first or pick a different hackathon.`,
      });
      return;
    }
    if (team.joinRequests.some((r) => r.handle === userProfile.handle)) {
      setFeedback({ ok: false, text: `You already applied to "${team.name}".` });
      return;
    }
    const updated = teams.map((t) =>
      t.id !== team.id
        ? t
        : {
            ...t,
            joinRequests: [
              ...t.joinRequests,
              {
                id: `REQ-${Date.now().toString(36).toUpperCase()}`,
                handle: userProfile.handle,
                name: userProfile.displayName,
                note: 'Applying to join team',
                requestedAt: new Date().toLocaleDateString(),
              },
            ],
          },
    );
    onUpdateTeams(updated);
    setFeedback({ ok: true, text: `Application sent to ${team.leaderName} for "${team.name}"!` });
  };

  const handleLeaveTeam = (team: HackathonTeam) => {
    const remaining = team.members.filter((m) => m.handle !== userProfile.handle);
    if (remaining.length === 0) {
      onUpdateTeams(teams.filter((t) => t.id !== team.id));
    } else {
      const nextLeader =
        team.leaderHandle === userProfile.handle ? remaining[0] : null;
      onUpdateTeams(
        teams.map((t) =>
          t.id !== team.id
            ? t
            : {
                ...t,
                leaderHandle: nextLeader ? nextLeader.handle : t.leaderHandle,
                leaderName: nextLeader ? nextLeader.name : t.leaderName,
                members: nextLeader
                  ? remaining.map((m, i) => (i === 0 ? { ...m, role: 'Team Leader' } : m))
                  : remaining,
              },
        ),
      );
    }
    setFeedback({ ok: true, text: `Left team "${team.name}".` });
  };

  const handleUpdateRole = (teamId: string, memberHandle: string, role: HackathonTeamRole) => {
    onUpdateTeams(
      teams.map((t) =>
        t.id !== teamId
          ? t
          : {
              ...t,
              members: t.members.map((m) =>
                m.handle === memberHandle ? { ...m, role } : m,
              ),
            },
      ),
    );
    setFeedback({ ok: true, text: `Updated role for ${memberHandle} to ${role}.` });
  };

  const handleRemoveMember = (teamId: string, memberHandle: string) => {
    onUpdateTeams(
      teams.map((t) =>
        t.id !== teamId
          ? t
          : { ...t, members: t.members.filter((m) => m.handle !== memberHandle) },
      ),
    );
  };

  const handleApproveRequest = (teamId: string, reqId: string) => {
    const target = teams.find((t) => t.id === teamId);
    const req = target?.joinRequests.find((r) => r.id === reqId);
    if (!target || !req) return;
    if (hasTeamForHackathon(target.hackathonId, req.handle)) {
      setFeedback({
        ok: false,
        text: `${req.name} is already in another team for ${target.hackathonTitle}.`,
      });
      return;
    }
    onUpdateTeams(
      teams.map((t) =>
        t.id !== teamId
          ? t
          : {
              ...t,
              members: [
                ...t.members,
                {
                  handle: req.handle,
                  name: req.name,
                  role: 'Member',
                  joinedAt: new Date().toLocaleDateString(),
                },
              ],
              joinRequests: t.joinRequests.filter((r) => r.id !== reqId),
            },
      ),
    );
    setFeedback({ ok: true, text: `Approved ${req.name} into "${target.name}"!` });
  };

  const handleRejectRequest = (teamId: string, reqId: string) => {
    onUpdateTeams(
      teams.map((t) =>
        t.id !== teamId
          ? t
          : { ...t, joinRequests: t.joinRequests.filter((r) => r.id !== reqId) },
      ),
    );
  };

  const filteredTeams = teams.filter((t) => {
    if (filterHackathon !== 'all' && t.hackathonId !== filterHackathon) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      t.name.toLowerCase().includes(q) ||
      t.code.toLowerCase().includes(q) ||
      t.hackathonTitle.toLowerCase().includes(q) ||
      t.leaderName.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      {/* Big Centered Header */}
      <div className="rounded-2xl bg-gradient-to-br from-emerald-50 via-white to-slate-50 border border-emerald-500/30 p-6 sm:p-8 text-center space-y-3 shadow-sm">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-600/15 border border-emerald-600/30 text-[11px] font-mono font-semibold text-emerald-700">
          <Trophy className="w-3.5 h-3.5" />
          <span>MULTI-HACKATHON TEAMS · LEADER ROLE CONTROLS</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Hackathon Teams
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto">
          Create or join teams, manage &amp; edit member roles, apply to join open squads, and discover hackathons.
          You can join multiple teams across <strong>different</strong> hackathons (1 team per hackathon).
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          {(
            [
              { id: 'my', label: `My Teams (${myTeams.length})` },
              { id: 'find', label: `Find & Join Teams (${teams.length})` },
              { id: 'create', label: '+ Create Team' },
              { id: 'hackathons', label: 'Find Hackathons' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                subTab === tab.id
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-700 hover:border-emerald-500/50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {feedback && (
        <div
          className={`p-3.5 rounded-xl border text-xs font-medium flex items-center justify-between gap-3 ${
            feedback.ok
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-amber-50 border-amber-200 text-amber-900'
          }`}
        >
          <span>{feedback.text}</span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="p-1 rounded hover:bg-black/5 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 1. My Teams & Leader Role Management */}
      {subTab === 'my' && (
        <div className="space-y-4">
          {myTeams.length === 0 ? (
            <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center space-y-3">
              <Users className="w-9 h-9 text-emerald-600 mx-auto" />
              <h3 className="text-base font-bold text-slate-900">No Hackathon Teams Yet</h3>
              <p className="text-xs text-slate-600 max-w-md mx-auto">
                Create a new team as Leader or find &amp; apply to join an existing team!
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setSubTab('create')}
                  className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold cursor-pointer"
                >
                  + Create Team
                </button>
                <button
                  type="button"
                  onClick={() => setSubTab('find')}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-800 text-xs font-semibold cursor-pointer"
                >
                  Find &amp; Join Teams
                </button>
              </div>
            </div>
          ) : (
            myTeams.map((team) => {
              const isLeader = team.leaderHandle === userProfile.handle;
              return (
                <div
                  key={team.id}
                  className="rounded-2xl bg-white border border-slate-200 p-5 space-y-4 shadow-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-bold text-slate-900">{team.name}</h3>
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-600/15 text-[11px] font-mono font-semibold text-emerald-700">
                          {team.hackathonTitle}
                        </span>
                        {isLeader && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-[10px] font-semibold text-amber-800">
                            <Shield className="w-3 h-3" /> Leader
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600">{team.description}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => copyCode(team.code)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-mono font-semibold text-slate-800 cursor-pointer"
                      >
                        {copiedId === team.code ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{team.code}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleLeaveTeam(team)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 text-xs font-semibold text-red-700 cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Leave Team</span>
                      </button>
                    </div>
                  </div>

                  {/* Leader: Pending Join Requests */}
                  {isLeader && team.joinRequests.length > 0 && (
                    <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2">
                      <div className="text-xs font-bold text-amber-900">
                        Join Requests ({team.joinRequests.length})
                      </div>
                      <div className="space-y-2">
                        {team.joinRequests.map((req) => (
                          <div
                            key={req.id}
                            className="flex flex-wrap items-center justify-between gap-2 bg-white p-2.5 rounded-xl border border-amber-100 text-xs"
                          >
                            <div>
                              <span className="font-semibold text-slate-900">{req.name}</span>{' '}
                              <span className="font-mono text-slate-500">{req.handle}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleApproveRequest(team.id, req.id)}
                                className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-semibold cursor-pointer"
                              >
                                Approve
                              </button>
                              <button
                                type="button"
                                onClick={() => handleRejectRequest(team.id, req.id)}
                                className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold cursor-pointer"
                              >
                                Reject
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Members & Role Management */}
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-slate-700">
                      Team Members ({team.members.length}) {isLeader ? '— Edit Roles' : ''}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      {team.members.map((m) => (
                        <div
                          key={m.handle}
                          className="flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                        >
                          <div className="min-w-0">
                            <div className="font-semibold text-slate-900 truncate">{m.name}</div>
                            <div className="font-mono text-[11px] text-slate-500 truncate">{m.handle}</div>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {isLeader ? (
                              <select
                                value={m.role}
                                onChange={(e) =>
                                  handleUpdateRole(
                                    team.id,
                                    m.handle,
                                    e.target.value as HackathonTeamRole,
                                  )
                                }
                                className="px-2 py-1 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-800"
                              >
                                {ROLE_OPTIONS.map((r) => (
                                  <option key={r} value={r}>
                                    {r}
                                  </option>
                                ))}
                              </select>
                            ) : (
                              <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-emerald-700">
                                {m.role}
                              </span>
                            )}
                            {isLeader && m.handle !== userProfile.handle && (
                              <button
                                type="button"
                                onClick={() => handleRemoveMember(team.id, m.handle)}
                                className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                                title="Remove member"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* 2. Find & Join Teams */}
      {subTab === 'find' && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search teams, hackathon, or leader..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs"
              />
            </div>
            <select
              value={filterHackathon}
              onChange={(e) => setFilterHackathon(e.target.value)}
              className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs"
            >
              <option value="all">All Hackathons</option>
              {allHackathons.map((h) => (
                <option key={h.id} value={h.id}>
                  {h.title}
                </option>
              ))}
            </select>
            <form onSubmit={handleJoinByCode} className="flex items-center gap-2">
              <input
                type="text"
                value={joinCodeInput}
                onChange={(e) => setJoinCodeInput(e.target.value.toUpperCase())}
                placeholder="Enter Team Code"
                className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono w-36"
              />
              <button
                type="submit"
                className="px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold cursor-pointer"
              >
                Join Code
              </button>
            </form>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredTeams.map((team) => {
              const isJoined =
                team.leaderHandle === userProfile.handle ||
                team.members.some((m) => m.handle === userProfile.handle);
              const applied = team.joinRequests.some(
                (r) => r.handle === userProfile.handle,
              );
              return (
                <div
                  key={team.id}
                  className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-600/15 text-[10px] font-mono font-semibold text-emerald-700">
                        {team.hackathonTitle}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">
                        {team.code}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900">{team.name}</h3>
                    <p className="text-xs text-slate-600">{team.description}</p>
                    <div className="text-[11px] text-slate-500">
                      Leader: <strong className="text-slate-800">{team.leaderName}</strong> •{' '}
                      {team.members.length} member(s)
                    </div>
                  </div>
                  <div className="pt-2">
                    {isJoined ? (
                      <button
                        type="button"
                        onClick={() => handleLeaveTeam(team)}
                        className="w-full py-2 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold cursor-pointer"
                      >
                        Leave Team
                      </button>
                    ) : applied ? (
                      <div className="w-full py-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold text-center">
                        Application Pending Leader Approval
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleApplyToJoin(team)}
                        className="w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <UserPlus className="w-3.5 h-3.5" />
                        <span>Apply to Join</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. Create Team */}
      {subTab === 'create' && (
        <form
          onSubmit={handleCreateTeam}
          className="max-w-xl mx-auto rounded-2xl bg-white border border-slate-200 p-6 space-y-4"
        >
          <div className="flex items-center gap-2 text-base font-bold text-slate-900">
            <Plus className="w-4 h-4 text-emerald-600" />
            <span>Create a New Hackathon Team</span>
          </div>
          <label className="block space-y-1">
            <span className="text-xs font-semibold text-slate-700">Select Hackathon *</span>
            <select
              value={newTeamHackathonId}
              onChange={(e) => setNewTeamHackathonId(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs"
            >
              {allHackathons.map((h) => (
                <option key={h.id} value={h.id}>
                  {h.title} ({h.dates})
                </option>
              ))}
            </select>
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-semibold text-slate-700">Team Name *</span>
            <input
              type="text"
              required
              value={newTeamName}
              onChange={(e) => setNewTeamName(e.target.value)}
              placeholder="e.g. Sentinel Edge Builders"
              className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-semibold text-slate-700">Roles Needed / Description</span>
            <textarea
              rows={3}
              value={newTeamDesc}
              onChange={(e) => setNewTeamDesc(e.target.value)}
              placeholder="Describe your idea and which member roles you are recruiting..."
              className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs resize-none"
            />
          </label>
          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
          >
            Create Team &amp; Generate Team Code
          </button>
        </form>
      )}

      {/* 4. Find Hackathons */}
      {subTab === 'hackathons' && (
        <div className="space-y-4">
          {selectedHackathonId ? (
            (() => {
              const h = allHackathons.find((x) => x.id === selectedHackathonId) || allHackathons[0];
              const isJoined =
                joinedHackathonIds.includes(h.id) || Boolean(hasTeamForHackathon(h.id));
              return (
                <div className="rounded-2xl bg-white border border-emerald-500/40 p-6 space-y-4 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedHackathonId(null)}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
                    >
                      ← Back to All Hackathons
                    </button>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-600/15 text-[11px] font-mono font-semibold text-emerald-700">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{h.dates}</span>
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h2 className="text-xl font-bold text-slate-900">{h.title}</h2>
                    {h.prizePool && (
                      <div className="text-xs font-semibold text-emerald-700">
                        Rewards / Support: {h.prizePool}
                      </div>
                    )}
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {h.description || 'Build and collaborate with Sentinel builders.'}
                    </p>
                  </div>

                  {!isJoined ? (
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleJoinHackathon(h.id)}
                        className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer shadow-sm"
                      >
                        Join Hackathon
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigateTab('join-hackathon')}
                        className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold cursor-pointer"
                      >
                        Open Full Registration Form
                      </button>
                    </div>
                  ) : (
                    <div className="pt-2 space-y-3 border-t border-slate-100">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-xs font-semibold text-emerald-800">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Joined — Now you can Create or Find a Team</span>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setNewTeamHackathonId(h.id);
                            setSubTab('create');
                          }}
                          className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                        >
                          + Create Team
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setFilterHackathon(h.id);
                            setSubTab('find');
                          }}
                          className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer"
                        >
                          Find Teams
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })()
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {allHackathons.map((h) => {
                const isJoined =
                  joinedHackathonIds.includes(h.id) || Boolean(hasTeamForHackathon(h.id));
                return (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => setSelectedHackathonId(h.id)}
                    className="text-left rounded-2xl bg-white border border-slate-200 hover:border-emerald-500 p-5 space-y-2.5 flex flex-col justify-between transition-all cursor-pointer shadow-xs"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-600/15 text-[10px] font-mono font-semibold text-emerald-700">
                          <Sparkles className="w-3 h-3" />
                          <span>{h.dates}</span>
                        </span>
                        {isJoined && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-[10px] font-semibold text-emerald-800">
                            Joined
                          </span>
                        )}
                      </div>
                      <h3 className="text-sm font-bold text-slate-900">{h.title}</h3>
                      <p className="text-xs text-slate-600 line-clamp-3">
                        {h.description || h.prizePool}
                      </p>
                    </div>
                    <div className="pt-2 text-xs font-semibold text-emerald-700">
                      Tap for description &amp; Join →
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
