import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";

let clientApp: FirebaseApp | null = null;
let clientAuth: Auth | null = null;
let clientFirestore: Firestore | null = null;

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export function isFirebaseConfigured() {
  return Object.values(firebaseConfig).every(Boolean);
}

export function getClientApp() {
  if (clientApp) {
    return clientApp;
  }

  if (!isFirebaseConfigured()) {
    throw new Error("Firebase client env variables are not configured.");
  }

  clientApp = getApps().length ? getApp() : initializeApp(firebaseConfig);
  return clientApp;
}

export function getClientAuth() {
  if (clientAuth) {
    return clientAuth;
  }

  clientAuth = getAuth(getClientApp());
  return clientAuth;
}

export function getClientFirestore() {
  if (clientFirestore) {
    return clientFirestore;
  }

  clientFirestore = getFirestore(getClientApp());
  return clientFirestore;
}
