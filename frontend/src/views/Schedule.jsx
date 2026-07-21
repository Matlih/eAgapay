import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import { ArrowLeftIcon } from '@heroicons/react/24/solid';

export default function Schedule() {
  const navigate = useNavigate();

  return (
    <div className="min-h-full flex flex-col bg-eagapay-bg text-white relative animate-fade-in pb-24">
      {/* Background ring logo */}
      <div className="absolute top-4 right-4 w-24 h-24 rounded-full overflow-hidden opacity-20 pointer-events-none">
         <img src="/egov_icon.png" alt="" className="w-40 h-40 object-cover absolute -top-8 -right-8 scale-150" />
      </div>

      {/* Header */}
      <div className="flex items-center gap-2 p-6 pt-8 z-10">
        <button onClick={() => navigate(-1)} className="p-2 rounded-full bg-white text-eagapay-bg hover:scale-105 active:scale-95 transition-all duration-200 shadow-md">
          <ArrowLeftIcon className="h-6 w-6" />
        </button>
        <div className="h-6 w-24 bg-left bg-no-repeat" style={{ backgroundImage: 'url(/eagapay_icon.png)', backgroundSize: '350%' }}></div>
      </div>

      {/* Banner */}
      <div className="bg-[#1f295b] w-full py-4 px-6 shadow-md shadow-black/20 z-10 mb-6 border-b border-white/10">
        <h1 className="text-xl font-bold tracking-wide">SCHEDULE<br/>APPOINTMENT</h1>
      </div>

      {/* Content */}
      <div className="flex-1 px-4 flex flex-col gap-4 max-w-md w-full mx-auto pb-8 z-10">
        
        {/* Date Picker Card */}
        <div className="bg-[#f2f2f2] text-black rounded-3xl p-5 shadow-lg transform transition-transform hover:scale-[1.02] duration-300">
          <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Choose Date</p>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              JULY 2026 <span className="text-sm font-normal">v</span>
            </h2>
            <div className="flex gap-2 text-xl font-bold tracking-widest cursor-pointer select-none">
              <span className="hover:text-eagapay-bg active:scale-90 transition-transform">&lt;</span>
              <span className="hover:text-eagapay-bg active:scale-90 transition-transform">&gt;</span>
            </div>
          </div>
          
          <div className="grid grid-cols-7 gap-y-2 text-center text-sm font-bold">
            <div className="text-xs uppercase text-gray-600 mb-1">SUN</div>
            <div className="text-xs uppercase text-gray-600 mb-1">MON</div>
            <div className="text-xs uppercase text-gray-600 mb-1">TUE</div>
            <div className="text-xs uppercase text-gray-600 mb-1">WED</div>
            <div className="text-xs uppercase text-gray-600 mb-1">THU</div>
            <div className="text-xs uppercase text-gray-600 mb-1">FRI</div>
            <div className="text-xs uppercase text-gray-600 mb-1">SAT</div>
            
            {/* Empty slots for spacing */}
            <div></div><div></div><div></div>
            {/* Days 1-31 */}
            {[...Array(31)].map((_, i) => (
              <div key={i} className="py-1 rounded-full cursor-pointer hover:bg-eagapay-bg hover:text-white transition-colors active:scale-90">
                {i + 1}
              </div>
            ))}
          </div>
        </div>

        {/* Time Picker Card */}
        <div className="bg-[#f2f2f2] text-black rounded-3xl p-5 shadow-lg transform transition-transform hover:scale-[1.02] duration-300">
          <p className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-wide">Choose Time</p>
          <div className="grid grid-cols-2 gap-3">
            {['8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 NN', '1:00 PM'].map((time) => (
              <button key={time} className="bg-[#e2e8f0] py-2 rounded-full font-bold text-sm shadow-sm hover:bg-white hover:shadow-md hover:-translate-y-0.5 active:scale-95 transition-all duration-200">
                {time}
              </button>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mt-4">
          <button onClick={() => navigate(-1)} className="flex-1 bg-[#93c5fd] text-black font-bold py-3 rounded-full shadow-md hover:bg-blue-300 hover:shadow-lg active:scale-95 transition-all duration-200">
            CANCEL
          </button>
          <button onClick={() => navigate(-1)} className="flex-1 bg-[#93c5fd] text-black font-bold py-3 rounded-full shadow-md hover:bg-blue-300 hover:shadow-lg active:scale-95 transition-all duration-200">
            SCHEDULE
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}
