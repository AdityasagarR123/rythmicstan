import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported as isAnalyticsSupported, Analytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore, initializeFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBJm8rNA3QuU2T7l3Zwi2gmofwS8mP4DCk",
  authDomain: "rhythmiclessons-501e3.firebaseapp.com",
  projectId: "rhythmiclessons-501e3",
  storageBucket: "rhythmiclessons-501e3.firebasestorage.app",
  messagingSenderId: "45989529485",
  appId: "1:45989529485:web:3f6336eeab93278ada9fc4",
  measurementId: "G-BXP26XD72V"
};

const app = initializeApp(firebaseConfig);

let analytics: Analytics | undefined;
(function initAnalytics() {
  (async () => {
    try {
      if (typeof window !== 'undefined' && (await isAnalyticsSupported())) {
        analytics = getAnalytics(app);
      }
    } catch {
    }
  })();
})();

export { analytics };
export const auth = getAuth(app);
let firestoreInstance;
try {
  firestoreInstance = initializeFirestore(app, {
    experimentalForceLongPolling: true,
    ignoreUndefinedProperties: true,
  } as any);
} catch {
  firestoreInstance = getFirestore(app);
}
export const db = firestoreInstance;
export const storage = getStorage(app);

export default app;
