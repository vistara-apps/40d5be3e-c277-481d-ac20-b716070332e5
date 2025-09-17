'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { formatNumber } from '@/lib/utils';
import { CollateralOption } from '@/lib/types';
import { COLLATERAL_OPTIONS } from '@/lib/constants';

interface CollateralSelectorProps {
  variant?: 'card' | 'list';
  onSelect?: (collateral: CollateralOption) => void;
  selectedCollateral?: CollateralOption;
  className?: string;
}

export function CollateralSelector({
  variant = 'card',
  onSelect,
  selectedCollateral,
  className
}: CollateralSelectorProps) {
  const [selected, setSelected] = useState<CollateralOption | undefined>(selectedCollateral);

  const handleSelect = (collateral: CollateralOption) => {
    setSelected(collateral);
    onSelect?.(collateral);
  };

  if (variant === 'list') {
    return (
      <div className={cn('space-y-2', className)}>
        {COLLATERAL_OPTIONS.map((option) => (
          <button
            key={option.symbol}
            onClick={() => handleSelect(option)}
            className={cn(
              'w-full flex items-center justify-between p-3 rounded-lg border transition-colors duration-200',
              selected?.symbol === option.symbol
                ? 'border-primary bg-primary/10'
                : 'border-border hover:border-primary/50'
            )}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                <span className="text-xs font-bold">{option.symbol.slice(0, 2)}</span>
              </div>
              <div className="text-left">
                <div className="font-medium">{option.symbol}</div>
                <div className="text-xs text-muted-foreground">{option.name}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-medium">{formatNumber(option.balance, 4)}</div>
              <div className="text-xs text-muted-foreground">
                ${formatNumber(option.balance * option.price)}
              </div>
            </div>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className={cn('grid grid-cols-1 gap-3', className)}>
      {COLLATERAL_OPTIONS.map((option) => (
        <button
          key={option.symbol}
          onClick={() => handleSelect(option)}
          className={cn(
            'bg-card rounded-xl p-4 card-shadow border transition-colors duration-200',
            selected?.symbol === option.symbol
              ? 'border-primary bg-primary/5'
              : 'border-transparent hover:border-primary/30'
          )}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                <span className="font-bold">{option.symbol.slice(0, 2)}</span>
              </div>
              <div className="text-left">
                <div className="font-semibold">{option.symbol}</div>
                <div className="text-sm text-muted-foreground">{option.name}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-semibold">{formatNumber(option.balance, 4)}</div>
              <div className="text-sm text-muted-foreground">
                LTV: {(option.ltv * 100).toFixed(0)}%
              </div>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}
