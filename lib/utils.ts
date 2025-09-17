import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatNumber(num: number, decimals = 2): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(num);
}

export function shortenAddress(address: string, chars = 4): string {
  if (!address) return '';
  return `${address.slice(0, chars + 2)}...${address.slice(-chars)}`;
}

export function calculateHealthFactor(
  collateralValue: number,
  borrowValue: number,
  liquidationThreshold: number
): number {
  if (borrowValue === 0) return Infinity;
  return (collateralValue * liquidationThreshold) / borrowValue;
}

export function getHealthFactorColor(healthFactor: number): string {
  if (healthFactor >= 2) return 'text-green-400';
  if (healthFactor >= 1.5) return 'text-yellow-400';
  return 'text-red-400';
}
