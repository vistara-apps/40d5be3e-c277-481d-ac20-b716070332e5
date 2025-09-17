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
      'bg-gray-800 rounded-xl p-4 card-shadow',
      className
    )}>
      <div className="space-y-2">
        <span className="text-sm text-gray-400">{title}</span>
        <div className="text-2xl font-bold text-white">
          {formatCurrency(amount)}
        </div>
        {subtitle && (
          <span className="text-xs text-gray-400">{subtitle}</span>
        )}
      </div>
    </div>
  );
}
