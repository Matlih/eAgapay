import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '../components/Header';
import { API_CONFIG } from '../services/apiConfig';
import { eGovApiService } from '../services/egovApi';
import { useUser } from '../contexts/UserContext';
import { useToast } from '../contexts/ToastContext';
import { 
  DocumentTextIcon, 
  ClipboardDocumentCheckIcon, 
  ClockIcon, 
  CheckBadgeIcon, 
  BanknotesIcon,
  VideoCameraIcon
} from '@heroicons/react/24/outline';

export default function Status() {
  const navigate = useNavigate();
  const location = useLocation();
  const { profile } = useUser();
  const { showToast } = useToast();
  
  const selectedAgencies = location.state?.selectedAgencies || ['DSWD'];
  const requiresInterview = selectedAgencies.some(a => a.toLowerCase() === 'pcso');
  
  const [activeStepIndex, setActiveStepIndex] = useState(requiresInterview ? 2 : 1);

  const steps = [
    {
      id: "submitted",
      title: "Submitted",
      date: activeStepIndex >= 0 ? "07/20/2026 10:18" : "",
      icon: <DocumentTextIcon className="w-8 h-8" />
    },
    {
      id: "under_review",
      title: "Under Review",
      date: activeStepIndex >= 1 ? "07/21/2026 11:36" : "",
      icon: <ClipboardDocumentCheckIcon className="w-8 h-8" />
    }
  ];

  if (requiresInterview) {
    steps.push({
      id: "interview",
      title: "Interview Scheduled",
      date: activeStepIndex >= steps.length ? "07/22/2026 09:00" : "",
      icon: <ClockIcon className="w-8 h-8" />
    });
  }

  steps.push({
    id: "approved",
    title: "Approved",
    date: activeStepIndex >= steps.length ? "07/22/2026 14:00" : "",
    icon: <CheckBadgeIcon className="w-8 h-8" />
  });

  steps.push({
    id: "disbursed",
    title: "Disbursed",
    date: activeStepIndex >= steps.length ? "07/23/2026 10:00" : "",
    icon: <BanknotesIcon className="w-8 h-8" />
  });

  // Calculate completed and active for each step dynamically
  steps.forEach((step, index) => {
    step.completed = activeStepIndex > index;
    step.active = activeStepIndex === index;
  });

  const handleStepClick = async (index) => {
    if (!API_CONFIG.EGOV_AI_TOKEN) {
      setActiveStepIndex(index);
      
      const newStatus = steps[index].title;
      const message = `eGovAlert: Your medical assistance application status is now: ${newStatus}`;
      
      if (!API_CONFIG.EMESSAGE_API_KEY) {
        showToast(message, "sms");
      } else {
         try {
           await eGovApiService.sendSmsPush(profile.mobileNumber || '+639170000000', message);
           showToast(`Real SMS Sent to ${profile.mobileNumber}`, "success");
         } catch (e) {
           showToast("Failed to send real SMS", "error");
         }
      }
    }
  };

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
            <div className="absolute top-12 left-[38px] w-1 bg-green-500 z-0 transition-all duration-1000" style={{ height: `${(activeStepIndex / (steps.length - 1)) * 100}%` }}></div>

            <div className="flex flex-col gap-8">
              {steps.map((step, index) => {
                const colorClass = step.completed || step.active ? 'text-green-500 border-green-500' : 'text-gray-300 border-gray-200 bg-white';
                const bgClass = step.completed || step.active ? 'bg-white' : 'bg-gray-50';
                const titleColor = step.completed || step.active ? 'text-gray-800' : 'text-gray-400';
                
                return (
                  <div 
                    key={index} 
                    className="flex items-center relative z-10 w-full cursor-pointer"
                    onClick={() => handleStepClick(index)}
                  >
                    {/* Circle */}
                    <div className={`w-16 h-16 shrink-0 rounded-full border-4 flex items-center justify-center transition-all duration-300 ${colorClass} ${bgClass} ${step.active ? 'shadow-[0_0_15px_rgba(34,197,94,0.4)] scale-110' : ''}`}>
                      {step.icon}
                    </div>
                    
                    {/* Text */}
                    <div className="text-left ml-6 w-full">
                      <p className={`font-bold text-sm mb-1 transition-colors duration-300 ${titleColor}`}>
                        {step.title}
                      </p>
                      <p className="text-xs text-gray-400 font-semibold mb-2">
                        {step.date || '---'}
                      </p>
                      
                      {/* Dynamic Online Interview Capability */}
                      {step.id === 'interview' && activeStepIndex >= index && (
                        <button 
                          className="bg-blue-600 text-white text-[10px] font-bold py-2 px-3 rounded-full shadow-lg flex items-center gap-1.5 hover:bg-blue-700 transition-all hover:scale-105 active:scale-95" 
                          onClick={(e) => { 
                            e.stopPropagation(); 
                            showToast("Joining virtual waiting room...", "info");
                          }}
                        >
                          <VideoCameraIcon className="w-4 h-4 shrink-0" />
                          ONLINE INTERVIEW CAPABILITY
                        </button>
                      )}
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
