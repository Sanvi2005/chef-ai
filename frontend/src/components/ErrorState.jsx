import React from 'react';
import { AlertTriangle, WifiOff, Hourglass, RefreshCw, HelpCircle } from 'lucide-react';

export default function ErrorState({ errorType, message, onRetry }) {
  
  // Custom headers, subtext and icons based on the type of error
  const getErrorConfig = () => {
    switch (errorType) {
      case 'malformed_json':
      case 'validation_failed':
        return {
          title: 'AI Translation Failed',
          desc: "We couldn't understand the AI response. ChefAI generates strict structured JSON, but the response was unexpectedly formatted.",
          icon: <HelpCircle className="h-6 w-6 text-amber-600" />,
          colorClass: 'bg-amber-50 border-amber-200 text-amber-800',
        };
      case 'timeout':
        return {
          title: 'Request Timed Out',
          desc: 'Generating your recipe took longer than 30 seconds. This usually happens under heavy API load or slow connections.',
          icon: <Hourglass className="h-6 w-6 text-red-600" />,
          colorClass: 'bg-red-50 border-red-200 text-red-800',
        };
      case 'network_error':
        return {
          title: 'Network Connection Issue',
          desc: 'Failed to connect to the server. Please check your internet connection or try again shortly.',
          icon: <WifiOff className="h-6 w-6 text-red-600" />,
          colorClass: 'bg-red-50 border-red-200 text-red-800',
        };
      case 'insufficient_ingredients':
        return {
          title: 'Insufficient Ingredients',
          desc: message || 'We need a few more core ingredients to build a tasty, realistic recipe for you.',
          icon: <AlertTriangle className="h-6 w-6 text-indigo-600" />,
          colorClass: 'bg-indigo-50 border-indigo-200 text-indigo-800',
          hideRetry: true, // Insufficient ingredients doesn't need immediate api retry, the user must update their text.
        };
      default:
        return {
          title: 'Generation Error',
          desc: message || 'An unexpected error occurred while processing your ingredients.',
          icon: <AlertTriangle className="h-6 w-6 text-red-600" />,
          colorClass: 'bg-red-50 border-red-200 text-red-800',
        };
    }
  };

  const config = getErrorConfig();

  return (
    <div className={`max-w-2xl mx-auto rounded-2xl border p-6 sm:p-8 shadow-sm ${config.colorClass} transition-all duration-300`}>
      <div className="flex items-start space-x-4">
        <div className="p-2.5 bg-white rounded-xl shadow-sm flex-shrink-0">
          {config.icon}
        </div>
        <div className="flex-1 space-y-2">
          <h3 className="text-lg font-bold leading-none">{config.title}</h3>
          <p className="text-sm opacity-90 leading-relaxed">{config.desc}</p>
          
          {!config.hideRetry && onRetry && (
            <div className="pt-2">
              <button
                type="button"
                onClick={onRetry}
                className="inline-flex items-center space-x-2 bg-white text-slate-800 hover:bg-slate-50 border border-slate-200 font-semibold px-4 py-2 rounded-xl text-xs shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-slate-500/20 active:scale-95"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Retry Generation</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
