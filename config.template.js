/**
 * CONFIGURATION TEMPLATE
 * ======================
 * Copy this file to config.js and fill in your values.
 * config.js is excluded from .gitignore
 */

const CONFIG = {
  // REQUIRED: Google OAuth Client ID
  // Get it from: https://console.cloud.google.com/apis/credentials
  // 1. Create OAuth 2.0 Client ID (Chrome Extension type)
  // 2. Copy the Client ID here
  // 3. Add your extension ID to "Authorized JavaScript origins" as: chrome-extension://YOUR_EXTENSION_ID
  GOOGLE_CLIENT_ID: "YOUR_CHROME_EXTENSION_CLIENT_ID.apps.googleusercontent.com",

  // OPTIONAL: Google Apps Script Web App URL for global statistics
  // Create via: https://script.google.com
  // Leave empty to disable global stats collection
  GLOBAL_API_URL: "",

  // Gmail API scopes (default is fine for most users)
  SCOPES: [
    "https://www.googleapis.com/auth/gmail.modify",
    "https://www.googleapis.com/auth/gmail.readonly",
    "https://www.googleapis.com/auth/userinfo.email"
  ],

  // Gamification settings
  GAMIFICATION: {
    CO2_PER_MB: 15.0,
    XP_PER_MB: 15,
    LEVELS: {
      SEEDLING: 500,
      SAPLING: 2500,
      GUARDIAN: 10000,
      HERO: 999999
    }
  },

  // Scan settings
  SCAN: {
    DEFAULT_LIMIT: 100,
    MIN_LIMIT: 50,
    MAX_LIMIT: 500,
    STEP: 50
  },

  // History settings
  HISTORY: {
    MAX_RECORDS: 50
  }
};

// Freeze to prevent accidental modification
Object.freeze(CONFIG);
Object.freeze(CONFIG.GAMIFICATION);
Object.freeze(CONFIG.GAMIFICATION.LEVELS);
Object.freeze(CONFIG.SCAN);
Object.freeze(CONFIG.HISTORY);
