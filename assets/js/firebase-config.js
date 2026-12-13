// Firebase web config (these values are public-safe, not secrets).
export const firebaseConfig = {
  apiKey: "AIzaSyAWWTGVEN87Ak1_1D3Ipdi_2JAwwAJijWg",
  authDomain: "mentique.firebaseapp.com",
  projectId: "mentique",
  storageBucket: "mentique.firebasestorage.app",
  messagingSenderId: "855385825079",
  appId: "1:855385825079:web:461634cacb5a4a0ba8c4b2",
  measurementId: "G-D60XFH9RY5",
};

// Base URL of the Cloudflare Worker API (custom domain on Cloudflare).
export const API_BASE = "https://api.mentique.online";

export const CONFIGURED = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
