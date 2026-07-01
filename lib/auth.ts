import { cookies } from "next/headers";
import { getAdminAuth, getAdminFirestore, sessionCookieName } from "./firebase-admin";
import { upsertUserRecord } from "./firestore";

const FIVE_DAYS_MS = 5 * 24 * 60 * 60 * 1000;

export type SessionUser = {
  uid: string;
  email: string | null;
  role: "user" | "admin";
};

export async function createSessionCookie(idToken: string) {
  const auth = getAdminAuth();
  const expiresIn = FIVE_DAYS_MS;
  const sessionCookie = await auth.createSessionCookie(idToken, { expiresIn });
  return { sessionCookie, expiresIn };
}

export async function verifySessionCookieValue(cookieValue: string) {
  const auth = getAdminAuth();
  const decoded = await auth.verifySessionCookie(cookieValue, true);
  return {
    uid: decoded.uid,
    email: decoded.email ?? null,
  };
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const cookieValue = cookieStore.get(sessionCookieName)?.value;
  if (!cookieValue) {
    return null;
  }

  try {
    const decoded = await verifySessionCookieValue(cookieValue);
    return {
      uid: decoded.uid,
      email: decoded.email,
      role: "user",
    };
  } catch {
    return null;
  }
}

export async function persistAuthenticatedUser(idToken: string) {
  const auth = getAdminAuth();
  const decoded = await auth.verifyIdToken(idToken, true);
  const firestore = getAdminFirestore();

  await upsertUserRecord(firestore, {
    uid: decoded.uid,
    email: decoded.email ?? "",
    source: "organic",
    role: "user",
  });

  return {
    uid: decoded.uid,
    email: decoded.email ?? null,
  };
}
