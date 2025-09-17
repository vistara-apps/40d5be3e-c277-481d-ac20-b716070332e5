'use client';

import { formatCurrency } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface BalanceCardProps {
  title: string;
  amount: number;
  subtitle?: string;
  className?: string;
}

export function BalanceCard({
  title,
  amount,
  subtitle,
  className
}: BalanceCardProps) {
  return (
    <div className={cn(
      'bg-card rounded-xl p-4 card-shadow',
      className
    )}>
      <div className="space-y-2">
        <span className="text-sm text-muted-foreground">{title}</span>
        <div className="text-2xl font-bold text-foreground">
          {formatCurrency(amount)}
        </div>
        {subtitle && (
          <span className="text-xs text-muted-foreground">{subtitle}</span>
        )}
      </div>
    </div>
  );
}
