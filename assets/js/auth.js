// Mentique auth module (Firebase Authentication + Worker API).
// Providers: Google + email/password. Second factor: email OTP via the Worker.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getAuth, setPersistence, browserLocalPersistence,
  GoogleAuthProvider, signInWithPopup,
  createUserWithEmailAndPassword, signInWithEmailAndPassword,
  signOut, onAuthStateChanged, updateProfile,
  sendPasswordResetEmail, sendEmailVerification,
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { firebaseConfig, API_BASE, CONFIGURED } from "./firebase-config.js";

export { CONFIGURED, API_BASE };

let app, auth;
if (CONFIGURED) {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  setPersistence(auth, browserLocalPersistence).catch(() => {});
}
export { auth };

export function requireConfig() {
  if (!CONFIGURED) throw new Error("Firebase is not configured yet. Add values to assets/js/firebase-config.js.");
}

export function onUser(cb) {
  if (!CONFIGURED) { cb(null); return () => {}; }
  return onAuthStateChanged(auth, cb);
}

export async function signInGoogle() {
  requireConfig();
  const provider = new GoogleAuthProvider();
  const res = await signInWithPopup(auth, provider);
  return res.user;
}

export async function signUpEmail(email, password, name) {
  requireConfig();
  const res = await createUserWithEmailAndPassword(auth, email, password);
  if (name) await updateProfile(res.user, { displayName: name });
  try { await sendEmailVerification(res.user); } catch {}
  return res.user;
}

export async function signInEmail(email, password) {
  requireConfig();
  const res = await signInWithEmailAndPassword(auth, email, password);
  return res.user;
}

export async function signOutUser() {
  if (CONFIGURED) await signOut(auth);
  sessionStorage.removeItem("mq_2fa_ok");
}

export async function resetPassword(email) {
  requireConfig();
  await sendPasswordResetEmail(auth, email);
}

export async function getIdToken(force = false) {
  requireConfig();
  if (!auth.currentUser) throw new Error("not signed in");
  return auth.currentUser.getIdToken(force);
}

// Authenticated fetch to the Worker API.
export async function apiFetch(path, opts = {}) {
  if (!API_BASE) throw new Error("API_BASE not set in firebase-config.js");
  const token = await getIdToken();
  const headers = { "Content-Type": "application/json", Authorization: `Bearer ${token}`, ...(opts.headers || {}) };
  const res = await fetch(API_BASE.replace(/\/$/, "") + path, { ...opts, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `request failed (${res.status})`);
  return data;
}

// ---- Email OTP (2FA second factor) ----
export const twoFA = {
  send: () => apiFetch("/otp/send", { method: "POST", body: "{}" }),
  verify: (code) => apiFetch("/otp/verify", { method: "POST", body: JSON.stringify({ code }) }),
  markOk: () => sessionStorage.setItem("mq_2fa_ok", "1"),
  isOk: () => sessionStorage.getItem("mq_2fa_ok") === "1",
};

export const me = () => apiFetch("/me", { method: "GET" });
export const adminStats = () => apiFetch("/admin/stats", { method: "GET" });
export const adminEnroll = (email, plan) => apiFetch("/admin/enroll", { method: "POST", body: JSON.stringify({ email, plan }) });
