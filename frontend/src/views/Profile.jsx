import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { useUser } from '../contexts/UserContext';

export default function Profile() {
  const navigate = useNavigate();
  const { profile } = useUser();
  
  return (
    <div className="h-full flex flex-col bg-white text-gray-800">
      <Header title="USER PROFILE" theme="light" />
      
      <div className="flex-1 flex flex-col items-center px-8 pt-12 pb-24">
        
        {/* Large Profile Picture */}
        <div className="w-40 h-40 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden border-4 border-[#1c3db8] shadow-xl mb-6 relative">
          {profile.photoUrl ? (
            <img src={profile.photoUrl} alt="Profile" className="w-full h-full object-cover" />
          ) : (
            <svg className="w-32 h-32 text-gray-400 mt-6" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
          )}
        </div>
        
        {/* Name, ID, and DOB */}
        {profile.loading ? (
          <div className="flex flex-col items-center w-full">
            <div className="animate-pulse bg-gray-300 h-8 w-3/4 rounded mb-4"></div>
            <div className="animate-pulse bg-gray-200 h-4 w-1/2 rounded mb-2"></div>
            <div className="animate-pulse bg-gray-200 h-4 w-1/2 rounded mb-8"></div>
          </div>
        ) : (
          <>
            <h2 className="text-2xl text-center font-bold text-[#1c3db8] uppercase tracking-wider mb-2">
              {profile.firstName} {profile.lastName}
            </h2>
            <p className="text-gray-500 font-semibold mb-1 text-sm tracking-wide">NATIONAL ID: <span className="text-gray-800">{profile.egovId}</span></p>
            <p className="text-gray-500 font-semibold mb-8 text-sm tracking-wide">DATE OF BIRTH: <span className="text-gray-800">{profile.birthDate}</span></p>
          </>
        )}
        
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
