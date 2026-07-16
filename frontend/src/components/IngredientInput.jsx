import React, { useState } from 'react';
import { ChefHat, ListRestart } from 'lucide-react';

export default function IngredientInput({ onSubmit, isLoading }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    onSubmit(input);
  };

  const handleQuickAdd = () => {
    setInput('Eggs, Bread, Cheese, Butter, Tomatoes');
  };

  const handleClear = () => {
    setInput('');
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8 max-w-2xl mx-auto transition-all duration-300 hover:shadow-md">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label
            htmlFor="ingredients"
            className="block text-sm font-semibold text-slate-700 mb-2 flex justify-between items-center"
          >
            <span>Enter Your Ingredients</span>
            <div className="flex items-center space-x-3">
              <button
                type="button"
                onClick={handleQuickAdd}
                className="text-xs text-emerald-600 hover:text-emerald-700 hover:underline font-medium focus:outline-none"
              >
                Try an example
              </button>
              {input && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="text-xs text-slate-400 hover:text-slate-600 flex items-center space-x-1 focus:outline-none"
                >
                  <ListRestart className="h-3 w-3" />
                  <span>Clear</span>
                </button>
              )}
            </div>
          </label>
          <textarea
            id="ingredients"
            name="ingredients"
            rows={4}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter ingredients separated by commas or new lines..."
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm resize-y min-h-[100px] transition-all"
            disabled={isLoading}
          />
        </div>

        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="w-full flex items-center justify-center space-x-2.5 bg-emerald-600 text-white font-semibold py-3 px-6 rounded-xl hover:bg-emerald-700 active:bg-emerald-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
        >
          <ChefHat className="h-5 w-5" />
          <span>{isLoading ? 'Creating Recipe...' : 'Generate Recipe'}</span>
        </button>
      </form>
    </div>
  );
}
