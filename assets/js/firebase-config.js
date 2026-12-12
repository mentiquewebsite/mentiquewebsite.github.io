// Firebase WEB config — these values are public-safe (not secrets).
// Fill them in after creating the Firebase project (Project settings → Your apps → Web).
// Until then, the auth pages show a friendly "not configured yet" message.
export const firebaseConfig = {
  apiKey: "",
  authDomain: "",           // e.g. mentique-dev.firebaseapp.com
  projectId: "",            // e.g. mentique-dev
  storageBucket: "",
  messagingSenderId: "",
  appId: "",
};

// Base URL of the Cloudflare Worker API. Set after `wrangler deploy`.
// Dev example: https://mentique-api.<your-subdomain>.workers.dev
// Prod: https://api.mentique.in
export const API_BASE = "https://mentique-api.mentique-support.workers.dev";

export const CONFIGURED = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
