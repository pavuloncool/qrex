import { cert, getApps, initializeApp, type ServiceAccount } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

let adminApp: ReturnType<typeof initializeApp> | null = null;

function privateKey() {
  return process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");
}

function serviceAccount(): ServiceAccount {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKeyValue = privateKey();

  if (!projectId || !clientEmail || !privateKeyValue) {
    throw new Error("Missing Firebase Admin env variables.");
  }

  return {
    projectId,
    clientEmail,
    privateKey: privateKeyValue,
  };
}

export function getAdminApp() {
  if (adminApp) {
    return adminApp;
  }

  if (getApps().length > 0) {
    adminApp = getApps()[0] ?? null;
    return adminApp;
  }

  adminApp = initializeApp({
    credential: cert(serviceAccount()),
    projectId: process.env.FIREBASE_PROJECT_ID,
  });

  return adminApp;
}

export function getAdminAuth() {
  return getAuth(getAdminApp());
}

export function getAdminFirestore() {
  return getFirestore(getAdminApp());
}

export const sessionCookieName = process.env.SESSION_COOKIE_NAME ?? "qrex_session";
