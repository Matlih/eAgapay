import React from 'react';
import Header from '../components/Header';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';

export default function Requirements() {
  const navigate = useNavigate();
  const reqs = [
    { title: "GOVERNMENT ID", status: "PENDING" },
    { title: "BARANGAY CERTIFICATE OF INDIGENCY", status: "PENDING" },
    { title: "MEDICAL CERTIFICATE OR ABSTRACT", status: "PENDING" },
    { title: "STATEMENT OF ACCOUNT / HOSPITAL BILL", status: "PENDING" }
  ];

  return (
    <div className="h-full flex flex-col bg-white relative">
      <div className="bg-eagapay-bg rounded-b-[40px] pb-6">
        <Header title="LIST OF REQUIREMENTS" theme="dark" />
      </div>
      
      <div className="flex-1 overflow-y-auto px-6 py-6 pb-32 flex flex-col gap-4">
        {reqs.map((req, index) => (
          <div key={index} className="bg-gray-200/80 rounded-2xl p-4 shadow-sm border-l-4 border-blue-400 flex flex-col relative overflow-hidden">
            <h3 className="font-bold text-green-400 text-sm uppercase tracking-wide w-3/4">{req.title}</h3>
            <p className="text-red-500 font-bold text-[10px] mt-1">STATUS: {req.status}</p>
            
            <button className="absolute bottom-3 right-3 bg-blue-800 text-white font-bold text-xs py-1.5 px-6 rounded-full hover:bg-blue-700 transition">
              SUBMIT
            </button>
          </div>
        ))}
      </div>

      {/* Action Button (FAB) */}
      <button 
        className="absolute bottom-16 left-1/2 -translate-x-1/2 w-16 h-16 bg-[#1c3db8] rounded-full flex items-center justify-center shadow-xl shadow-[#1c3db8]/40 border-4 border-eagapay-bg hover:scale-105 active:scale-95 transition z-20"
        onClick={() => navigate('/schedule')}
      >
        <Plus size={36} color="white" />
      </button>

      {/* Bottom Footer shape */}
      <div className="absolute bottom-0 w-full h-24 bg-eagapay-bg rounded-t-[50%] flex items-end justify-between p-4 pb-2 z-10">
         <div className="w-20 h-6 opacity-60 ml-4 mb-2 bg-left bg-no-repeat"
              style={{ backgroundImage: 'url(/eagapay_icon.png)', backgroundSize: '400%', backgroundPosition: 'left center' }}>
         </div>
         <div className="flex gap-2 opacity-60 mr-4 mb-2">
           <img src="/bagong_pilipinas.png" alt="Bagong Pilipinas" className="h-8" />
           <img src="/egov_icon.png" alt="eGov" className="h-8" />
         </div>
      </div>
    </div>
  );
}
