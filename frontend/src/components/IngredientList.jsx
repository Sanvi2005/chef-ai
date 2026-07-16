import React from 'react';
import { scaleQuantity } from '../utils/parser.js';

export default function IngredientList({ ingredients, currentServings, originalServings }) {
  return (
    <div className="space-y-3">
      <h3 className="text-lg font-bold text-slate-800 flex items-center space-x-2">
        <span>Ingredients</span>
        <span className="text-xs font-normal text-slate-400">
          (Scaled dynamically for {currentServings} serving{currentServings > 1 ? 's' : ''})
        </span>
      </h3>
      
      <div className="bg-white border border-slate-100/80 rounded-xl overflow-hidden shadow-sm">
        <ul className="divide-y divide-slate-100">
          {ingredients.map((ing, idx) => {
            const scaled = scaleQuantity(ing.quantity, currentServings, originalServings);
            
            return (
              <li key={idx} className="flex justify-between items-center py-3 px-4 hover:bg-slate-50/50 transition-colors">
                <span className="text-sm font-medium text-slate-700 capitalize">
                  {ing.name}
                </span>
                <span className="text-sm font-semibold text-emerald-600 bg-emerald-50/80 px-2.5 py-0.5 rounded-full border border-emerald-100/30">
                  {scaled}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
