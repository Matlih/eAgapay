import React from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import { ArrowLeftIcon } from '@heroicons/react/24/solid';
import Logos from '../components/Logos';

export default function ScanFace() {
  const navigate = useNavigate();

  return (
    <div className="h-full flex flex-col items-center pt-16 px-8 relative">
      {/* Back Button */}
      <div className="absolute top-8 left-6 z-20">
        <button onClick={() => navigate(-1)} className="p-2 rounded-full bg-white text-[#1c3db8] hover:scale-105 active:scale-95 transition-transform shadow-md">
          <ArrowLeftIcon className="h-6 w-6" />
        </button>
      </div>

      <Logos bottomMargin="mb-6" />

      {/* Scanner Box */}
      <div 
        className="relative w-64 h-64 border-2 border-white/20 bg-black/10 rounded-2xl flex items-center justify-center p-2 mb-6 overflow-hidden shadow-inner backdrop-blur-sm cursor-pointer transition-transform hover:scale-[1.02] duration-300"
        onClick={() => navigate('/face-auth')}
      >
        
        {/* 3x3 Grid Lines */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-0 w-full h-px bg-white/20 shadow-[0_0_2px_rgba(255,255,255,0.1)]"></div>
          <div className="absolute top-2/3 left-0 w-full h-px bg-white/20 shadow-[0_0_2px_rgba(255,255,255,0.1)]"></div>
          <div className="absolute left-1/3 top-0 w-px h-full bg-white/20 shadow-[0_0_2px_rgba(255,255,255,0.1)]"></div>
          <div className="absolute left-2/3 top-0 w-px h-full bg-white/20 shadow-[0_0_2px_rgba(255,255,255,0.1)]"></div>
        </div>
        
        {/* Corner Guides */}
        <div className="absolute top-0 left-0 w-10 h-10 border-t-4 border-l-4 border-white/80 rounded-tl-2xl m-1 transition-opacity"></div>
        <div className="absolute top-0 right-0 w-10 h-10 border-t-4 border-r-4 border-white/80 rounded-tr-2xl m-1 transition-opacity"></div>
        <div className="absolute bottom-0 left-0 w-10 h-10 border-b-4 border-l-4 border-white/80 rounded-bl-2xl m-1 transition-opacity"></div>
        <div className="absolute bottom-0 right-0 w-10 h-10 border-b-4 border-r-4 border-white/80 rounded-br-2xl m-1 transition-opacity"></div>

        {/* Smooth Animated Scanner Line */}
        <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-transparent via-green-400 to-transparent shadow-[0_0_15px_#4ade80] animate-[scan_2.5s_ease-in-out_infinite] opacity-80"></div>
        {/* Scanner Glow */}
        <div className="absolute top-0 w-full h-12 bg-gradient-to-b from-green-400/20 to-transparent animate-[scan_2.5s_ease-in-out_infinite] blur-md mix-blend-screen"></div>
      </div>

      {/* Action Button */}
      <div className="mt-4 z-10 pb-20">
        <button 
          onClick={() => navigate('/face-auth')}
          className="w-16 h-16 rounded-full bg-white/30 border-4 border-white flex items-center justify-center shadow-lg hover:bg-white/50 transition"
        >
          <div className="w-10 h-10 rounded-full bg-eagapay-light-blue/80"></div>
        </button>
      </div>

      <Footer />
    </div>
  );
}
