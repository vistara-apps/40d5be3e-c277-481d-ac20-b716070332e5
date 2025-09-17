'use client';

import { formatCurrency } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface RewardCardProps {
  title: string;
  amount: number;
  isActive?: boolean;
  className?: string;
}

export function RewardCard({
  title,
  amount,
  isActive = false,
  className
}: RewardCardProps) {
  return (
    <div className={cn(
      'bg-card rounded-xl p-4 card-shadow relative overflow-hidden',
      isActive && 'bg-gradient-to-br from-yellow-400/10 to-orange-400/10 border border-yellow-400/20',
      className
    )}>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">{title}</span>
          {isActive && (
            <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
          )}
        </div>
        <div className="text-2xl font-bold text-foreground">
          {formatCurrency(amount)}
        </div>
      </div>
      {isActive && (
        <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-yellow-400/20 to-transparent rounded-full -translate-y-8 translate-x-8"></div>
      )}
    </div>
  );
}
