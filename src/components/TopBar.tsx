import React from 'react';
import {
  Cloud,
  GitBranch,
  Menu,
  Pause,
  Play,
  RefreshCw,
  Shield,
} from 'lucide-react';
import { BackendConfig, NavTab, NodeStatus, PortalMode } from '../types/sentinel';

interface TopBarProps {
  portalMode: PortalMode;
  onChangePortal: (mode: PortalMode) => void;
  activeTab: NavTab;
  nodeStatus: NodeStatus;
  onToggleNode: () => void;
  nodeFingerprint: string;
  userPoints: number;
  backendConfig: BackendConfig;
  onOpenMobile: () => void;
}

const TAB_TITLES: Record<NavTab, { title: string; subtitle: string }> = {
  communities: {
    title: 'Community Hub',
    subtitle: 'Join your community, post in channels & manage members',
  },
  teams: {
    title: 'Global Teams & Projects',
    subtitle: 'Active Networkathon sprints & upcoming learn-and-earn team projects',
  },
  opportunities: {
    title: 'Opportunities to Earn',
    subtitle: 'Networkathon 2026 rewards, daily point codes & active team bounties',
  },
  hackathons: {
    title: 'Hackathons, Community Wars & Networkathon',
    subtitle: 'Share daily codes (+5 / +100 pts), battle in 1v1 Wars & unlock Rewards',
  },
  about: {
    title: 'About Sentinel',
    subtitle: 'Complete guide to roles, hierarchy, teams, hackathons & rewards',
  },
  profile: {
    title: 'Profile & Decentralized ID',
    subtitle: 'Manage your public display profile and cryptographic key',
  },
  movies: {
    title: 'Movie Verse',
    subtitle: 'Free, no-login movie streaming portal',
  },
  games: {
    title: 'Game Streaming Portal',
    subtitle: 'Direct external gateway to cloud game streaming websites',
  },
  overview: {
    title: 'Platform Overview',
    subtitle: 'Global edge telemetry, relay throughput & network health',
  },
  'admin-hackathons': {
    title: 'Admin Hackathon & War Publisher',
    subtitle: 'Admin-only console to push Global Hackathons & launch Community Wars',
  },
  governance: {
    title: 'Governance & Role Hierarchy',
    subtitle: 'Platform-wide community oversight and 4-tier permission hierarchy',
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
    title: 'Backend & Cloudflare Sync',
    subtitle: 'Configure GitHub cluster slot IDs and Cloudflare edge endpoints',
  },
};

export const TopBar: React.FC<TopBarProps> = ({
  portalMode,
  onChangePortal,
  activeTab,
  nodeStatus,
  onToggleNode,
  nodeFingerprint,
  userPoints,
  backendConfig,
  onOpenMobile,
}) => {
  const meta = TAB_TITLES[activeTab];

  return (
    <header className="h-16 px-4 lg:px-6 border-b border-slate-200 bg-white/95 backdrop-blur-md flex items-center justify-between gap-4 sticky top-0 z-30">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobile}
          className="lg:hidden p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="text-sm sm:text-base font-semibold text-slate-900 truncate">
              {meta.title}
            </h1>
            <span
              className={`hidden sm:inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide ${
                portalMode === 'admin'
                  ? 'bg-amber-50 text-amber-700 border border-amber-200'
                  : 'bg-indigo-50 text-indigo-700 border border-indigo-200'
              }`}
            >
              {portalMode === 'admin' ? 'Admin' : 'User'}
            </span>
          </div>
          <p className="text-xs text-slate-500 truncate hidden sm:block">
            {meta.subtitle}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        {portalMode === 'admin' ? (
          <>
            <div className="hidden xl:flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-slate-100 border border-slate-200 text-xs font-mono text-slate-600">
              <GitBranch className="w-3.5 h-3.5 text-slate-500" />
              <span>{backendConfig.clusterSlotId}</span>
            </div>

            <button
              type="button"
              onClick={onToggleNode}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                nodeStatus === 'active'
                  ? 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300'
                  : nodeStatus === 'syncing'
                    ? 'bg-amber-50 text-amber-700 border border-amber-200'
                    : 'bg-slate-900 hover:bg-slate-800 text-white border border-slate-900'
              }`}
            >
              {nodeStatus === 'active' ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pause Relay</span>
                </>
              ) : nodeStatus === 'syncing' ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Syncing...</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Start Relay</span>
                </>
              )}
            </button>
          </>
        ) : (
          <>
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-indigo-50 border border-indigo-200 text-xs font-mono font-semibold text-indigo-800">
              <span>{userPoints.toLocaleString()} pts</span>
            </div>
            <div className="hidden md:flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-slate-100 border border-slate-200 text-xs font-mono text-slate-600">
              <Cloud className="w-3.5 h-3.5 text-indigo-600" />
              <span>{nodeFingerprint}</span>
            </div>
            <button
              type="button"
              onClick={() => onChangePortal('admin')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium transition-colors cursor-pointer"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin Console</span>
            </button>
          </>
        )}
      </div>
    </header>
  );
};
