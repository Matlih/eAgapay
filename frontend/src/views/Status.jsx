import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '../components/Header';
import { 
  DocumentTextIcon, 
  ClipboardDocumentCheckIcon, 
  ClockIcon, 
  CheckBadgeIcon, 
  BanknotesIcon 
} from '@heroicons/react/24/outline';

export default function Status() {
  const navigate = useNavigate();
  const location = useLocation();
  const selectedAgencies = location.state?.selectedAgencies || ['DSWD'];

  const steps = [
    {
      title: "Application Submitted",
      date: "07/20/2026 10:18",
      icon: <DocumentTextIcon className="w-8 h-8" />,
      completed: true,
      active: false
    },
    {
      title: "Requirements Verified",
      date: "07/21/2026 11:36",
      icon: <ClipboardDocumentCheckIcon className="w-8 h-8" />,
      completed: true,
      active: false
    },
    {
      title: "Pending Approval",
      date: "07/22/2026 09:00",
      icon: <ClockIcon className="w-8 h-8" />,
      completed: false,
      active: true
    },
    {
      title: "Approved",
      date: "",
      icon: <CheckBadgeIcon className="w-8 h-8" />,
      completed: false,
      active: false
    },
    {
      title: "Funds Disbursed",
      date: "",
      icon: <BanknotesIcon className="w-8 h-8" />,
      completed: false,
      active: false
    }
  ];

  return (
    <div className="h-full flex flex-col bg-white text-gray-800">
      <Header title="APPROVAL STATUS" theme="light" />
      
      <div className="px-4 flex-1 overflow-y-auto pb-24 mt-4">
        <div className="bg-white rounded-3xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-gray-100">
          <h2 className="text-xl font-bold mb-2 text-center text-[#1c3db8]">Application Sent!</h2>
          <p className="text-center text-gray-500 text-xs font-semibold uppercase mb-8 tracking-widest">
            {selectedAgencies.join(', ')}
          </p>
          
          {/* Vertical tracker */}
          <div className="w-full relative px-2 py-4">
            
            {/* Connecting Background Line */}
            <div className="absolute top-12 bottom-12 left-[38px] w-1 bg-gray-200 z-0"></div>
            
            {/* Connecting Active Line */}
            <div className="absolute top-12 left-[38px] w-1 bg-green-500 z-0 transition-all duration-1000" style={{ height: '50%' }}></div>

            <div className="flex flex-col gap-8">
              {steps.map((step, index) => {
                const colorClass = step.completed || step.active ? 'text-green-500 border-green-500' : 'text-gray-300 border-gray-200 bg-white';
                const bgClass = step.completed || step.active ? 'bg-white' : 'bg-gray-50';
                const titleColor = step.completed || step.active ? 'text-gray-800' : 'text-gray-400';
                
                return (
                  <div key={index} className="flex items-center relative z-10 w-full">
                    {/* Circle */}
                    <div className={`w-16 h-16 shrink-0 rounded-full border-4 flex items-center justify-center transition-all duration-300 ${colorClass} ${bgClass} ${step.active ? 'shadow-[0_0_15px_rgba(34,197,94,0.4)] scale-110' : ''}`}>
                      {step.icon}
                    </div>
                    
                    {/* Text */}
                    <div className="text-left ml-6">
                      <p className={`font-bold text-sm mb-1 ${titleColor}`}>
                        {step.title}
                      </p>
                      <p className="text-xs text-gray-400 font-semibold">
                        {step.date || '---'}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-12 flex gap-4">
          <button 
            onClick={() => navigate('/dashboard')}
            className="flex-1 bg-gray-100 text-gray-800 font-bold py-4 rounded-full shadow-md hover:bg-gray-200 active:scale-95 transition-all duration-200"
          >
            BACK HOME
          </button>
        </div>
      </div>
    </div>
  );
}
