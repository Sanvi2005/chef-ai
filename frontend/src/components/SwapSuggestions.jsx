import React from 'react';
import { ArrowRight, RefreshCw } from 'lucide-react';

export default function SwapSuggestions({ swaps }) {
  if (!swaps || swaps.length === 0) return null;

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider flex items-center space-x-1.5">
        <RefreshCw className="h-4 w-4 text-emerald-500" />
        <span>Suggested Ingredient Swaps</span>
      </h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {swaps.map((swap, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between p-3.5 bg-slate-50 border border-slate-200/50 rounded-xl text-xs font-semibold text-slate-700"
          >
            <span className="capitalize text-slate-500 line-through">
              {swap.original}
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-slate-400 mx-2" />
            <span className="capitalize text-emerald-700 bg-emerald-50 border border-emerald-100/60 px-2 py-0.5 rounded-lg">
              {swap.replacement}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
