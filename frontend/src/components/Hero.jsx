import React from 'react';
import { Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <div className="text-center py-10 sm:py-14">
      <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100/80 text-emerald-800 text-xs font-semibold mb-6 animate-pulse">
        <Sparkles className="h-3.5 w-3.5" />
        <span>Instant Culinary Inspiration</span>
      </div>
      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
        What's in your{' '}
        <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
          fridge?
        </span>
      </h1>
      <p className="mt-4 max-w-xl mx-auto text-base sm:text-lg text-slate-500 leading-relaxed">
        Enter the ingredients you have on hand, and our AI chef will instantly design a personalized, step-by-step recipe tailored just for you.
      </p>
    </div>
  );
}
