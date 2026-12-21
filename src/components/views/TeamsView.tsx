import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Flame,
  Pin,
  Plus,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { GlobalTeam, PortalMode, UserProfile } from '../../types/sentinel';

interface TeamsViewProps {
  teams: GlobalTeam[];
  userProfile: UserProfile;
  portalMode: PortalMode;
  onUpdateTeams: (next: GlobalTeam[]) => void;
}

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

export const TeamsView: React.FC<TeamsViewProps> = ({
  teams,
  userProfile,
  portalMode,
  onUpdateTeams,
}) => {
  const [selectedTeamId, setSelectedTeamId] = useState<string>(
    teams[0]?.id ?? '',
  );
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [applyName, setApplyName] = useState('');
  const [applyPurpose, setApplyPurpose] = useState('');
  const [oppDraft, setOppDraft] = useState('');

  const isAdmin = portalMode === 'admin';
  const now = Date.now();

  const visibleTeams = teams.filter(
    (t) =>
      t.status === 'verified' ||
      isAdmin ||
      t.leadHandle === userProfile.handle,
  );

  const selectedTeam =
    visibleTeams.find((t) => t.id === selectedTeamId) ?? visibleTeams[0];

  const handleToggleTeam = (teamId: string) => {
    onUpdateTeams(
      teams.map((t) => {
        if (t.id !== teamId) return t;
        const isMember = t.memberHandles.includes(userProfile.handle);
        return {
          ...t,
          memberHandles: isMember
            ? t.memberHandles.filter((h) => h !== userProfile.handle)
            : [...t.memberHandles, userProfile.handle],
        };
      }),
    );
  };

  const handleApplyNewTeam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyName.trim() || !applyPurpose.trim()) return;
    const created: GlobalTeam = {
      id: `team-${Date.now()}`,
      name: applyName.trim(),
      purpose: applyPurpose.trim(),
      status: 'unverified',
      isActiveNow: false,
      leadHandle: userProfile.handle,
      memberHandles: [userProfile.handle],
      opportunities: [],
    };
    onUpdateTeams([created, ...teams]);
    setSelectedTeamId(created.id);
    setApplyName('');
    setApplyPurpose('');
    setShowApplyModal(false);
  };

  const handlePostOpportunity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTeam || !oppDraft.trim()) return;
    const post = {
      id: `opp-${Date.now()}`,
      authorName: isAdmin ? 'Platform Admin' : userProfile.displayName,
      authorHandle: isAdmin ? '@admin.snt' : userProfile.handle,
      content: oppDraft.trim(),
      createdAtMs: Date.now(),
      isAdminPinned: isAdmin,
    };
    onUpdateTeams(
      teams.map((t) =>
        t.id === selectedTeam.id
          ? { ...t, opportunities: [post, ...t.opportunities] }
          : t,
      ),
    );
    setOppDraft('');
  };

  const activeOpportunities = (selectedTeam?.opportunities ?? [])
    .filter((p) => p.isAdminPinned || now - p.createdAtMs < ONE_DAY_MS)
    .sort(
      (a, b) => Number(Boolean(b.isAdminPinned)) - Number(Boolean(a.isAdminPinned)),
    );

  const isSelectedMember =
    selectedTeam?.memberHandles.includes(userProfile.handle) ?? false;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-start gap-4">
          <img
            src="./images/hero-teams.svg"
            alt="Global Teams"
            className="hidden sm:block w-28 h-14 rounded-xl object-cover border border-[#1E332B] shrink-0 animate-float-slow"
          />
          <div>
            <h2 className="text-base font-bold text-[#F1F5F2]">
              Global Teams — Learn, Build &amp; Earn Together
            </h2>
            <p className="text-xs sm:text-sm text-[#94A89F] mt-1 max-w-2xl leading-relaxed">
              Join multiple teams, work on live Networkathon sprints in{' '}
              <strong className="text-[#A3E6C1]">Growth &amp; Outreach</strong>{' '}
              and <strong className="text-[#A3E6C1]">Media Team</strong>, or
              apply to create a new team.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowApplyModal(true)}
          className="px-4 py-2.5 rounded-xl bg-[#16A36A] hover:bg-[#19B577] text-[#0B1210] text-xs font-semibold flex items-center gap-1.5 shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Apply for New Team</span>
        </button>
      </div>

      {/* Global Teams Grid (NO member counts) */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {visibleTeams.map((team) => {
          const isJoined = team.memberHandles.includes(userProfile.handle);
          const isSelected = selectedTeam?.id === team.id;
          return (
            <div
              key={team.id}
              onClick={() => setSelectedTeamId(team.id)}
              className={`rounded-2xl bg-[#121E19] border overflow-hidden flex flex-col justify-between hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 cursor-pointer ${
                isSelected
                  ? 'border-[#16A36A] ring-1 ring-[#16A36A]/40'
                  : 'border-[#1E332B] hover:border-[#2C4A3E]'
              }`}
            >
              {/* Team Cover Strip */}
              <div
                className={`h-2 w-full ${
                  team.isActiveNow
                    ? 'bg-gradient-to-r from-[#16A36A] to-[#A3E6C1]'
                    : 'bg-[#1E332B]'
                }`}
              />

              <div className="p-5 space-y-3 flex-1">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#0B1210] border border-[#1E332B] flex items-center justify-center text-xs font-bold text-[#A3E6C1]">
                      {team.name.slice(0, 2).toUpperCase()}
                    </div>
                    <span className="text-sm font-semibold text-[#F1F5F2]">
                      {team.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {team.status === 'unverified' && (
                      <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-[10px] font-semibold text-amber-300">
                        Pending Verification
                      </span>
                    )}
                    {isJoined ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#16A36A]/20 border border-[#16A36A]/40 text-[10px] font-semibold text-[#A3E6C1]">
                        <CheckCircle2 className="w-3 h-3" />
                        Joined
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full bg-[#0B1210] border border-[#1E332B] text-[10px] font-mono text-[#94A89F]">
                        Open
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-xs text-[#94A89F] leading-relaxed">
                  {team.purpose}
                </p>

                {team.isActiveNow ? (
                  <div className="p-3 rounded-xl bg-[#16A36A]/10 border border-[#16A36A]/30 space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#A3E6C1]">
                      <span className="w-2 h-2 rounded-full bg-[#16A36A] animate-pulse" />
                      <Flame className="w-3.5 h-3.5 text-[#16A36A]" />
                      <span>Active Project Running Now</span>
                    </div>
                    <p className="text-[11px] text-[#DCE7E1] leading-relaxed">
                      {team.activeProjectNote}
                    </p>
                  </div>
                ) : (
                  <div className="p-3 rounded-xl bg-[#0B1210] border border-dashed border-[#1E332B] space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#A3E6C1]">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      <span>Projects &amp; Milestones: Coming Soon</span>
                    </div>
                    <p className="text-[11px] text-[#6E857B] leading-relaxed">
                      Join this team to unlock upcoming learn-and-earn projects.
                    </p>
                  </div>
                )}
              </div>

              <div className="px-5 pb-4 pt-3 border-t border-[#1E332B] flex items-center justify-between">
                {/* Team Lead Avatar */}
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#182822] border border-[#1E332B] flex items-center justify-center text-[10px] font-bold text-[#A3E6C1]">
                    {team.leadHandle.replace('@', '').slice(0, 1).toUpperCase()}
                  </div>
                  <span className="text-[11px] font-mono text-[#6E857B]">
                    {team.status === 'verified' ? 'Verified' : 'Unverified'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggleTeam(team.id);
                  }}
                  disabled={team.status === 'unverified'}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer disabled:opacity-50 ${
                    isJoined
                      ? 'bg-[#0B1210] hover:bg-[#182822] text-[#F1F5F2] border border-[#1E332B]'
                      : 'bg-[#16A36A] hover:bg-[#19B577] text-[#0B1210]'
                  }`}
                >
                  {isJoined ? 'Leave Team' : 'Join Team'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Team Opportunity Board */}
      {selectedTeam && (
        <div className="rounded-2xl bg-[#121E19] border border-[#1E332B] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-[#F1F5F2]">
                {selectedTeam.name} — Team Opportunities Board
              </h3>
              <p className="text-xs text-[#94A89F]">
                Team members can post opportunities (auto-deleted after 24
                hours). Admin posts stay highlighted &amp; pinned.
              </p>
            </div>
            <span className="text-[11px] font-mono text-[#6E857B]">
              24h auto-cleanup
            </span>
          </div>

          {(isSelectedMember || isAdmin) && (
            <form onSubmit={handlePostOpportunity} className="flex gap-2">
              <input
                type="text"
                value={oppDraft}
                onChange={(e) => setOppDraft(e.target.value)}
                placeholder={
                  isAdmin
                    ? `Post a highlighted & pinned Admin announcement to ${selectedTeam.name}...`
                    : `Share an opportunity in ${selectedTeam.name} (auto-deletes in 24h)...`
                }
                className="flex-1 px-3.5 py-2 rounded-xl bg-[#0B1210] border border-[#1E332B] text-xs text-[#F1F5F2] focus:outline-none focus:border-[#16A36A]"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#16A36A] hover:bg-[#19B577] text-[#0B1210] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isAdmin ? 'Pin Post' : 'Post'}</span>
              </button>
            </form>
          )}

          <div className="space-y-2.5">
            {activeOpportunities.length === 0 ? (
              <div className="p-4 rounded-xl bg-[#0B1210] border border-[#1E332B] text-xs text-[#6E857B] text-center">
                No active opportunities posted in {selectedTeam.name} right now.
              </div>
            ) : (
              activeOpportunities.map((opp) => (
                <div
                  key={opp.id}
                  className={`p-3.5 rounded-xl border text-xs space-y-1.5 ${
                    opp.isAdminPinned
                      ? 'bg-[#16A36A]/10 border-[#16A36A]/40'
                      : 'bg-[#0B1210] border-[#1E332B]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[#F1F5F2]">
                        {opp.authorName}
                      </span>
                      <span className="font-mono text-[11px] text-[#6E857B]">
                        {opp.authorHandle}
                      </span>
                    </div>
                    {opp.isAdminPinned ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#16A36A]/20 text-[#A3E6C1] text-[10px] font-mono font-semibold">
                        <Pin className="w-3 h-3" />
                        Admin Pinned
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono text-[#6E857B]">
                        Expires in 24h
                      </span>
                    )}
                  </div>
                  <p className="text-[#DCE7E1] leading-relaxed">
                    {opp.content}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Apply for New Team Modal */}
      {showApplyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-[#121E19] border border-[#1E332B] p-6 space-y-4 shadow-2xl animate-pop-in">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#16A36A]" />
                <h2 className="text-base font-semibold text-[#F1F5F2]">
                  Apply to Create a Global Team
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowApplyModal(false)}
                className="p-1 rounded text-[#94A89F] hover:text-[#F1F5F2] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[#94A89F]">
              New team applications start as <strong>Unverified</strong> until
              approved by the Platform Admin.
            </p>

            <form onSubmit={handleApplyNewTeam} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#94A89F] mb-1">
                  Team Name
                </label>
                <input
                  type="text"
                  required
                  value={applyName}
                  onChange={(e) => setApplyName(e.target.value)}
                  placeholder="e.g. Podcast & Audio Team"
                  className="w-full px-3 py-2 rounded-xl bg-[#0B1210] border border-[#1E332B] text-xs text-[#F1F5F2] focus:outline-none focus:border-[#16A36A]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#94A89F] mb-1">
                  Team Purpose
                </label>
                <textarea
                  rows={3}
                  required
                  value={applyPurpose}
                  onChange={(e) => setApplyPurpose(e.target.value)}
                  placeholder="Describe what this team will do and how members will learn & earn..."
                  className="w-full px-3 py-2 rounded-xl bg-[#0B1210] border border-[#1E332B] text-xs text-[#F1F5F2] focus:outline-none focus:border-[#16A36A]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowApplyModal(false)}
                  className="px-3.5 py-2 rounded-xl bg-[#182822] text-xs text-[#94A89F] hover:text-[#F1F5F2] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#16A36A] hover:bg-[#19B577] text-[#0B1210] text-xs font-semibold cursor-pointer"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
