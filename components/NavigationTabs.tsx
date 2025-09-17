'use client';

import { cn } from '@/lib/utils';
import { NAVIGATION_ITEMS } from '@/lib/constants';

interface NavigationTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  className?: string;
}

export function NavigationTabs({
  activeTab,
  onTabChange,
  className
}: NavigationTabsProps) {
  return (
    <div className={cn(
      'flex items-center justify-between bg-gray-800 rounded-xl p-1 card-shadow',
      className
    )}>
      {NAVIGATION_ITEMS.map((item) => (
        <button
          key={item.id}
          onClick={() => onTabChange(item.id)}
          className={cn(
            'flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-colors duration-200',
            activeTab === item.id
              ? 'bg-blue-600 text-white'
              : 'text-gray-400 hover:text-white'
          )}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
