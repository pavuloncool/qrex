import { NextResponse } from "next/server";
import { z } from "zod";
import { createSessionCookie, persistAuthenticatedUser } from "@/lib/auth";
import { sessionCookieName } from "@/lib/firebase-admin";

const bodySchema = z.object({
  idToken: z.string().min(1),
});

function hasFirebaseEnv() {
  return Boolean(
    process.env.FIREBASE_PROJECT_ID &&
      process.env.FIREBASE_CLIENT_EMAIL &&
      process.env.FIREBASE_PRIVATE_KEY &&
      process.env.SESSION_COOKIE_NAME,
  );
}

export async function POST(request: Request) {
  if (!hasFirebaseEnv()) {
    return NextResponse.json(
      { error: "Firebase Admin env variables are missing." },
      { status: 503 },
    );
  }

  try {
    const body = bodySchema.parse(await request.json());
    const user = await persistAuthenticatedUser(body.idToken);
    const { sessionCookie, expiresIn } = await createSessionCookie(body.idToken);

    const response = NextResponse.json({ ok: true, user });
    response.cookies.set({
      name: sessionCookieName,
      value: sessionCookie,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: Math.floor(expiresIn / 1000),
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Nie udało się utworzyć sesji.",
      },
      { status: 400 },
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set({
    name: sessionCookieName,
    value: "",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return response;
}
