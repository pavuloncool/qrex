import { NextResponse } from "next/server";
import { z } from "zod";
import { addWaitlistRecord } from "@/lib/firestore";
import { getAdminFirestore } from "@/lib/firebase-admin";

const waitlistSchema = z.object({
  email: z.string().email(),
  companyName: z.string().trim().max(120).optional().or(z.literal("")),
  useCase: z.string().trim().max(1000).optional().or(z.literal("")),
  consent: z.boolean(),
});

function hasFirebaseEnv() {
  return Boolean(process.env.FIREBASE_PROJECT_ID && process.env.FIREBASE_CLIENT_EMAIL && process.env.FIREBASE_PRIVATE_KEY);
}

export async function POST(request: Request) {
  if (!hasFirebaseEnv()) {
    return NextResponse.json(
      { error: "Firebase Admin env variables are missing." },
      { status: 503 },
    );
  }

  try {
    const payload = waitlistSchema.parse(await request.json());
    if (!payload.consent) {
      return NextResponse.json({ error: "Consent is required." }, { status: 400 });
    }

    const firestore = getAdminFirestore();
    await addWaitlistRecord(firestore, {
      email: payload.email,
      companyName: payload.companyName || undefined,
      useCase: payload.useCase || undefined,
      consent: payload.consent,
    });

    return NextResponse.json({
      ok: true,
      message: "Dziękujemy. Zapisaliśmy Cię na listę oczekujących.",
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Nie udało się zapisać na listę oczekujących.",
      },
      { status: 400 },
    );
  }
}
