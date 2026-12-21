import React from 'react';
import { Briefcase, Coins, Trophy, User, Users } from 'lucide-react';
import { NavTab } from '../types/sentinel';

interface MobileBottomNavProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
}

const MOBILE_ITEMS: Array<{
  id: NavTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'communities', label: 'Community', icon: Users },
  { id: 'teams', label: 'Teams', icon: Briefcase },
  { id: 'hackathons', label: 'Wars', icon: Trophy },
  { id: 'opportunities', label: 'Earn', icon: Coins },
  { id: 'profile', label: 'Profile', icon: User },
];

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  onSelectTab,
}) => (
  <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-2 py-1.5 flex items-center justify-around">
    {MOBILE_ITEMS.map((item) => {
      const Icon = item.icon;
      const active = activeTab === item.id;
      return (
        <button
          key={item.id}
          type="button"
          onClick={() => onSelectTab(item.id)}
          className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-lg text-[10px] font-medium cursor-pointer ${
            active ? 'text-emerald-700' : 'text-slate-500'
          }`}
        >
          <Icon className={`w-4 h-4 ${active ? 'text-emerald-600' : ''}`} />
          <span>{item.label}</span>
        </button>
      );
    })}
  </nav>
);
