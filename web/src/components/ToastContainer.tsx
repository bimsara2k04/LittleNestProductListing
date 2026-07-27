'use client';

import React from 'react';
import { useMarketplace } from '@/context/MarketplaceContext';
import { AlertCircle, CheckCircle, Info, X, XCircle } from 'lucide-react';

export function ToastContainer() {
  const { toasts, removeToast } = useMarketplace();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        // Icon and color mapper
        let Icon = Info;
        let colorClasses = 'bg-white text-gray-800 border-gray-200';
        let iconColor = 'text-blue-500';

        switch (toast.type) {
          case 'success':
            Icon = CheckCircle;
            colorClasses = 'bg-green-50 text-green-900 border-green-200';
            iconColor = 'text-green-600';
            break;
          case 'warning':
            Icon = AlertCircle;
            colorClasses = 'bg-amber-50 text-amber-900 border-amber-200';
            iconColor = 'text-amber-600';
            break;
          case 'error':
            Icon = XCircle;
            colorClasses = 'bg-red-50 text-red-900 border-red-200';
            iconColor = 'text-red-600';
            break;
        }

        return (
          <div
            key={toast.id}
            className={`flex items-start gap-3 p-3.5 rounded-xl border shadow-lg pointer-events-auto transition-all duration-300 transform translate-y-0 scale-100 animate-slide-in`}
            style={{
              animation: 'fadeIn 0.25s ease-out both',
            }}
          >
            <span className={`${iconColor} mt-0.5 flex-shrink-0`}>
              <Icon size={18} />
            </span>
            <div className="flex-1 text-xs font-semibold leading-relaxed">
              {toast.message}
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-gray-400 hover:text-gray-600 transition-colors p-0.5 rounded-lg hover:bg-gray-100/50 flex-shrink-0"
              aria-label="Close toast"
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
