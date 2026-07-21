import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="h-full flex flex-col bg-white text-gray-800">
      <Header />
      
      <div className="px-4 flex-1 overflow-y-auto pb-24">
        {/* Search */}
        <div className="relative mb-6">
          <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
            <svg className="w-5 h-5 text-gray-800 font-bold" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
          </div>
          <input 
            type="text" 
            placeholder="SEARCH SERVICES"
            className="w-full pl-12 pr-10 py-3 rounded-lg border border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm font-semibold"
          />
          <button className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-500 hover:text-gray-800">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        <h2 className="font-bold text-gray-600 text-sm mb-4">ACCESS MEDICAL ASSISTANCE</h2>

        <div className="grid grid-cols-2 gap-4">
          {/* Left Column */}
          <div className="flex flex-col gap-4">
            {/* Card 1 */}
            <div className="bg-[#a2b5d4] rounded-2xl p-4 shadow-sm relative overflow-hidden h-32 flex flex-col justify-between">
              <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none"></div>
              <h3 className="font-bold text-eagapay-blue text-[10px] tracking-wide relative z-10">LEGISLATIVE BRANCH</h3>
              <div className="flex justify-between items-end relative z-10">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-gray-100 rounded-full border-2 border-gray-400 mb-1 flex items-center justify-center">
                    <span className="text-[8px] text-center font-bold">SEAL</span>
                  </div>
                  <span className="text-[7px] font-semibold">OFFICE OF THE PRESIDENT</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-gray-100 rounded-full border-2 border-gray-400 mb-1 flex items-center justify-center">
                    <span className="text-[8px] text-center font-bold">SEAL</span>
                  </div>
                  <span className="text-[7px] font-semibold">OFFICE OF THE VICE PRESIDENT</span>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-[#a2b5d4] rounded-2xl p-4 shadow-sm relative overflow-hidden h-32 flex flex-col justify-between">
              <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none"></div>
              <h3 className="font-bold text-eagapay-blue text-[10px] tracking-wide relative z-10 w-24">STATE CORP AND INSURANCE SYSTEM</h3>
              <div className="flex justify-around items-end relative z-10">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center p-2 mb-1">
                     <div className="w-8 h-8 rounded-full border-4 border-eagapay-blue flex items-center justify-center overflow-hidden">
                       <div className="h-[2px] w-12 bg-eagapay-blue -rotate-45 mb-2"></div>
                       <div className="h-[2px] w-12 bg-eagapay-blue -rotate-45"></div>
                     </div>
                  </div>
                  <span className="text-[8px] font-bold">SSS</span>
                </div>
                <div className="flex flex-col items-center">
                   <div className="w-10 h-12 flex items-center justify-center mb-1 text-eagapay-red font-bold text-2xl">
                     P
                   </div>
                  <span className="text-[8px] font-bold">PAGCOR</span>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-[#a2b5d4] rounded-2xl p-4 shadow-sm relative overflow-hidden h-32 flex flex-col justify-between">
              <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none"></div>
              <h3 className="font-bold text-eagapay-blue text-[10px] tracking-wide relative z-10">LOCAL GOVERNMENT UNIT(LGU)</h3>
              <div className="flex justify-center items-end relative z-10 mb-2">
                 <svg className="w-16 h-16 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6"></path>
                 </svg>
              </div>
            </div>
          </div>

          {/* Right Column (Malasakit) */}
          <div className="bg-[#8b9fc4] rounded-2xl p-4 shadow-sm relative overflow-hidden flex flex-col items-center py-6 gap-6 h-full text-center">
            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none"></div>
            
            <h3 className="font-bold text-eagapay-blue text-[10px] tracking-wide relative z-10 w-full mb-2">MALASAKIT CENTER AGENCIES</h3>
            
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-10 h-10 bg-red-600 border-b-4 border-blue-700 flex items-center justify-center text-white font-bold text-xs mb-1">
                <div className="w-6 h-4 bg-white rounded-b-full"></div>
              </div>
              <span className="font-bold text-eagapay-blue text-[10px]">DSWD</span>
              <span className="text-[6px] font-semibold mt-1">DEPARTMENT OF SOCIAL<br/>WELFARE AND DEVELOPMENT</span>
            </div>

            <div className="relative z-10 flex flex-col items-center">
              <div className="w-10 h-10 rounded-full border-4 border-transparent border-t-yellow-400 border-r-blue-600 border-b-red-600 border-l-blue-400 mb-1"></div>
              <span className="text-[6px] font-semibold mt-1">PHILIPPINE CHARITY<br/>SWEEPSTAKES OFFICES</span>
            </div>

            <div className="relative z-10 flex flex-col items-center">
               <div className="w-12 h-12 bg-white rounded-full border border-gray-400 flex items-center justify-center p-1 mb-1">
                  <span className="text-[8px] font-bold">DOH</span>
               </div>
               <span className="text-[6px] font-semibold mt-1">DEPARTMENT OF HEALTH</span>
            </div>

            <div className="relative z-10 flex flex-col items-center">
               <div className="flex gap-1 items-end mb-1">
                 <div className="w-2 h-4 bg-yellow-400 rounded-full"></div>
                 <div className="w-2 h-6 bg-green-500 rounded-full"></div>
               </div>
               <span className="font-bold text-gray-800 text-[10px]">PhilHealth</span>
               <span className="text-[5px] font-semibold mt-1">PHILIPPINE HEALTH INSURANCE<br/>CORPORATION</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-16 left-0 right-0 px-8 flex gap-4">
         <button 
          onClick={() => navigate('/requirements')}
          className="flex-1 bg-blue-800 text-white font-bold text-lg py-4 rounded-full shadow-xl hover:bg-blue-700 transition"
        >
          APPLY
        </button>
         <button 
          onClick={() => navigate('/status')}
          className="flex-1 bg-white text-blue-800 font-bold text-lg py-4 rounded-full shadow-xl border-2 border-blue-800 hover:bg-gray-100 transition"
        >
          STATUS
        </button>
      </div>

      {/* Footer Branding */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-between items-end px-4 opacity-50">
         <div className="w-24 h-8 bg-left bg-no-repeat"
              style={{ backgroundImage: 'url(/eagapay_icon.png)', backgroundSize: '400%', backgroundPosition: 'left center' }}>
         </div>
         <div className="flex gap-2">
           <img src="/bagong_pilipinas.png" alt="Bagong Pilipinas" className="h-8" />
           <img src="/egov_icon.png" alt="eGov" className="h-8" />
         </div>
      </div>
    </div>
  );
}
