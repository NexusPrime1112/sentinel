import React, { useMemo, useState } from 'react';
import {
  Bell,
  GitBranch,
  Menu,
  Pause,
  Play,
  RefreshCw,
  Search,
  Shield,
  Trophy,
} from 'lucide-react';
import {
  AdminAnnouncement,
  BackendConfig,
  GlobalHackathon,
  GlobalTeam,
  NavTab,
  NodeStatus,
  PortalMode,
  UserProfile,
} from '../types/sentinel';

interface TopBarProps {
  portalMode: PortalMode;
  onChangePortal: (mode: PortalMode) => void;
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  nodeStatus: NodeStatus;
  onToggleNode: () => void;
  userProfile: UserProfile;
  userPoints: number;
  backendConfig: BackendConfig;
  announcements: AdminAnnouncement[];
  teams: GlobalTeam[];
  hackathons: GlobalHackathon[];
  onOpenMobile: () => void;
}

const TAB_TITLES: Record<NavTab, { title: string; subtitle: string }> = {
  communities: {
    title: 'Community Hub',
    subtitle: 'Join your community, post in channels & connect with builders',
  },
  teams: {
    title: 'Global Teams & Projects',
    subtitle: 'Active Networkathon sprints & upcoming learn-and-earn projects',
  },
  opportunities: {
    title: 'Earn & Opportunities',
    subtitle: 'Networkathon 2026 rewards, Jan 5th launches & events calendar',
  },
  hackathons: {
    title: 'Hackathons & Community Wars',
    subtitle: 'Claim daily points, compete in rank-matched Wars & win rewards',
  },
  'join-hackathon': {
    title: 'Join & Register — Hackathons',
    subtitle: 'Apply with 0 funds — bring your idea & team, we provide funding & promotion',
  },
  about: {
    title: 'About Sentinel',
    subtitle: 'How the decentralized network, roles, teams & rewards work',
  },
  profile: {
    title: 'Profile & Points',
    subtitle: 'Your identity, achievement badges, contribution stats & rewards',
  },
  movies: {
    title: 'Movie Stream',
    subtitle: 'Coming soon to Sentinel',
  },
  games: {
    title: 'Game Stream',
    subtitle: 'Play browser & WebGPU titles directly',
  },
  overview: {
    title: 'Platform Overview',
    subtitle: 'Global edge telemetry, relay throughput & network health',
  },
  'admin-hackathons': {
    title: 'Admin Hackathon & War Publisher',
    subtitle: 'Push Global Hackathons & launch Community Wars',
  },
  governance: {
    title: 'Governance & Role Hierarchy',
    subtitle: 'Announcements, team verification & 4-tier permission hierarchy',
  },
  mesh: {
    title: 'Global Mesh Topology',
    subtitle: 'Active decentralized edge relays and cross-region routing',
  },
  node: {
    title: 'Browser Node & Identity',
    subtitle: 'Local WebRTC worker allocation & live verification logs',
  },
  ledger: {
    title: 'Epoch Ledger',
    subtitle: 'Verifiable bandwidth proofs and settled SNT epoch distributions',
  },
  settings: {
    title: 'Backend & Sync',
    subtitle: 'Configure GitHub cluster slot IDs and edge endpoints',
  },
};

