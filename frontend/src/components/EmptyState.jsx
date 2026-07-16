import React from 'react';
import { ChefHat } from 'lucide-react';

export default function EmptyState() {
  return (
    <div className="text-center py-12 px-4 border border-dashed border-slate-200 rounded-2xl bg-white max-w-2xl mx-auto shadow-sm">
      <div className="mx-auto w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-4">
        <ChefHat className="h-6 w-6" />
      </div>
      <h3 className="text-base font-bold text-slate-800">No Recipe Yet</h3>
      <p className="mt-2 text-sm text-slate-500 max-w-sm mx-auto leading-relaxed">
        Fill out the ingredient input above and click "Generate Recipe" to cook up something amazing with your ingredients.
      </p>
    </div>
  );
}
