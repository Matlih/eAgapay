import React from 'react';
import { ArrowLeftIcon } from '@heroicons/react/24/solid';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';

export default function Header({ title, theme = 'light' }) {
  const navigate = useNavigate();
  const { profile } = useUser();

  const isDark = theme === 'dark';
  const btnClass = isDark ? "bg-[#93c5fd] text-[#1c3db8]" : "bg-[#1c3db8] text-white";
  const textClass = isDark ? "text-white" : "text-gray-800";
  const subTextClass = isDark ? "text-blue-100" : "text-gray-600";

  return (
    <div className="w-full pt-6 pb-2 px-4 flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <button onClick={() => navigate(-1)} className={`p-2 rounded-full shadow-md hover:scale-105 active:scale-95 transition-transform ${btnClass}`}>
          <ArrowLeftIcon className="h-6 w-6" />
        </button>
        
        <button onClick={() => navigate('/profile')} className="flex items-center gap-3 hover:scale-105 active:scale-95 transition-transform">
          <div className="text-right text-xs">
            {profile.loading ? (
              <div className="animate-pulse bg-gray-300 h-4 w-20 rounded mb-1"></div>
            ) : (
              <p className={`font-semibold uppercase ${textClass}`}>Hi, {profile.fullName}</p>
            )}
            <p className={`${subTextClass}`}>ID:{profile.egovId}</p>
          </div>
          <div className="w-12 h-12 bg-gray-200 rounded flex items-center justify-center overflow-hidden border-2 border-gray-300">
             {profile.photoUrl ? (
               <img src={profile.photoUrl} alt="Profile" className="w-full h-full object-cover" />
             ) : (
               <svg className="w-10 h-10 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                 <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
               </svg>
             )}
          </div>
        </button>
      </div>
      
      <div className="mb-2 w-32 h-10 bg-left bg-no-repeat"
           style={{ backgroundImage: 'url(/eagapay_icon.png)', backgroundSize: '350%', backgroundPosition: 'left center' }}>
      </div>

      {title && (
        <h1 className={`text-2xl font-bold text-center mt-2 uppercase tracking-wide ${isDark ? 'text-white' : 'text-gray-800'}`}>
          {title}
        </h1>
      )}
    </div>
  );
}
