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
      'flex items-center justify-between bg-card rounded-xl p-1 card-shadow',
      className
    )}>
      {NAVIGATION_ITEMS.map((item) => (
        <button
          key={item.id}
          onClick={() => onTabChange(item.id)}
          className={cn(
            'flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-colors duration-200',
            activeTab === item.id
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
