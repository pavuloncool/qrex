"use client";

import type { FormEvent } from "react";
import { useState, useTransition } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "./button";
import { Card } from "./card";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [useCase, setUseCase] = useState("");
  const [consent, setConsent] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setMessage(null);

    startTransition(async () => {
      try {
        const response = await fetch("/api/waitlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email,
            companyName,
            useCase,
            consent,
          }),
        });

        const payload = (await response.json().catch(() => null)) as { message?: string; error?: string } | null;
        if (!response.ok) {
          throw new Error(payload?.error ?? "Nie udało się zapisać na listę oczekujących.");
        }

        setMessage(payload?.message ?? "Dzięki. Zapisaliśmy Twój adres.");
        setEmail("");
        setCompanyName("");
        setUseCase("");
        setConsent(false);
      } catch (submitError) {
        setError(submitError instanceof Error ? submitError.message : "Nieznany błąd formularza.");
      }
    });
  }

  return (
    <Card>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-medium">E-mail</span>
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="h-11 w-full rounded-2xl border border-border bg-background px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              placeholder="ty@firma.pl"
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-medium">Nazwa firmy</span>
            <input
              type="text"
              value={companyName}
              onChange={(event) => setCompanyName(event.target.value)}
              className="h-11 w-full rounded-2xl border border-border bg-background px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              placeholder="Opcjonalnie"
            />
          </label>
        </div>

        <label className="block">
          <span className="mb-2 block text-sm font-medium">Jak chcesz użyć QRex?</span>
          <textarea
            value={useCase}
            onChange={(event) => setUseCase(event.target.value)}
            className="min-h-28 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            placeholder="Wizytówki, ulotki, menu, opakowania, opinie Google, PDF..."
          />
        </label>

        <label className="flex items-start gap-3 rounded-2xl border border-border bg-muted/40 px-4 py-3 text-sm leading-7">
          <input
            type="checkbox"
            checked={consent}
            onChange={(event) => setConsent(event.target.checked)}
            className="mt-1 h-4 w-4 rounded border-border text-primary focus:ring-primary"
            required
          />
          <span>Zgadzam się na kontakt w sprawie QRex i rozumiem, że formularz zapisuje mnie na listę oczekujących.</span>
        </label>

        {error ? (
          <div className="flex items-start gap-3 rounded-2xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        ) : null}

        {message ? (
          <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{message}</span>
          </div>
        ) : null}

        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          Dołącz do listy oczekujących
          <ArrowRight className="h-4 w-4" />
        </Button>
      </form>
    </Card>
  );
}
