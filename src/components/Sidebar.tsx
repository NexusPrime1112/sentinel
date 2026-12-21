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
  ShieldCheck,
  Trophy,
  User,
  Users,
  X,
} from 'lucide-react';
import { NavTab, NodeStatus, PortalMode } from '../types/sentinel';

interface SidebarProps {
  portalMode: PortalMode;
  onChangePortal: (mode: PortalMode) => void;
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  nodeStatus: NodeStatus;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

interface NavItem {
  id: NavTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const USER_NAV: NavItem[] = [
  { id: 'communities', label: 'Community', icon: Users },
  { id: 'teams', label: 'Teams', icon: Briefcase },
  { id: 'hackathons', label: 'Hackathons & Wars', icon: Trophy, badge: 'Live' },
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
}) => {
  const renderNavGroup = (title: string, items: NavItem[]) => (
    <div className="mb-5">
      <div className="px-3 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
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
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'bg-indigo-50 text-indigo-700 border border-indigo-200/80'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-transparent'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Icon
                  className={`w-4 h-4 ${
                    isActive ? 'text-indigo-600' : 'text-slate-400'
                  }`}
                />
                {item.label}
              </span>
              {item.badge && (
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                    isActive
                      ? 'bg-indigo-100 text-indigo-700'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );

  const statusColor =
    nodeStatus === 'active'
      ? 'bg-emerald-500'
      : nodeStatus === 'syncing'
        ? 'bg-amber-500'
        : 'bg-slate-400';

  const statusText =
    nodeStatus === 'active'
      ? 'Connected'
      : nodeStatus === 'syncing'
        ? 'Syncing'
        : 'Paused';

  const content = (
    <div className="flex flex-col h-full bg-white border-r border-slate-200 w-64 select-none">
      <div className="h-16 px-4 flex items-center justify-between border-b border-slate-200 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center shadow-xs">
            <ShieldCheck className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="text-sm font-bold tracking-tight text-slate-900 leading-none">
              SENTINEL
            </div>
            <div className="text-[11px] font-mono text-slate-500 mt-0.5">
              {portalMode === 'user' ? 'User Workspace' : 'Admin Console'}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          className="lg:hidden p-1.5 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100"
          aria-label="Close navigation"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="px-3 pt-4 pb-2">
        <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-slate-100 border border-slate-200/80">
          <button
            type="button"
            onClick={() => onChangePortal('user')}
            className={`py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
              portalMode === 'user'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            User Portal
          </button>
          <button
            type="button"
            onClick={() => onChangePortal('admin')}
            className={`py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
              portalMode === 'admin'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Admin Console
          </button>
        </div>
      </div>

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

      <div className="p-3 border-t border-slate-200 shrink-0">
        <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-600">
              Edge Network
            </span>
            <span className="flex items-center gap-1.5 text-[11px] font-mono text-slate-700">
              <span className={`w-2 h-2 rounded-full ${statusColor}`} />
              {statusText}
            </span>
          </div>
          <div className="mt-2 pt-2 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500 font-mono">
            <span>Cloudflare</span>
            <span className="text-emerald-600 font-medium">Operational</span>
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
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative z-10">{content}</div>
        </div>
      )}
    </>
  );
};
