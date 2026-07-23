import { API_CONFIG } from './apiConfig';

export const eGovApiService = {
  // 1. eGovAI Document Extractor
  extractDocumentData: async (imageFile) => {
    if (!API_CONFIG.EGOV_AI_TOKEN) {
      console.log("MOCK MODE: extractDocumentData");
      return new Promise(resolve => setTimeout(() => resolve({
        documentNumber: "7823-1092-4451-8890",
        documentType: "National ID",
        confidence: 0.99
      }), 1500));
    }

    let fileBlob = imageFile;
    if (typeof imageFile === 'string' && imageFile.startsWith('data:')) {
      const byteString = atob(imageFile.split(',')[1]);
      const mimeString = imageFile.split(',')[0].split(':')[1].split(';')[0];
      const ab = new ArrayBuffer(byteString.length);
      const ia = new Uint8Array(ab);
      for (let i = 0; i < byteString.length; i++) {
        ia[i] = byteString.charCodeAt(i);
      }
      fileBlob = new Blob([ab], { type: mimeString });
    } else if (typeof imageFile === 'string' && (imageFile.startsWith('blob:') || imageFile.startsWith('http') || imageFile.startsWith('capacitor:'))) {
      const res = await fetch(imageFile);
      fileBlob = await res.blob();
    }

    const formData = new FormData();
    formData.append('file', fileBlob, 'document.jpg');

    const response = await fetch(`${API_CONFIG.EGOV_AI_BASE}/api/v1/egov/integration/document_extractor/generate`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_CONFIG.EGOV_AI_TOKEN}`,
        'access-code': API_CONFIG.EGOV_AI_TOKEN,
        'x-access-code': API_CONFIG.EGOV_AI_TOKEN,
        'x-api-key': API_CONFIG.EGOV_AI_TOKEN
      },
      body: formData
    });
    
    if (!response.ok) {
      let errText = "Unknown API Error";
      try { errText = await response.text(); } catch(e) {}
      throw new Error(`API ${response.status}: ${errText.substring(0, 50)}`);
    }
    
    return await response.json();
  },

  // 2. Face Liveness
  createLivenessSession: async (callbackUrl) => {
    const response = await fetch(`${API_CONFIG.LIVENESS_BASE}/v1/liveness/session`, {
      method: 'POST',
      headers: {
        'x-api-key': API_CONFIG.LIVENESS_API_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        action: 'redirect',
        callback_url: callbackUrl,
        delay: 3000
      })
    });
    if (!response.ok) throw new Error('Create Liveness Session failed');
    return await response.json();
  },

  getLivenessResult: async (sessionToken) => {
    const response = await fetch(`${API_CONFIG.LIVENESS_BASE}/v1/liveness/result/${sessionToken}`, {
      method: 'GET',
      headers: {
        'x-api-key': API_CONFIG.LIVENESS_API_KEY
      }
    });
    if (!response.ok) throw new Error('Get Liveness Result failed');
    return await response.json();
  },

  // 3. eVerify NIDAS
  verifyPersonalInfo: async (demographics) => {
    if (!API_CONFIG.EVERIFY_TOKEN) {
      console.log("MOCK MODE: verifyPersonalInfo");
      return new Promise(resolve => setTimeout(() => resolve({
        status: "MATCH",
        confidence_score: 0.98,
        message: "Liveness and demographic data matched."
      }), 2000));
    }

    const response = await fetch(`${API_CONFIG.EVERIFY_BASE}/api/query`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_CONFIG.EVERIFY_TOKEN}`,
        'Content-Type': 'application/json' 
      },
      body: JSON.stringify({
        first_name: demographics.firstName,
        middle_name: demographics.middleName || '',
        last_name: demographics.lastName,
        suffix: demographics.suffix || '',
        birth_date: demographics.birthDate,
        face_liveness_session_id: demographics.livenessSessionId
      })
    });
    if (!response.ok) throw new Error('eVerify Personal Info failed');
    return await response.json();
  },

  // 4. EGOVph SSO
  generateSsoToken: async (exchangeCode) => {
    const response = await fetch(`${API_CONFIG.SSO_BASE}/api/token`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        exchange_code: exchangeCode,
        scope: 'SSO_AUTHENTICATION',
        partner_code: API_CONFIG.SSO_PARTNER_CODE,
        partner_secret: API_CONFIG.SSO_PARTNER_SECRET
      })
    });
    if (!response.ok) throw new Error('SSO Token Generation failed');
    return await response.json();
  },

  getSsoProfile: async (accessToken) => {
    if (!API_CONFIG.SSO_PARTNER_SECRET) {
      console.log("MOCK MODE: getSsoProfile");
      return new Promise(resolve => setTimeout(() => resolve({
        citizen: {
          firstName: "Montazar",
          middleName: "Lim",
          lastName: "Matlih",
          birthDate: "2007-06-19",
          egovId: "EG-7823-1092-4451",
          photoUrl: "/matlih.jpg",
          mobileNumber: "+639765744163"
        }
      }), 500));
    }

    const response = await fetch(`${API_CONFIG.SSO_BASE}/api/partner/sso_authentication`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`
      }
    });
    if (!response.ok) throw new Error('SSO Profile fetch failed');
    return await response.json();
  },

  // 5. eMessage
  sendSmsPush: async (mobileNumber, messageText) => {
    if (!API_CONFIG.EMESSAGE_API_KEY) {
      console.log(`MOCK MODE: sendSmsPush to ${mobileNumber} - ${messageText}`);
      return new Promise(resolve => setTimeout(() => resolve({ success: true, mock: true }), 500));
    }

    const response = await fetch(`${API_CONFIG.EMESSAGE_BASE}/messaging/v1/sms/push`, {
      method: 'POST',
      headers: {
        'X-EMESSAGE-Auth': API_CONFIG.EMESSAGE_API_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        number: mobileNumber,
        message: messageText
      })
    });
    if (!response.ok) throw new Error('Push SMS failed');
    return await response.json();
  },

  // 6. BDM Compass
  getSaaodbDashboard: async (reportYear = 2026, sheetScope = 'summary') => {
    if (!API_CONFIG.BDM_COMPASS_API_KEY) {
      console.log("MOCK MODE: getSaaodbDashboard");
      return new Promise(resolve => setTimeout(() => resolve({
        cascade: {
          totalAvailable: 1542000000 // 1.54 Billion Mock Budget
        }
      }), 800));
    }

    const response = await fetch(`${API_CONFIG.BDM_COMPASS_BASE}/api/v1/records/saaodb/dashboard?reportYear=${reportYear}&sheetScope=${sheetScope}`, {
      method: 'GET',
      headers: {
        'X-API-Key': API_CONFIG.BDM_COMPASS_API_KEY
      }
    });
    if (!response.ok) throw new Error('Get SAAODB Dashboard failed');
    return await response.json();
  },

  getNcaRecords: async (budgetYear = 2026, filters = {}) => {
    if (!API_CONFIG.BDM_COMPASS_API_KEY) {
      console.log("MOCK MODE: getNcaRecords");
      return new Promise(resolve => setTimeout(() => resolve({
        data: [
          { agency: "DSWD", amount: 5000000, status: "RELEASED" },
          { agency: "DOH", amount: 2500000, status: "RELEASED" }
        ]
      }), 500));
    }

    let url = `${API_CONFIG.BDM_COMPASS_BASE}/api/v1/records/nca?budgetYear=${budgetYear}`;
    if (filters.deptCode) url += `&deptCode=${filters.deptCode}`;
    if (filters.agencyCode) url += `&agencyCode=${filters.agencyCode}`;
    if (filters.page) url += `&page=${filters.page}`;
    if (filters.limit) url += `&limit=${filters.limit}`;

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'X-API-Key': API_CONFIG.BDM_COMPASS_API_KEY
      }
    });
    if (!response.ok) throw new Error('Get NCA Records failed');
    return await response.json();
  }
};
