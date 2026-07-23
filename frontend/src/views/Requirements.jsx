import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import { useLocation, useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { onDeviceMlService } from '../services/onDeviceMl';
import { eGovApiService } from '../services/egovApi';
import { jsonQueueService } from '../services/jsonQueue';
import { useToast } from '../contexts/ToastContext';
import AutofillModal from '../components/AutofillModal';
import overlapData from '../data/requirementsOverlap.json';
import { API_CONFIG } from '../services/apiConfig';

export default function Requirements() {
  const location = useLocation();
  const navigate = useNavigate();
  const { showToast } = useToast();
  
  const selectedAgencies = location.state?.selectedAgencies || ['dswd'];

  const getDynamicRequirements = (agencies) => {
    const reqSet = new Set();
    agencies.forEach(agency => {
      const needed = overlapData.agencyMap[agency] || [];
      needed.forEach(r => reqSet.add(r));
    });

    return Array.from(reqSet).map(reqId => ({
      id: reqId,
      title: overlapData.requirements[reqId]?.title || reqId,
      status: "PENDING"
    }));
  };

  const [reqs, setReqs] = useState(() => getDynamicRequirements(selectedAgencies));
  
  const [loadingIndex, setLoadingIndex] = useState(null);
  
  // Autofill Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [modalData, setModalData] = useState(null);
  const [currentReqIndex, setCurrentReqIndex] = useState(null);

  // 1. Legitimate eGov SSO Profile pull
  useEffect(() => {
    const syncProfile = async () => {
      showToast("Syncing with eGov Profile...", "info");
      try {
        // Call the real eGov SSO API (using a demo token for the hackathon context)
        const profile = await eGovApiService.getSsoProfile('DEMO_ACCESS_TOKEN');
        
        if (profile) {
          setReqs(prev => prev.map(req => {
            if (req.id === 'gov_id') {
              return { ...req, status: "VERIFIED_EGOV" };
            }
            return req;
          }));
          showToast("Government ID auto-verified from eGov Profile!", "success");
        }
      } catch (err) {
        console.error("SSO Sync Error:", err);
        showToast("eGov Profile Sync Failed", "error");
      }
    };

    syncProfile();
  }, [showToast]);

  const handleSubmitClick = async (index) => {
    if (!API_CONFIG.EGOV_AI_TOKEN) {
       showToast("Mock Mode: Auto-Verified!", "success");
       setReqs(prev => {
         const newReqs = [...prev];
         newReqs[index].status = "SUBMITTED";
         return newReqs;
       });
       return;
    }

    setLoadingIndex(index);
    try {
      const imageUri = await onDeviceMlService.scanDocumentNative();
      if (!imageUri) {
        setLoadingIndex(null);
        return;
      }

      showToast("Checking image quality...", "info");
      const quality = await onDeviceMlService.checkImageQuality(imageUri);
      
      if (!quality.isValid) {
        showToast(`Image rejected: ${quality.reason.toUpperCase()}`, "error");
        setLoadingIndex(null);
        return;
      }

      showToast("Extracting data via eGovAI...", "info");
      const data = await eGovApiService.extractDocumentData(imageUri);
      
      // Show Autofill Modal
      setModalData(data || { Document_Type: reqs[index].title, Status: "Legible" });
      setCurrentReqIndex(index);
      setModalOpen(true);

    } catch (err) {
      console.error(err);
      showToast("Extraction failed.", "error");
    } finally {
      setLoadingIndex(null);
    }
  };

  const handleModalConfirm = async () => {
    const index = currentReqIndex;
    try {
      // Save to offline queue
      await jsonQueueService.cacheExtractionResult(`doc_${reqs[index].id}`, modalData);
      
      // Update UI
      setReqs(prev => {
        const newReqs = [...prev];
        newReqs[index].status = "SUBMITTED";
        return newReqs;
      });
      
      showToast(`${reqs[index].title} successfully added to queue!`, "success");
    } catch (e) {
      showToast("Failed to save document", "error");
    } finally {
      setModalOpen(false);
      setModalData(null);
    }
  };

  return (
    <div className="h-full flex flex-col bg-white relative">
      <div className="bg-eagapay-bg rounded-b-[40px] pb-6">
        <Header title="LIST OF REQUIREMENTS" theme="dark" />
        <p className="text-center text-blue-200 text-xs mt-2 px-8">
          Applying to: <span className="font-bold text-white uppercase">{selectedAgencies.join(', ')}</span>
        </p>
      </div>
      
      <div className="flex-1 overflow-y-auto px-6 py-6 pb-32 flex flex-col gap-4">
        {reqs.map((req, index) => {
          const isEgov = req.status === 'VERIFIED_EGOV';
          const isSubmitted = req.status === 'SUBMITTED';
          
          return (
            <div key={req.id} className={`rounded-2xl p-4 pb-12 shadow-sm border-l-4 flex flex-col relative transition-all ${
              isEgov ? 'bg-blue-50 border-blue-500' : 
              isSubmitted ? 'bg-green-50 border-green-500' : 'bg-gray-100 border-gray-400'
            }`}>
              <h3 className={`font-bold text-sm uppercase tracking-wide w-3/4 ${
                isEgov || isSubmitted ? 'text-gray-800' : 'text-gray-600'
              }`}>{req.title}</h3>
              
              <p className={`font-bold text-[10px] mt-1 ${
                isEgov ? 'text-blue-600' : isSubmitted ? 'text-green-600' : 'text-red-500'
              }`}>
                STATUS: {req.status.replace('_', ' ')}
              </p>
              
              {isEgov && (
                <div className="absolute top-2 right-2 text-blue-500 opacity-20">
                  <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
                </div>
              )}
              
              <button 
                onClick={() => handleSubmitClick(index)}
                disabled={loadingIndex === index || isSubmitted || isEgov}
                className={`absolute bottom-3 right-3 text-white font-bold text-xs py-1.5 px-6 rounded-full transition disabled:opacity-50 ${
                  isEgov ? 'bg-blue-400 hidden' :
                  isSubmitted ? 'bg-green-500' : 'bg-blue-800 hover:bg-blue-700 shadow-md'
                }`}
              >
                {loadingIndex === index ? "SCANNING..." : isSubmitted ? "DONE" : "SUBMIT"}
              </button>
            </div>
          );
        })}
      </div>

      <button 
        disabled={!reqs.every(r => r.status === 'SUBMITTED' || r.status === 'VERIFIED_EGOV')}
        className="absolute bottom-16 left-1/2 -translate-x-1/2 w-16 h-16 bg-[#1c3db8] rounded-full flex items-center justify-center shadow-xl shadow-[#1c3db8]/40 border-4 border-white hover:scale-105 active:scale-95 transition z-20 disabled:opacity-50 disabled:bg-gray-400 disabled:shadow-none"
        onClick={() => {
          showToast("Application blasted to selected agencies!", "success");
          setTimeout(() => navigate('/status', { state: { selectedAgencies } }), 1000);
        }}
      >
        <Plus size={36} color="white" />
      </button>

      <div className="absolute bottom-0 w-full h-24 bg-eagapay-bg rounded-t-[50%] flex items-end justify-between p-4 pb-2 z-10 pointer-events-none">
         <div className="w-20 h-6 opacity-60 ml-4 mb-2 bg-left bg-no-repeat"
              style={{ backgroundImage: 'url(/eagapay_icon.png)', backgroundSize: '400%', backgroundPosition: 'left center' }}>
         </div>
         <div className="flex gap-2 opacity-60 mr-4 mb-2">
           <img src="/bagong_pilipinas.png" alt="Bagong Pilipinas" className="h-8" />
           <img src="/egov_icon.png" alt="eGov" className="h-8" />
         </div>
      </div>

      {/* Autofill Modal */}
      <AutofillModal 
        isOpen={modalOpen} 
        data={modalData}
        onConfirm={handleModalConfirm}
        onCancel={() => {
          setModalOpen(false);
          showToast("Scan cancelled. Please try again.", "info");
        }}
      />
    </div>
  );
}
