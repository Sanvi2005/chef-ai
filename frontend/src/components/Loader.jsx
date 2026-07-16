import React from 'react';

export default function Loader() {
  return (
    <div className="max-w-3xl mx-auto bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-sm space-y-8 animate-pulse">
      {/* Header Skeleton */}
      <div className="space-y-3">
        <div className="h-8 bg-slate-200 rounded-lg w-2/3"></div>
        <div className="h-4 bg-slate-200 rounded-md w-full"></div>
        <div className="h-4 bg-slate-200 rounded-md w-5/6"></div>
      </div>

      {/* Meta Specs Skeleton */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-slate-100">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="space-y-2">
            <div className="h-3 bg-slate-200 rounded w-1/2 mx-auto"></div>
            <div className="h-5 bg-slate-200 rounded w-3/4 mx-auto"></div>
          </div>
        ))}
      </div>

      {/* Servings Adjuster + Ingredients Skeleton */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <div className="h-6 bg-slate-200 rounded w-1/3"></div>
          <div className="h-8 bg-slate-200 rounded-full w-24"></div>
        </div>
        <div className="space-y-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex justify-between items-center py-1">
              <div className="h-4 bg-slate-200 rounded w-1/2"></div>
              <div className="h-4 bg-slate-200 rounded w-1/6"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Cooking Steps Skeleton */}
      <div className="space-y-4">
        <div className="h-6 bg-slate-200 rounded w-1/4"></div>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex space-x-3">
              <div className="h-5 w-5 bg-slate-200 rounded-full flex-shrink-0"></div>
              <div className="h-4 bg-slate-200 rounded w-full"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