export const TopBar: React.FC<TopBarProps> = ({
  portalMode,
  onChangePortal,
  activeTab,
  onSelectTab,
  nodeStatus,
  onToggleNode,
  userProfile,
  userPoints,
  backendConfig,
  announcements,
  teams,
  hackathons,
  onOpenMobile,
}) => {
  const meta = TAB_TITLES[activeTab];
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: Array<{ label: string; kind: string; tab: NavTab }> = [];

    teams
      .filter((t) => t.name.toLowerCase().includes(q))
      .forEach((t) =>
        results.push({ label: t.name, kind: 'Team', tab: 'teams' }),
      );

    hackathons
      .filter((h) => h.title.toLowerCase().includes(q))
      .forEach((h) =>
        results.push({ label: h.title, kind: 'Hackathon', tab: 'hackathons' }),
      );

    if ('community hub'.includes(q) || 'sentinel commons'.includes(q)) {
      results.push({
        label: 'Sentinel Commons',
        kind: 'Community',
        tab: 'communities',
      });
    }
    if ('earn'.includes(q) || 'crypto'.includes(q) || 'jan 5'.includes(q)) {
      results.push({
        label: 'Earn & Opportunities',
        kind: 'Opportunities',
        tab: 'opportunities',
      });
    }

    return results.slice(0, 6);
  }, [searchQuery, teams, hackathons]);

  return (
    <header className="h-16 px-4 lg:px-6 border-b border-[#1E332B] bg-[#0E1713]/95 backdrop-blur-md flex items-center justify-between gap-3 sticky top-0 z-30">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobile}
          className="lg:hidden p-2 rounded-lg text-[#94A89F] hover:text-[#F1F5F2] hover:bg-[#121E19]"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="text-sm sm:text-base font-semibold text-[#F1F5F2] truncate">
              {meta.title}
            </h1>
            <span
              className={`hidden sm:inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide ${
                portalMode === 'admin'
                  ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                  : 'bg-[#16A36A]/15 text-[#A3E6C1] border border-[#16A36A]/30'
              }`}
            >
              {portalMode === 'admin' ? 'Admin' : 'User'}
            </span>
          </div>
          <p className="text-xs text-[#94A89F] truncate hidden md:block">
            {meta.subtitle}
          </p>
        </div>
      </div>

      {/* Global Search + Notifications + Profile */}
      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {/* Global Search */}
        <div className="relative hidden md:block">
          <Search className="w-3.5 h-3.5 text-[#6E857B] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onFocus={() => setShowSearch(true)}
            onBlur={() => setTimeout(() => setShowSearch(false), 180)}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowSearch(true);
            }}
            placeholder="Search teams, hackathons..."
            className="pl-8 pr-3 py-1.5 w-48 lg:w-56 rounded-lg bg-[#0B1210] border border-[#1E332B] text-xs text-[#F1F5F2] placeholder:text-[#6E857B] focus:outline-none focus:border-[#16A36A]"
          />
          {showSearch && searchResults.length > 0 && (
            <div className="absolute right-0 mt-1.5 w-72 rounded-xl bg-[#121E19] border border-[#1E332B] shadow-2xl p-1.5 z-50">
              {searchResults.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onMouseDown={() => {
                    onSelectTab(item.tab);
                    setSearchQuery('');
                    setShowSearch(false);
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs text-left hover:bg-[#16A36A]/15 text-[#F1F5F2] cursor-pointer"
                >
                  <span className="truncate font-medium">{item.label}</span>
                  <span className="text-[10px] font-mono text-[#A3E6C1] ml-2 shrink-0">
                    {item.kind}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notification Center */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowNotifications((v) => !v)}
            className="relative p-2 rounded-lg bg-[#121E19] hover:bg-[#182822] border border-[#1E332B] text-[#94A89F] hover:text-[#F1F5F2] cursor-pointer"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            {announcements.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#16A36A]" />
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 rounded-xl bg-[#121E19] border border-[#1E332B] shadow-2xl p-3 space-y-2.5 z-50">
              <div className="flex items-center justify-between text-xs font-semibold text-[#F1F5F2] border-b border-[#1E332B] pb-2">
                <span>Notifications</span>
                <span className="text-[10px] font-mono text-[#A3E6C1]">
                  Live Updates
                </span>
              </div>
              {announcements.slice(0, 3).map((a) => (
                <div
                  key={a.id}
                  className="p-2.5 rounded-lg bg-[#0B1210] border border-[#1E332B] space-y-1"
                >
                  <div className="text-xs font-semibold text-[#A3E6C1]">
                    {a.title}
                  </div>
                  <p className="text-[11px] text-[#94A89F] leading-relaxed">
                    {a.message}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {portalMode === 'admin' ? (
          <>
            <div className="hidden xl:flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#121E19] border border-[#1E332B] text-xs font-mono text-[#94A89F]">
              <GitBranch className="w-3.5 h-3.5 text-[#16A36A]" />
              <span>{backendConfig.clusterSlotId}</span>
            </div>

            <button
              type="button"
              onClick={onToggleNode}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                nodeStatus === 'active'
                  ? 'bg-[#121E19] hover:bg-[#182822] text-[#F1F5F2] border border-[#1E332B]'
                  : nodeStatus === 'syncing'
                    ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                    : 'bg-[#16A36A] hover:bg-[#19B577] text-[#0B1210]'
              }`}
            >
              {nodeStatus === 'active' ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Pause Relay</span>
                </>
              ) : nodeStatus === 'syncing' ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span className="hidden sm:inline">Syncing...</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span className="hidden sm:inline">Start Relay</span>
                </>
              )}
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => onSelectTab('hackathons')}
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#16A36A]/15 border border-[#16A36A]/35 text-xs font-mono font-semibold text-[#A3E6C1] hover:bg-[#16A36A]/25 cursor-pointer"
            >
              <Trophy className="w-3.5 h-3.5 text-[#16A36A]" />
              <span>{userPoints.toLocaleString()} pts</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('profile')}
              className="flex items-center gap-2 p-1 pr-2.5 rounded-full bg-[#121E19] hover:bg-[#182822] border border-[#1E332B] cursor-pointer"
              title="Open Profile & Points"
            >
              <div
                className={`w-7 h-7 rounded-full bg-gradient-to-br ${userProfile.avatarColor} flex items-center justify-center text-[11px] font-bold text-white`}
              >
                {userProfile.displayName.slice(0, 2).toUpperCase()}
              </div>
              <span className="hidden xl:inline text-xs font-medium text-[#F1F5F2]">
                {userProfile.displayName.split(' ')[0]}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onChangePortal('admin')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#16A36A] hover:bg-[#19B577] text-[#0B1210] text-xs font-semibold transition-colors cursor-pointer"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin</span>
            </button>
          </>
        )}
      </div>
    </header>
  );
};
