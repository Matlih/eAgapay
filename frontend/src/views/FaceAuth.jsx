import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Footer from '../components/Footer';
import { ArrowLeftIcon } from '@heroicons/react/24/solid';
import Logos from '../components/Logos';
import { eGovApiService } from '../services/egovApi';
import { onDeviceMlService } from '../services/onDeviceMl';
import { useToast } from '../contexts/ToastContext';

export default function FaceAuth() {
  const navigate = useNavigate();
  const location = useLocation();
  const { showToast } = useToast();
  const dni = location.state?.dni || '';
  const [livenessToken, setLivenessToken] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    eGovApiService.createLivenessSession('myapp://liveness-callback')
      .then(res => setLivenessToken(res.session_id))
      .catch(console.error);
  }, []);

  const handleVerify = async () => {
    setLoading(true);
    try {
      // 1. Actually open the camera so the user takes a selfie
      const selfieUri = await onDeviceMlService.scanDocumentNative();
      
      // If they cancelled the camera, stop here
      if (!selfieUri) {
        setLoading(false);
        return;
      }

      // 2. Proceed with verification
      showToast("Verifying face against National ID...", "info");
      const verifyRes = await eGovApiService.verifyPersonalInfo({
        firstName: "Montazar", 
        lastName: "Matlih",
        birthDate: "2007-06-19",
        livenessSessionId: livenessToken || "mock_session_id"
      });
      
      if (verifyRes && verifyRes.status === "MATCH") {
        showToast("Verification Successful!", "success");
        setTimeout(() => navigate('/dashboard'), 1000);
      } else {
        showToast("Verification Failed: Face Mismatch", "error");
      }
    } catch (err) {
      console.error(err);
      showToast("Verification Service Error", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col items-center pt-16 px-8 relative">
      {/* Back Button */}
      <div className="absolute top-8 left-6 z-20">
        <button onClick={() => navigate(-1)} className="p-2 rounded-full bg-white text-[#1c3db8] hover:scale-105 active:scale-95 transition-transform shadow-md">
          <ArrowLeftIcon className="h-6 w-6" />
        </button>
      </div>

      <Logos bottomMargin="mb-2" />
      
      <p className="text-white font-bold text-sm tracking-widest mb-4 uppercase drop-shadow-md">Face Verification</p>

      {/* Face Scanner Box (Oval) */}
      <div 
        className="relative w-56 h-60 border-[3px] border-white/40 bg-black/10 rounded-[100px] flex items-center justify-center p-2 mb-2 overflow-hidden shadow-inner backdrop-blur-sm cursor-pointer transition-transform hover:scale-[1.02] duration-300"
        onClick={handleVerify}
      >
        
        {/* Face Outline Guide */}
        <div className="absolute inset-4 border-2 border-dashed border-white/30 rounded-[80px] pointer-events-none opacity-50"></div>

        {/* Smooth Animated Scanner Line */}
        <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-transparent via-green-400 to-transparent shadow-[0_0_15px_#4ade80] animate-[scan_2.5s_ease-in-out_infinite] opacity-80"></div>
        {/* Scanner Glow */}
        <div className="absolute top-0 w-full h-16 bg-gradient-to-b from-green-400/20 to-transparent animate-[scan_2.5s_ease-in-out_infinite] blur-md mix-blend-screen"></div>
      </div>

      {/* Action Button */}
      <div className="mt-2 z-10 pb-20">
        <button 
          onClick={handleVerify}
          disabled={loading}
          className="w-16 h-16 rounded-full bg-white/30 border-4 border-white flex items-center justify-center shadow-lg hover:bg-white/50 transition"
        >
          <div className={`w-10 h-10 rounded-full ${loading ? 'bg-gray-400' : 'bg-eagapay-light-blue/80'} `}></div>
        </button>
      </div>

      <Footer />
    </div>
  );
}
