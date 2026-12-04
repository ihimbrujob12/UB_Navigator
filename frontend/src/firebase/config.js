import { initializeApp, getApps } from 'firebase/app';
import { getAuth, browserLocalPersistence, setPersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics, isSupported } from 'firebase/analytics';

/**
 * Firebase Web SDK configuration.
 * Values are injected at build time by Vite from `frontend/.env` (VITE_FIREBASE_*).
 */
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

/**
 * Verifies that real Firebase project keys have been provided (not template placeholders).
 */
export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.authDomain &&
  firebaseConfig.projectId &&
  firebaseConfig.appId &&
  !firebaseConfig.apiKey.includes('your_firebase')
);

let app = null;
let auth = null;
let db = null;
let analytics = null;

if (isFirebaseConfigured) {
  // Reuse existing Firebase app instance during Vite Hot Module Replacement (HMR)
  app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);

  // Initialize Firebase Authentication and keep users signed in across browser refreshes
  auth = getAuth(app);
  setPersistence(auth, browserLocalPersistence).catch(() => {});

  // Initialize Cloud Firestore database client
  db = getFirestore(app);

  // Initialize Firebase Analytics only in supported browser environments
  if (firebaseConfig.measurementId && typeof window !== 'undefined') {
    isSupported()
      .then((supported) => {
        if (supported) analytics = getAnalytics(app);
      })
      .catch(() => {});
  }
}

export { app, auth, db, analytics };
