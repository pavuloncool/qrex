"use client";

import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { AlertCircle, ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { getClientAuth, isFirebaseConfigured } from "@/lib/firebase-client";
import { Button } from "./button";
import { Card } from "./card";

type AuthFormProps = {
  mode: "login" | "register";
  redirectTo: string;
};

export function AuthForm({ mode, redirectTo }: AuthFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isPending, startTransition] = useTransition();

  const title = mode === "login" ? "Logowanie" : "Rejestracja";
  const primaryAction = mode === "login" ? "Zaloguj się" : "Utwórz konto";

  async function syncSession(idToken: string) {
    const response = await fetch("/api/auth/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idToken }),
    });

    if (!response.ok) {
      const payload = (await response.json().catch(() => null)) as { error?: string } | null;
      throw new Error(payload?.error ?? "Nie udało się utworzyć sesji.");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!isFirebaseConfigured()) {
      setError("Firebase nie jest jeszcze skonfigurowany. Uzupełnij zmienne środowiskowe.");
      return;
    }

    const auth = getClientAuth();

    startTransition(async () => {
      try {
        const userCredential =
          mode === "login"
            ? await signInWithEmailAndPassword(auth, email, password)
            : await createUserWithEmailAndPassword(auth, email, password);

        const idToken = await userCredential.user.getIdToken();
        await syncSession(idToken);
        router.refresh();
        router.push(redirectTo as never);
      } catch (authError) {
        setError(authError instanceof Error ? authError.message : "Nieznany błąd logowania.");
      }
    });
  }

  return (
    <Card className="mx-auto w-full max-w-lg">
      <div className="mb-6">
        <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">{title}</div>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight">
          {mode === "login" ? "Wejdź do poradnika i konta" : "Załóż konto QRex"}
        </h1>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          Logowanie jest e-mail + hasło. Po udanym wejściu dostajesz sesję HTTP-only i trafiasz do konta albo crash-course.
        </p>
      </div>

      {!isFirebaseConfigured() ? (
        <div className="mb-5 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-7 text-amber-900">
          Firebase nie jest skonfigurowany. To nie blokuje builda, ale blokuje autentyczną rejestrację i logowanie.
        </div>
      ) : null}

      <form className="space-y-4" onSubmit={handleSubmit}>
        <label className="block">
          <span className="mb-2 block text-sm font-medium">E-mail</span>
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="h-11 w-full rounded-2xl border border-border bg-background px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            placeholder="ty@firma.pl"
            autoComplete="email"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium">Hasło</span>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              required
              minLength={6}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="h-11 w-full rounded-2xl border border-border bg-background px-4 pr-12 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              placeholder="Minimum 6 znaków"
              autoComplete={mode === "login" ? "current-password" : "new-password"}
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              className="absolute inset-y-0 right-0 flex items-center px-4 text-muted-foreground transition hover:text-foreground"
              aria-label={showPassword ? "Ukryj hasło" : "Pokaż hasło"}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </label>

        {error ? (
          <div className="flex items-start gap-3 rounded-2xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        ) : null}

        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {primaryAction}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </form>

      <div className="mt-5 text-sm leading-7 text-muted-foreground">
        {mode === "login" ? (
          <>
            Nie masz konta?{" "}
            <a href="/register" className="font-medium text-foreground underline underline-offset-4">
              Załóż je tutaj
            </a>
            .
          </>
        ) : (
          <>
            Masz już konto?{" "}
            <a href="/login" className="font-medium text-foreground underline underline-offset-4">
              Zaloguj się
            </a>
            .
          </>
        )}
      </div>
    </Card>
  );
}
