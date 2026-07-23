import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import Logos from '../components/Logos';
import { onDeviceMlService } from '../services/onDeviceMl';
import { eGovApiService } from '../services/egovApi';
import { useToast } from '../contexts/ToastContext';

export default function Login() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [dni, setDni] = useState('');
  const [loading, setLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    const originalHeight = window.innerHeight;
    const handleResize = () => {
      // If window height returns to near original, keyboard is likely closed
      if (window.innerHeight > originalHeight * 0.8) {
        setIsFocused(false);
        document.activeElement?.blur();
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleScan = async () => {
    setLoading(true);
    try {
      const imageUri = await onDeviceMlService.scanDocumentNative();
      if (imageUri) {
        showToast("Extracting data...", "info");
        const result = await eGovApiService.extractDocumentData(imageUri);
        const extractedDni = result.documentNumber; 
        
        if (!extractedDni) {
          showToast("Failed to extract ID number. Please rescan.", "error");
          setLoading(false);
          return;
        }

        setDni(extractedDni);
        showToast("Scan successful!", "success");
        setTimeout(() => navigate('/face-auth', { state: { dni: extractedDni } }), 1000);
      }
    } catch (err) {
      console.error("Scan failed", err);
      showToast(`Scan failed: ${err.message}`, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (dni.length < 10) {
      showToast("Invalid National ID format.", "error");
      return;
    }
    navigate('/face-auth', { state: { dni } });
  };

  return (
    <div className="h-full overflow-y-auto flex flex-col items-center justify-center pt-8 px-8 relative pb-10 transition-all duration-300">
      <div className={`transition-all duration-300 ${isFocused ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100'}`}>
        <Logos bottomMargin="mb-8" />
      </div>

      {/* Input Field */}
      <form 
        onSubmit={handleManualSubmit}
        className="w-full relative mb-8"
      >
        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
          <div className="w-8 h-8 rounded-full border border-gray-400 flex items-center justify-center">
            <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
            </svg>
          </div>
        </div>
        <input 
          type="text" 
          value={dni}
          onChange={(e) => setDni(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="NATIONAL ID NUMBER"
          className="w-full pl-16 pr-4 py-4 rounded-full text-gray-800 font-semibold focus:outline-none focus:ring-4 focus:ring-blue-400 border-2 border-transparent focus:border-white shadow-inner transition-all duration-300"
        />
        {/* Hidden submit button to ensure form submission works on all devices */}
        <button type="submit" className="hidden">Submit</button>
      </form>

      <p className="font-bold mb-4">OR</p>

      <button 
        onClick={handleScan}
        disabled={loading}
        className="font-bold underline text-m tracking-wide hover:text-gray-200 transition"
      >
        {loading ? "SCANNING..." : "SCAN YOUR NATIONAL ID."}
      </button>

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20 z-[-1] overflow-hidden">
        <div className="w-full h-full bg-center bg-no-repeat opacity-50"
             style={{ backgroundImage: 'url(/eagapay_icon.png)', backgroundSize: '200%' }}>
        </div>
      </div>

      <div className={`transition-all duration-300 ${isFocused ? 'opacity-0' : 'opacity-100'}`}>
        <Footer />
      </div>
    </div>
  );
}
