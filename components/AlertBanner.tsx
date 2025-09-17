'use client';

import { cn } from '@/lib/utils';

interface AlertBannerProps {
  variant?: 'info' | 'warning' | 'danger';
  title?: string;
  message: string;
  onDismiss?: () => void;
  className?: string;
}

export function AlertBanner({
  variant = 'info',
  title,
  message,
  onDismiss,
  className
}: AlertBannerProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'warning':
        return 'bg-yellow-400/10 border-yellow-400/20 text-yellow-400';
      case 'danger':
        return 'bg-red-400/10 border-red-400/20 text-red-400';
      default:
        return 'bg-blue-400/10 border-blue-400/20 text-blue-400';
    }
  };

  return (
    <div className={cn(
      'rounded-xl p-4 border',
      getVariantStyles(),
      className
    )}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          {title && (
            <h4 className="font-medium mb-1">{title}</h4>
          )}
          <p className="text-sm opacity-90">{message}</p>
        </div>
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="ml-4 opacity-70 hover:opacity-100 transition-opacity duration-200"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
}
