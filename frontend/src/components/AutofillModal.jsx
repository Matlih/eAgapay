import React from 'react';

export default function AutofillModal({ isOpen, data, onConfirm, onCancel }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-6 backdrop-blur-sm">
      <div className="bg-white w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl animate-[fadeIn_0.3s_ease-out]">
        <div className="bg-[#1c3db8] p-4 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <h3 className="text-white font-bold text-sm tracking-wide">AUTOFILL DETECTED</h3>
            <p className="text-blue-200 text-[10px]">Powered by eGovAI Document Intelligence</p>
          </div>
        </div>
        
        <div className="p-6">
          <p className="text-xs text-gray-500 font-semibold mb-4 text-center">We extracted the following information from your document:</p>
          
          <div className="space-y-3 mb-6 bg-gray-50 p-4 rounded-xl border border-gray-100">
            {data && Object.entries(data).map(([key, value]) => (
              <div key={key} className="flex flex-col">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{key.replace(/_/g, ' ')}</span>
                <span className="text-sm font-semibold text-gray-800">{String(value)}</span>
              </div>
            ))}
            {(!data || Object.keys(data).length === 0) && (
              <p className="text-xs text-center text-gray-400 italic">No specific fields detected. Document will still be attached.</p>
            )}
          </div>
          
          <div className="flex gap-3">
            <button 
              onClick={onCancel}
              className="flex-1 py-3 rounded-full font-bold text-gray-600 bg-gray-200 hover:bg-gray-300 transition text-sm"
            >
              RESCAN
            </button>
            <button 
              onClick={onConfirm}
              className="flex-1 py-3 rounded-full font-bold text-white bg-green-500 hover:bg-green-600 transition text-sm shadow-lg shadow-green-500/30"
            >
              CONFIRM
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
