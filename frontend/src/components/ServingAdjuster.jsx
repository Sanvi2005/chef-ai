import React from 'react';
import { Minus, Plus, Users } from 'lucide-react';

export default function ServingAdjuster({ servings, onIncrement, onDecrement }) {
  return (
    <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200/60 rounded-xl">
      <div className="flex items-center space-x-2.5">
        <div className="text-slate-500 bg-white p-1.5 rounded-lg border border-slate-200/40 shadow-sm">
          <Users className="h-4 w-4 text-emerald-600" />
        </div>
        <div className="text-sm font-semibold text-slate-700">Adjust Servings</div>
      </div>
      
      <div className="flex items-center space-x-3 bg-white border border-slate-200 rounded-lg p-1 shadow-sm">
        <button
          type="button"
          onClick={onDecrement}
          disabled={servings <= 1}
          className="p-1 rounded text-slate-500 hover:bg-slate-100 hover:text-slate-800 disabled:opacity-30 disabled:hover:bg-transparent transition-colors focus:outline-none"
          aria-label="Decrease Servings"
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="font-bold text-slate-800 text-sm w-6 text-center select-none">
          {servings}
        </span>
        <button
          type="button"
          onClick={onIncrement}
          disabled={servings >= 20}
          className="p-1 rounded text-slate-500 hover:bg-slate-100 hover:text-slate-800 disabled:opacity-30 disabled:hover:bg-transparent transition-colors focus:outline-none"
          aria-label="Increase Servings"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
