import React from 'react';
import { ChefHat } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-slate-100 transition-all duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-3 group">
          <div className="bg-emerald-500 text-white p-2 rounded-xl shadow-md group-hover:scale-105 transition-transform duration-300">
            <ChefHat className="h-6 w-6" />
          </div>
          <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
            ChefAI
          </span>
        </div>
        <div className="flex items-center space-x-1.5">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100">
            Gemini 1.5 Flash
          </span>
        </div>
      </div>
    </header>
  );
}
