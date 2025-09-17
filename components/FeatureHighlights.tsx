'use client';

import { FEATURE_HIGHLIGHTS } from '@/lib/constants';
import { cn } from '@/lib/utils';

export function FeatureHighlights() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-foreground mb-4">
        New Dashboard GHO Spend/Rewards App
      </h2>
      <p className="text-sm text-muted-foreground mb-6">
        Spend Across doing gho points is shared people by tohave application to to meet to and change our thous at user Program, 
        yur or institutions.
      </p>
      
      <div className="space-y-4">
        {FEATURE_HIGHLIGHTS.map((feature, index) => (
          <div key={index} className="flex items-start gap-3">
            <div className={cn(
              'w-8 h-8 rounded-lg flex items-center justify-center mt-1',
              feature.color === 'text-purple-400' ? 'bg-purple-400/20' : 'bg-orange-400/20'
            )}>
              <div className={cn('w-4 h-4 rounded', feature.color.replace('text-', 'bg-'))}></div>
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-foreground mb-1">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <button className="w-full bg-primary text-primary-foreground py-3 px-6 rounded-xl font-medium hover:bg-primary/90 transition-colors duration-200">
          ALL AND SPEND ↓ FORRACTION
        </button>
        <p className="text-xs text-muted-foreground mt-3 text-center">
          Edu ora cooler Gas, Optimization now LF Darul 5 scoring.
        </p>
      </div>
    </div>
  );
}
