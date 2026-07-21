import React from 'react';

export default function Logos({ bottomMargin = 'mb-16' }) {
  return (
    <div className={`flex flex-col items-center ${bottomMargin} w-full`}>
      {/* Top Graphic */}
      <div className="mb-8 w-36 h-36 rounded-full bg-white flex items-center justify-center shadow-lg relative">
        <img src="/egov_icon.png" alt="eGov logo" className="w-32 h-32 object-contain" />
      </div>
      
      {/* eAgapay Logo */}
      <div className="w-48 h-16 bg-center bg-no-repeat"
           style={{ backgroundImage: 'url(/eagapay_icon.png)', backgroundSize: '150%', backgroundPosition: 'center 40%' }}>
      </div>
    </div>
  );
}
