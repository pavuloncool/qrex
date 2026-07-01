import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ArrowRight, CheckCircle2, Clock3, FileText, Link2, QrCode, BarChart3 } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { getSessionUser } from "@/lib/auth";
import { Badge } from "@/components/badge";
import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { Container } from "@/components/container";

export const metadata: Metadata = buildMetadata({
  title: "Konto QRex",
  description: "Prosty panel użytkownika z podstawowymi informacjami i placeholderami przyszłych funkcji.",
  pathname: "/account",
  noIndex: true,
});

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const user = await getSessionUser();

  if (!user) {
    redirect("/login?redirect=/account");
  }

  return (
    <Container className="py-12 lg:py-16">
      <div className="mx-auto max-w-5xl space-y-8">
        <div>
          <Badge>Konto aktywne</Badge>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Twoje konto QRex</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-muted-foreground">
            To jest lekki panel startowy. Pokazuje podstawowe dane i wyraźnie oznacza, które funkcje są jeszcze w przygotowaniu.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <Card className="space-y-5">
            <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Dane konta</div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-border bg-background p-4">
                <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">E-mail</div>
                <p className="mt-2 text-sm leading-7">{user.email ?? "brak danych"}</p>
              </div>
              <div className="rounded-2xl border border-border bg-background p-4">
                <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Status</div>
                <p className="mt-2 text-sm leading-7">Konto aktywne</p>
              </div>
              <div className="rounded-2xl border border-border bg-background p-4">
                <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">UID</div>
                <p className="mt-2 break-all text-sm leading-7">{user.uid}</p>
              </div>
              <div className="rounded-2xl border border-border bg-background p-4">
                <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Rola</div>
                <p className="mt-2 text-sm leading-7 capitalize">{user.role}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href="/poradnik/qr-crash-course">
                Czytaj poradnik
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/waitlist" variant="secondary">
                Lista oczekujących
              </Button>
            </div>
          </Card>

          <Card className="space-y-4">
            <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">W przygotowaniu</div>
            <div className="space-y-3">
              {[
                { icon: QrCode, title: "Moje QR-y", body: "Będzie miejsce na własne kody, gdy generator wejdzie do produktu." },
                { icon: Link2, title: "Moje linki", body: "Shortlinki i przekierowania w kolejnym etapie." },
                { icon: BarChart3, title: "Statystyki", body: "Prosty podgląd skanów i kampanii." },
                { icon: FileText, title: "Eksport CSV", body: "Eksport danych dla agencji i raportów." },
                { icon: Clock3, title: "Kampanie", body: "Opis materiałów offline i nośników." },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3 rounded-2xl border border-border bg-background p-3">
                  <item.icon className="mt-1 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="text-sm font-medium">{item.title}</p>
                    <p className="mt-1 text-sm leading-7 text-muted-foreground">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-7 text-emerald-900">
              <CheckCircle2 className="mr-2 inline-block h-4 w-4 align-text-bottom" />
              To są placeholdery. Nie udajemy gotowego panelu analitycznego.
            </div>
          </Card>
        </div>
      </div>
    </Container>
  );
}
