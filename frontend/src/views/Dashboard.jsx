import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { eGovApiService } from '../services/egovApi';
import overlapData from '../data/requirementsOverlap.json';

const AGENCIES = [
  { id: 'dswd', name: 'DSWD', full: 'Department of Social Welfare', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Seal_of_the_Department_of_Social_Welfare_and_Development.svg' },
  { id: 'pcso', name: 'PCSO', full: 'Philippine Charity Sweepstakes', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Philippine_Charity_Sweepstakes_Office_(PCSO).svg' },
  { id: 'doh', name: 'DOH', full: 'Department of Health', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Department_of_Health_(DOH)_PHL.svg' },
  { id: 'philhealth', name: 'PhilHealth', full: 'Health Insurance Corp', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Philippine_Health_Insurance_Corporation_(PhilHealth).svg' },
  { id: 'sss', name: 'SSS', full: 'Social Security System', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Social_Security_System_(SSS).svg' },
  { id: 'pagcor', name: 'PAGCOR', full: 'Amusement and Gaming Corp', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/PAGCOR_logo_(2023).svg' }
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [budget, setBudget] = useState(null);
  const [selected, setSelected] = useState([]);

  useEffect(() => {
    eGovApiService.getSaaodbDashboard(2026, 'summary')
      .then(res => setBudget(res.cascade?.totalAvailable))
      .catch(console.error);
  }, []);

  const toggleAgency = (id) => {
    setSelected(prev => prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]);
  };

  const getRecommendedAgencies = () => {
    if (selected.length === 0) return [];
    
    // 1. Get all requirements needed for currently selected agencies
    const currentReqs = new Set();
    selected.forEach(agencyId => {
      const reqs = overlapData.agencyMap[agencyId] || [];
      reqs.forEach(r => currentReqs.add(r));
    });

    let bestScore = 0;
    let recommended = [];

    // 2. Score unselected agencies based on how many of their reqs are already covered
    AGENCIES.forEach(agency => {
      if (selected.includes(agency.id)) return; 

      const agencyReqs = overlapData.agencyMap[agency.id] || [];
      if (agencyReqs.length === 0) return;

      let overlapCount = 0;
      agencyReqs.forEach(r => {
        if (currentReqs.has(r)) overlapCount++;
      });

      const score = overlapCount / agencyReqs.length;

      if (score > bestScore && score > 0) {
        bestScore = score;
        recommended = [agency.id];
      } else if (score === bestScore && score > 0) {
        recommended.push(agency.id);
      }
    });

    return recommended;
  };

  const recommendedAgencies = getRecommendedAgencies();

  const handleApply = () => {
    if (selected.length > 0) {
      navigate('/requirements', { state: { selectedAgencies: selected } });
    }
  };

  return (
    <div className="h-full flex flex-col bg-white text-gray-800">
      <Header />
      
      <div className="px-4 flex-1 overflow-y-auto pb-32 pt-2">
        {/* Live Budget Tracker */}
        <div className="bg-blue-50 border-l-4 border-blue-600 p-4 mb-6 rounded-r-lg shadow-sm">
          <p className="text-xs text-gray-600 font-bold uppercase tracking-wider">National Budget (Live)</p>
          <p className="text-xl font-extrabold text-blue-800 mt-1">
            {budget ? `₱${(budget/1000000000).toFixed(2)} Billion` : 'Loading...'}
          </p>
          <p className="text-[10px] text-gray-500 mt-1">Sourced from BDM Compass API</p>
        </div>

        <h2 className="font-bold text-gray-600 text-sm mb-4 uppercase">Select Agencies to Apply</h2>

        <div className="grid grid-cols-2 gap-3">
          {AGENCIES.map(agency => {
            const isSelected = selected.includes(agency.id);
            const isRecommended = recommendedAgencies.includes(agency.id);
            
            return (
              <div 
                key={agency.id}
                onClick={() => toggleAgency(agency.id)}
                className={`rounded-2xl p-4 shadow-sm flex flex-col items-center text-center justify-center gap-2 relative overflow-hidden transition-all duration-200 cursor-pointer border-2 ${
                  isSelected ? 'bg-blue-50 border-blue-600 ring-2 ring-blue-200' : 
                  isRecommended ? 'bg-yellow-50 border-yellow-400 hover:bg-yellow-100' : 'bg-gray-50 border-transparent hover:bg-gray-100'
                }`}
              >
                {/* Recommendation Badge */}
                {isRecommended && !isSelected && (
                  <div className="absolute top-0 right-0 bg-yellow-400 text-[8px] font-bold px-2 py-1 rounded-bl-lg shadow-sm text-yellow-900 tracking-wider">
                    RECOMMENDED
                  </div>
                )}

                {/* Selection Checkmark */}
                {isSelected && (
                  <div className="absolute top-2 right-2 text-blue-600">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
                
                <img src={agency.img} alt={agency.name} className="w-12 h-12 object-contain" />
                <div>
                  <h3 className={`font-bold text-sm ${isSelected ? 'text-blue-800' : 'text-gray-700'}`}>{agency.name}</h3>
                  <p className="text-[8px] font-semibold text-gray-500 leading-tight mt-1">{agency.full}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="absolute bottom-16 left-0 right-0 px-8 flex gap-4 bg-gradient-to-t from-white via-white to-transparent pt-6 pb-2">
         <button 
          onClick={handleApply}
          disabled={selected.length === 0}
          className={`flex-1 font-bold text-lg py-4 rounded-full shadow-xl transition ${
            selected.length > 0 ? 'bg-blue-800 text-white hover:bg-blue-700' : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {selected.length > 0 ? `APPLY TO ${selected.length}` : 'APPLY'}
        </button>
         <button 
          onClick={() => navigate('/status')}
          className="flex-1 bg-white text-blue-800 font-bold text-lg py-4 rounded-full shadow-xl border-2 border-blue-800 hover:bg-gray-100 transition"
        >
          STATUS
        </button>
      </div>

      <div className="absolute bottom-4 left-0 right-0 flex justify-between items-end px-4 opacity-50 bg-white pointer-events-none">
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
