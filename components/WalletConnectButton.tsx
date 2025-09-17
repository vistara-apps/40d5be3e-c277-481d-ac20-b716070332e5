'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

interface WalletConnectButtonProps {
  variant?: 'default' | 'connecting' | 'connected';
  isConnected?: boolean;
  onConnect?: () => void;
  className?: string;
}

export function WalletConnectButton({
  variant = 'default',
  isConnected = false,
  onConnect,
  className
}: WalletConnectButtonProps) {
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnect = async () => {
    if (isConnected) return;
    
    setIsConnecting(true);
    // Simulate connection delay
    setTimeout(() => {
      setIsConnecting(false);
      onConnect?.();
    }, 2000);
  };

  const getButtonContent = () => {
    if (isConnecting) return 'Connecting...';
    if (isConnected) return '●';
    return 'Connect';
  };

  const getButtonStyles = () => {
    if (isConnected) {
      return 'w-8 h-8 bg-green-400 text-black rounded-full flex items-center justify-center';
    }
    return 'bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors duration-200';
  };

  return (
    <button
      onClick={handleConnect}
      disabled={isConnecting || isConnected}
      className={cn(
        getButtonStyles(),
        isConnecting && 'opacity-50 cursor-not-allowed',
        className
      )}
    >
      {getButtonContent()}
    </button>
  );
}
