import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "firebase/app-check";
import { getAI, getGenerativeModel, GoogleAIBackend } from "firebase/ai";

const firebaseConfig = {
  apiKey: "AIzaSyB7BON4RAxdDrAx8ajNNcEcvegNE6FpMfI",
  authDomain: "stock-management-57975.firebaseapp.com",
  databaseURL: "https://stock-management-57975-default-rtdb.firebaseio.com",
  projectId: "stock-management-57975",
  storageBucket: "stock-management-57975.firebasestorage.app",
  messagingSenderId: "291317762768",
  appId: "1:291317762768:web:751eb3d73912967ac4ecd5",
  measurementId: "G-0R1CQ050H4"
};

const app = initializeApp(firebaseConfig);

// 1. Enable App Check Debug Token on localhost
if (window.location.hostname === "localhost") {
  self.FIREBASE_APPCHECK_DEBUG_TOKEN = true;
}

// 2. Initialize App Check (use your reCAPTCHA key when deploying)
initializeAppCheck(app, {
  provider: new ReCaptchaEnterpriseProvider("YOUR_RECAPTCHA_ENTERPRISE_SITE_KEY"),
  isTokenAutoRefreshEnabled: true
});

export const db = getFirestore(app);
export const auth = getAuth(app);

// 3. Initialize Gemini via Firebase AI Logic
const ai = getAI(app, { backend: new GoogleAIBackend() });
export const geminiModel = getGenerativeModel(ai, {
  model: "gemini-3.5-flash-lite"
});