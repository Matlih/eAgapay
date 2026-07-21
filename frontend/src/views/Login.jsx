import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import Logos from '../components/Logos';
import { onDeviceMlService } from '../services/onDeviceMl';
import { eGovApiService } from '../services/egovApi';

export default function Login() {
  const navigate = useNavigate();
  const [dni, setDni] = useState('');
  const [loading, setLoading] = useState(false);

  const handleScan = async () => {
    setLoading(true);
    try {
      const imageUri = await onDeviceMlService.scanDocumentNative();
      if (imageUri) {
        const result = await eGovApiService.extractDocumentData(imageUri);
        const extractedDni = result.documentNumber || "1234-5678-9012"; 
        setDni(extractedDni);
        setTimeout(() => navigate('/face-auth', { state: { dni: extractedDni } }), 1000);
      }
    } catch (err) {
      console.error("Scan failed", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col items-center pt-20 px-8 relative">
      <Logos bottomMargin="mb-16" />

      {/* Input Field */}
      <form 
        onSubmit={(e) => { e.preventDefault(); navigate('/face-auth'); }}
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
          placeholder="NATIONAL ID NUMBER"
          className="w-full pl-16 pr-4 py-4 rounded-full text-gray-800 font-semibold focus:outline-none focus:ring-4 focus:ring-blue-400 border-2 border-transparent focus:border-white shadow-inner"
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

      <Footer />
    </div>
  );
}
