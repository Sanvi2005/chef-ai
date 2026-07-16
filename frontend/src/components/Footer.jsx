import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-200/60 bg-white py-8 mt-auto">
      <div className="max-w-5xl mx-auto px-4 text-center sm:flex sm:justify-between sm:items-center sm:text-left text-sm text-slate-500">
        <p>© {currentYear} ChefAI. All rights reserved.</p>
        <div className="mt-4 sm:mt-0 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs">
          <span className="px-2.5 py-0.5 rounded bg-slate-100 font-medium">React</span>
          <span className="px-2.5 py-0.5 rounded bg-slate-100 font-medium">TailwindCSS</span>
          <span className="px-2.5 py-0.5 rounded bg-slate-100 font-medium">Express</span>
          <span className="px-2.5 py-0.5 rounded bg-slate-100 font-medium">Gemini AI</span>
        </div>
      </div>
    </footer>
  );
}
