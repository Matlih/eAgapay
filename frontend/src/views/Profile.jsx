import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';

export default function Profile() {
  const navigate = useNavigate();
  
  return (
    <div className="h-full flex flex-col bg-white text-gray-800">
      <Header title="USER PROFILE" theme="light" />
      
      <div className="flex-1 flex flex-col items-center px-8 pt-12 pb-24">
        
        {/* Large Profile Picture */}
        <div className="w-40 h-40 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden border-4 border-[#1c3db8] shadow-xl mb-6">
          <svg className="w-32 h-32 text-gray-400 mt-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
          </svg>
        </div>
        
        {/* Name and ID */}
        <h2 className="text-3xl font-bold text-[#1c3db8] uppercase tracking-wider mb-2">USERNAME</h2>
        <p className="text-gray-500 font-semibold mb-12">NATIONAL ID: 1234567890</p>
        
        {/* Check Status Button */}
        <button 
          onClick={() => navigate('/status')}
          className="w-full max-w-[280px] bg-blue-800 text-white font-bold text-lg py-5 rounded-full shadow-lg hover:bg-blue-700 active:scale-95 transition-all duration-200"
        >
          CHECK STATUS
        </button>
        
        <button 
          onClick={() => navigate('/')}
          className="w-full max-w-[280px] bg-white text-red-500 font-bold text-sm py-4 rounded-full mt-4 border-2 border-red-100 hover:bg-red-50 active:scale-95 transition-all duration-200"
        >
          LOGOUT
        </button>
      </div>
    </div>
  );
}
