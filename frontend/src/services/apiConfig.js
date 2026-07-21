// Configuration file for eGovHackathon APIs.
// In a real production environment, these secrets would be hidden behind a Node.js proxy,
// but for a Hackathon MVP frontend-only demo, we store them in env/config.

export const API_CONFIG = {
  // Base URLs
  EGOV_AI_BASE: import.meta.env.VITE_EGOV_AI_BASE,
  LIVENESS_BASE: import.meta.env.VITE_LIVENESS_BASE,
  EVERIFY_BASE: import.meta.env.VITE_EVERIFY_BASE,
  SSO_BASE: import.meta.env.VITE_SSO_BASE,
  EMESSAGE_BASE: import.meta.env.VITE_EMESSAGE_BASE,
  BDM_COMPASS_BASE: import.meta.env.VITE_BDM_COMPASS_BASE,

  // Tokens/Keys
  EGOV_AI_TOKEN: import.meta.env.VITE_EGOV_AI_TOKEN,
  LIVENESS_API_KEY: import.meta.env.VITE_LIVENESS_API_KEY,
  EVERIFY_TOKEN: import.meta.env.VITE_EVERIFY_TOKEN,
  EMESSAGE_API_KEY: import.meta.env.VITE_EMESSAGE_API_KEY,
  BDM_COMPASS_API_KEY: import.meta.env.VITE_BDM_COMPASS_API_KEY,
  SSO_PARTNER_CODE: import.meta.env.VITE_SSO_PARTNER_CODE,
  SSO_PARTNER_SECRET: import.meta.env.VITE_SSO_PARTNER_SECRET,
};
