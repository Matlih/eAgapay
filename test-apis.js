const fs = require('fs');

const envFile = fs.readFileSync('./frontend/.env', 'utf-8');
const env = {};
envFile.split('\n').forEach(line => {
  if (line && line.includes('=')) {
    const parts = line.split('=');
    env[parts[0].trim()] = parts.slice(1).join('=').trim();
  }
});

async function testApi(name, url, method, headers) {
  try {
    const response = await fetch(url, { method, headers });
    const text = await response.text();
    let statusText = "UNKNOWN";
    if (response.status === 401 || response.status === 403 || text.toLowerCase().includes('expired') || text.toLowerCase().includes('invalid token')) {
      statusText = "❌ REJECTED (Invalid/Expired Key)";
    } else {
      statusText = "✅ ACCEPTED (Server authenticated the key)";
    }
    console.log(`\n--- ${name} ---`);
    console.log(`Status: ${response.status} -> ${statusText}`);
    console.log(`Raw Response: ${text.substring(0, 150).replace(/\n/g, '')}`);
  } catch (e) {
    console.log(`\n--- ${name} ---`);
    console.log(`❌ FAILED TO CONNECT: ${e.message}`);
  }
}

async function run() {
  await testApi('eGov AI', `${env.VITE_EGOV_AI_BASE}/api/v1/egov/integration/document_extractor/generate`, 'POST', {
    'Authorization': `Bearer ${env.VITE_EGOV_AI_TOKEN}`,
    'access-code': env.VITE_EGOV_AI_TOKEN
  });
  
  await testApi('Liveness', `${env.VITE_LIVENESS_BASE}/v1/liveness/session`, 'POST', {
    'x-api-key': env.VITE_LIVENESS_API_KEY
  });
  
  await testApi('eVerify', `${env.VITE_EVERIFY_BASE}/api/v1/everify`, 'GET', {
    'Authorization': `Bearer ${env.VITE_EVERIFY_TOKEN}`
  });
  
  await testApi('eMessage', `${env.VITE_EMESSAGE_BASE}/messaging/v1/sms/push`, 'POST', {
    'X-EMESSAGE-Auth': env.VITE_EMESSAGE_API_KEY
  });

  await testApi('eGov SSO', `${env.VITE_SSO_BASE}/api/partner/sso_authentication`, 'POST', {
    'partner-code': env.VITE_SSO_PARTNER_CODE,
    'partner-secret': env.VITE_SSO_PARTNER_SECRET
  });

  await testApi('Compass', `${env.VITE_BDM_COMPASS_BASE}/api/v1/records/saaodb`, 'GET', {
    'x-api-key': env.VITE_BDM_COMPASS_API_KEY
  });
}

run();
