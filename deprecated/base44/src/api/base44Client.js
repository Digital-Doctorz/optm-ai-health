// @ts-nocheck
// Base44 SDK client - NOW CONFIGURED with API key
import { createClient } from '@base44/sdk';

// Initialize with environment variables
const API_KEY = import.meta.env.VITE_BASE44_API_KEY || '678f8c91204748789397f70dee09dd16';
const SERVER_URL = import.meta.env.VITE_BASE44_APP_BASE_URL || 'https://base44.app';
const APP_ID = import.meta.env.VITE_BASE44_APP_ID || 'optm-healthcare';

console.log('[Base44] Initializing with API key...');

let base44;

try {
  base44 = createClient({
    appId: APP_ID,
    serverUrl: SERVER_URL,
    token: API_KEY,
  });
  console.log('[Base44] SDK initialized successfully');
} catch (error) {
  console.error('[Base44] Initialization error:', error.message);
  
  // Fallback to mock if initialization fails
  base44 = {
    integrations: {
      Core: {
        InvokeLLM: async (...args) => {
          console.warn('Base44 InvokeLLM: Using fallback');
          return { text: 'LLM not available' };
        },
        SendEmail: async (...args) => {
          return { success: false, error: 'Email service unavailable' };
        },
        SendSMS: async (...args) => {
          return { success: false, error: 'SMS service unavailable' };
        },
        UploadFile: async (...args) => {
          return { url: '', path: '' };
        },
        GenerateImage: async (...args) => {
          return { url: '' };
        },
        ExtractDataFromUploadedFile: async (...args) => {
          return { data: null };
        },
      },
    },
    auth: {
      me: async () => ({ id: 'fallback-admin', email: 'admin@optm.com', full_name: 'Fallback Admin', role: 'admin' }),
      redirectToLogin: (url) => { console.log('Mock Redirect to login:', url); },
      logout: (url) => { console.log('Mock Logout:', url); },
    }
  };
}

export { base44 };
export default base44;
