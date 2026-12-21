import React from 'react';
import {
  Activity,
  BookOpen,
  Briefcase,
  Coins,
  Cpu,
  Film,
  Gamepad2,
  Globe,
  Layers,
  Lock,
  Megaphone,
  Settings,
  Sparkles,
  Trophy,
  User,
  Users,
  X,
} from 'lucide-react';
import { NavTab, NodeStatus, PortalMode } from '../types/sentinel';
import { SentinelLogo } from './SentinelLogo';

interface SidebarProps {
  portalMode: PortalMode;
  onChangePortal: (mode: PortalMode) => void;
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  nodeStatus: NodeStatus;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  unreadAnnouncements: number;
}

interface NavItem {
  id: NavTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  dot?: boolean;
}

const USER_NAV: NavItem[] = [
  { id: 'communities', label: 'Community', icon: Users, dot: true },
  { id: 'teams', label: 'Teams', icon: Briefcase },
  { id: 'hackathons', label: 'Hackathons & Wars', icon: Trophy, badge: 'Live' },
  { id: 'join-hackathon', label: 'Join Hackathon', icon: Sparkles, badge: 'Open' },
  { id: 'opportunities', label: 'Earn & Opportunities', icon: Coins },
  { id: 'profile', label: 'Profile & Points', icon: User },
  { id: 'about', label: 'About', icon: BookOpen },
];

const STREAMING_NAV: NavItem[] = [
  { id: 'games', label: 'Games', icon: Gamepad2 },
  { id: 'movies', label: 'Movies', icon: Film },
];

const ADMIN_GOV_NAV: NavItem[] = [
  { id: 'overview', label: 'Platform Overview', icon: Activity },
  { id: 'admin-hackathons', label: 'Push Hackathons', icon: Megaphone, badge: 'Admin' },
  { id: 'governance', label: 'Governance & Roles', icon: Lock },
];

const ADMIN_NET_NAV: NavItem[] = [
  { id: 'mesh', label: 'Mesh Topology', icon: Globe },
  { id: 'node', label: 'Browser Node', icon: Cpu },
  { id: 'ledger', label: 'Epoch Ledger', icon: Layers },
  { id: 'settings', label: 'Backend & Sync', icon: Settings },
];

export const Sidebar: React.FC<SidebarProps> = ({
  portalMode,
  onChangePortal,
  activeTab,
  onSelectTab,
  nodeStatus,
  mobileOpen,
  onCloseMobile,
  unreadAnnouncements,
}) => {
  const renderNavGroup = (title: string, items: NavItem[]) => (
    <div className="mb-5">
      <div className="px-3 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-500/60">
        {title}
      </div>
      <nav className="space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectTab(item.id);
                onCloseMobile();
              }}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-emerald-600/15 text-emerald-700 border border-emerald-600/40 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white border border-transparent'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Icon
                  className={`w-4 h-4 ${
                    isActive ? 'text-emerald-600' : 'text-slate-500'
                  }`}
                />
                <span>{item.label}</span>
              </span>
              <span className="flex items-center gap-1.5">
                {item.dot && unreadAnnouncements > 0 && (
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                )}
                {item.badge && (
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                      isActive
                        ? 'bg-emerald-600/25 text-emerald-700'
                        : 'bg-white text-slate-600 border border-slate-200'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );

  const statusColor =
    nodeStatus === 'active'
      ? 'bg-emerald-600'
      : nodeStatus === 'syncing'
        ? 'bg-amber-400'
        : 'bg-slate-500';

  const statusText =
    nodeStatus === 'active'
      ? 'Connected'
      : nodeStatus === 'syncing'
        ? 'Syncing'
        : 'Paused';

  const content = (
    <div className="flex flex-col h-full bg-white border-r border-slate-200 w-64 select-none">
      {/* Brand Header */}
      <div className="h-16 px-4 flex items-center justify-between border-b border-slate-200 shrink-0">
        <div className="flex items-center gap-2.5">
          <SentinelLogo className="w-8 h-8 shrink-0" />
          <div>
            <div className="text-sm font-bold tracking-tight text-slate-900 leading-none">
              SENTINEL
            </div>
            <div className="text-[11px] font-mono text-emerald-700/70 mt-0.5">
              {portalMode === 'user' ? 'User Workspace' : 'Admin Console'}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          className="lg:hidden p-1.5 rounded-md text-slate-600 hover:text-slate-900 hover:bg-white"
          aria-label="Close navigation"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Portal Switcher */}
      <div className="px-3 pt-4 pb-2">
        <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-50 border border-slate-200">
          <button
            type="button"
            onClick={() => onChangePortal('user')}
            className={`py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              portalMode === 'user'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            User Portal
          </button>
          <button
            type="button"
            onClick={() => onChangePortal('admin')}
            className={`py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              portalMode === 'admin'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Admin Console
          </button>
        </div>
      </div>

      {/* Navigation Sections */}
      <div className="flex-1 overflow-y-auto px-3 py-3">
        {portalMode === 'user' ? (
          <>
            {renderNavGroup('Workspace', USER_NAV)}
            {renderNavGroup('Streaming Portals', STREAMING_NAV)}
          </>
        ) : (
          <>
            {renderNavGroup('Administration', ADMIN_GOV_NAV)}
            {renderNavGroup('Network & Backend', ADMIN_NET_NAV)}
          </>
        )}
      </div>

      {/* Footer Edge Pill */}
      <div className="p-3 border-t border-slate-200 shrink-0">
        <div className="rounded-xl bg-white border border-slate-200 p-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-600">
              Edge Network
            </span>
            <span className="flex items-center gap-1.5 text-[11px] font-mono text-slate-900">
              <span className={`w-2 h-2 rounded-full ${statusColor}`} />
              {statusText}
            </span>
          </div>
          <div className="mt-2 pt-2 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500 font-mono">
            <span>Mesh Protocol</span>
            <span className="text-emerald-700 font-medium">Operational</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block shrink-0 sticky top-0 h-screen">
        {content}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/65 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative z-10">{content}</div>
        </div>
      )}
    </>
  );
};
