// Mentique auth module (Firebase Authentication + Worker API).
// Providers: Google + email/password. Second factor: email OTP via the Worker.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getAuth, setPersistence, browserLocalPersistence,
  GoogleAuthProvider, signInWithPopup,
  createUserWithEmailAndPassword, signInWithEmailAndPassword,
  signOut, onAuthStateChanged, updateProfile,
  sendPasswordResetEmail, sendEmailVerification,
  updatePassword, reauthenticateWithCredential, EmailAuthProvider,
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
  // Email ownership is proven by the OTP code (sent via our own mail), so we don't
  // send Firebase's separate verification-link email.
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
  // Bring the user back to our own branded login after they reset, instead of a bare Firebase page.
  const actionCodeSettings = { url: location.origin + "/login.html", handleCodeInApp: false };
  await sendPasswordResetEmail(auth, email, actionCodeSettings);
}

export async function resendVerification() {
  requireConfig();
  if (auth.currentUser) await sendEmailVerification(auth.currentUser);
}

export async function reloadUser() {
  requireConfig();
  if (auth.currentUser) await auth.currentUser.reload();
  return auth.currentUser;
}

// Re-authenticate an email/password user (needed before a sensitive change).
export async function reauthEmail(currentPassword) {
  requireConfig();
  const u = auth.currentUser;
  const cred = EmailAuthProvider.credential(u.email, currentPassword);
  await reauthenticateWithCredential(u, cred);
}

// Change the signed-in user's password. Caller should gate this behind OTP.
export async function changePassword(newPassword, currentPassword) {
  requireConfig();
  try {
    await updatePassword(auth.currentUser, newPassword);
  } catch (e) {
    if (String(e.message).includes("requires-recent-login") && currentPassword) {
      await reauthEmail(currentPassword);
      await updatePassword(auth.currentUser, newPassword);
    } else throw e;
  }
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
  if (!res.ok) {
    const err = new Error(data.error || `request failed (${res.status})`);
    err.status = res.status;
    // Server is asking for the email-OTP second factor (ENFORCE_USER_2FA on).
    if (data.error === "2fa_required") err.twoFA = true;
    throw err;
  }
  return data;
}

// ---- Email OTP (2FA second factor) ----
export const twoFA = {
  send: () => apiFetch("/otp/send", { method: "POST", body: "{}" }),
  verify: (code) => apiFetch("/otp/verify", { method: "POST", body: JSON.stringify({ code }) }),
  markOk: () => sessionStorage.setItem("mq_2fa_ok", "1"),
  isOk: () => sessionStorage.getItem("mq_2fa_ok") === "1",
  setEnabled: (enabled) => apiFetch("/me/mfa", { method: "POST", body: JSON.stringify({ enabled: !!enabled }) }),
};

export const me = () => apiFetch("/me", { method: "GET" });
export const adminStats = () => apiFetch("/admin/stats", { method: "GET" });
export const adminEnroll = (email, plan) => apiFetch("/admin/enroll", { method: "POST", body: JSON.stringify({ email, plan }) });
