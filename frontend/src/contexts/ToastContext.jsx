import React, { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircleIcon, XCircleIcon, InformationCircleIcon } from '@heroicons/react/24/solid';

const ToastContext = createContext(null);

export const useToast = () => useContext(ToastContext);

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'info') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    
    // Auto-dismiss after 3 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      
      {/* Toast Container */}
      <div className="absolute top-4 left-0 right-0 z-50 flex flex-col items-center gap-2 pointer-events-none px-4">
        {toasts.map((toast) => (
          <div 
            key={toast.id} 
            className={`flex px-4 py-3 shadow-xl w-full max-w-sm transform transition-all duration-300 ${
              toast.type === 'sms' ? 'bg-white/90 backdrop-blur-md text-black rounded-2xl border border-gray-100 flex-col items-start gap-1 mt-2' :
              `items-center gap-3 rounded-lg ${
                toast.type === 'success' ? 'bg-green-100 text-green-800 border border-green-200' :
                toast.type === 'error' ? 'bg-red-100 text-red-800 border border-red-200' :
                'bg-blue-100 text-blue-800 border border-blue-200'
              }`
            }`}
          >
            {toast.type === 'sms' ? (
               <div className="w-full">
                 <div className="flex items-center justify-between mb-1 w-full">
                    <div className="flex items-center gap-2">
                       <img src="/egov_icon.png" className="w-4 h-4 opacity-70" alt="icon"/>
                       <span className="text-[10px] text-gray-500 font-semibold tracking-wider">MESSAGES • NOW</span>
                    </div>
                 </div>
                 <p className="font-semibold text-sm leading-snug text-left text-gray-800">{toast.message}</p>
               </div>
            ) : (
               <>
                 {toast.type === 'success' && <CheckCircleIcon className="w-6 h-6 text-green-600 shrink-0" />}
                 {toast.type === 'error' && <XCircleIcon className="w-6 h-6 text-red-600 shrink-0" />}
                 {toast.type === 'info' && <InformationCircleIcon className="w-6 h-6 text-blue-600 shrink-0" />}
                 <p className="font-semibold text-sm leading-tight">{toast.message}</p>
               </>
            )}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};
