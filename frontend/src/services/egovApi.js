import { API_CONFIG } from './apiConfig';

export const eGovApiService = {
  // 1. eGovAI Document Extractor
  extractDocumentData: async (imageFile) => {
    const formData = new FormData();
    formData.append('file', imageFile);

    const response = await fetch(`${API_CONFIG.EGOV_AI_BASE}/api/v1/egov/integration/document_extractor/generate`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_CONFIG.EGOV_AI_TOKEN}`
      },
      body: formData
    });
    if (!response.ok) throw new Error('Document Extractor API failed');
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
    const response = await fetch(`${API_CONFIG.EVERIFY_BASE}/api/query`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_CONFIG.EVERIFY_TOKEN}`,
        'Content-Type': 'application/json' // Assuming JSON body based on spec
      },
      body: JSON.stringify({
        first_name: demographics.firstName,
        middle_name: demographics.middleName || '',
        last_name: demographics.lastName,
        suffix: demographics.suffix || '',
        birth_date: demographics.birthDate, // YYYY-MM-DD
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
    const response = await fetch(`${API_CONFIG.SSO_BASE}/api/partner/sso_authentication`, {
      method: 'POST', // Spec screenshot shows POST
      headers: {
        'Authorization': `Bearer ${accessToken}`
      }
    });
    if (!response.ok) throw new Error('SSO Profile fetch failed');
    return await response.json();
  },

  // 5. eMessage
  sendSmsPush: async (mobileNumber, messageText) => {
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
