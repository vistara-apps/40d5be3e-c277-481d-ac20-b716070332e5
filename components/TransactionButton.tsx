'use client';

import { cn } from '@/lib/utils';

interface TransactionButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'gasless';
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

export function TransactionButton({
  children,
  variant = 'primary',
  onClick,
  disabled = false,
  className
}: TransactionButtonProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return 'bg-yellow-400 text-black hover:bg-yellow-500 font-semibold';
      case 'secondary':
        return 'bg-secondary text-secondary-foreground hover:bg-secondary/80';
      case 'gasless':
        return 'bg-green-400 text-black hover:bg-green-500 font-semibold';
      default:
        return 'bg-primary text-primary-foreground hover:bg-primary/90';
    }
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'w-full py-4 px-6 rounded-xl transition-colors duration-200 text-center font-medium',
        getVariantStyles(),
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
    >
      {children}
    </button>
  );
}
