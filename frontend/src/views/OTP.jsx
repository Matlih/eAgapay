import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import { ArrowLeftIcon } from '@heroicons/react/24/solid';
import Logos from '../components/Logos';

export default function OTP() {
  const navigate = useNavigate();
  const inputs = useRef([]);

  const handleChange = (e, index) => {
    if (e.target.value.length === 1 && index < 5) {
      inputs.current[index + 1].focus();
    }
  };

  return (
    <div className="h-full flex flex-col items-center pt-16 px-6 relative">
      {/* Back Button */}
      <div className="absolute top-8 left-6 z-20">
        <button onClick={() => navigate(-1)} className="p-2 rounded-full bg-white text-[#1c3db8] hover:scale-105 active:scale-95 transition-transform shadow-md">
          <ArrowLeftIcon className="h-6 w-6" />
        </button>
      </div>

      <Logos bottomMargin="mb-6" />

      <p className="mb-6 text-sm">Enter the OTP sent in your SMS.</p>

      {/* OTP Inputs */}
      <div className="flex gap-2 mb-8">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="relative">
             <input 
              ref={el => inputs.current[i] = el}
              type="text" 
              maxLength="1"
              onChange={(e) => handleChange(e, i)}
              className="w-12 h-16 bg-white rounded-xl text-center text-2xl font-bold text-gray-800 focus:outline-none focus:ring-4 focus:ring-blue-400 shadow-md pb-3"
            />
            {/* Underscore indicator */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-6 h-1 bg-gray-800 rounded-full pointer-events-none"></div>
          </div>
        ))}
      </div>

      <p className="mb-10 text-sm">
        Didn't get the code? <button className="text-gray-300 font-semibold hover:text-white transition">Resend Code.</button>
      </p>

      <button 
        onClick={() => navigate('/dashboard')}
        className="w-full max-w-[250px] bg-eagapay-light-blue text-white font-bold text-xl py-4 rounded-full shadow-lg hover:brightness-110 transition tracking-wider"
      >
        SUBMIT
      </button>

      <Footer />
    </div>
  );
}
