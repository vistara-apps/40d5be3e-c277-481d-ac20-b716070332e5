'use client';

import { cn } from '@/lib/utils';

interface AppShellProps {
  children: React.ReactNode;
  variant?: 'default' | 'drawer';
  className?: string;
}

export function AppShell({ 
  children, 
  variant = 'default',
  className 
}: AppShellProps) {
  return (
    <div className={cn(
      'min-h-screen gradient-bg',
      className
    )}>
      <div className="max-w-sm mx-auto px-4 py-6">
        <div className={cn(
          'space-y-6',
          variant === 'drawer' && 'bg-gray-800 rounded-t-3xl p-6 mt-20'
        )}>
          {children}
        </div>
      </div>
    </div>
  );
}
