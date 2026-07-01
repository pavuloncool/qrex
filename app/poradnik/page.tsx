import type { Metadata } from "next";
import { ArrowRight, Lock, BookOpen, Sparkles, CheckCircle2 } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { Container } from "@/components/container";
import { WaitlistForm } from "@/components/waitlist-form";
import { Badge } from "@/components/badge";
import { getCoursePreviewMarkdown } from "@/lib/course";

export const metadata: Metadata = buildMetadata({
  title: "Poradnik QRex — crash course o kodach QR dla firm",
  description:
    "Publiczny teaser poradnika pokazuje, czego nauczysz się w crash course. Pełna treść jest chroniona i dostępna po zalogowaniu.",
  pathname: "/poradnik",
});

export default async function PoradnikPage() {
  const preview = await getCoursePreviewMarkdown();

  return (
    <Container className="py-12 lg:py-16">
      <div className="mx-auto max-w-5xl">
        <Badge className="mb-4">Poradnik</Badge>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          Crash course o kodach QR dla freelancera i małej firmy
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">
          To nie jest kolejny marketingowy poradnik. To praktyczny zestaw lekcji o tym, jak używać QR jako narzędzia do
          sprzedaży, kontaktu i pomiaru materiałów offline.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            {
              icon: BookOpen,
              title: "Dla kogo",
              body: "Freelancerzy, JDG, lokalne firmy, restauracje, salony, eventy i mały retail.",
            },
            {
              icon: Sparkles,
              title: "Co dostajesz",
              body: "Lekcje o kodach QR, praktyczne checklisty i proste reguły do wdrożenia od ręki.",
            },
            {
              icon: Lock,
              title: "Dostęp",
              body: "Pełny kurs jest po zalogowaniu. Publicznie pokazujemy tylko teaser i kierunek treści.",
            },
          ].map((item) => (
            <Card key={item.title}>
              <item.icon className="h-5 w-5 text-primary" />
              <h2 className="mt-4 font-display text-xl font-semibold tracking-tight">{item.title}</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.body}</p>
            </Card>
          ))}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_320px]">
          <Card>
            <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Fragment pierwszej sekcji</div>
            <div className="prose-qrex mt-4 max-w-none">
              <pre className="whitespace-pre-wrap rounded-2xl border border-border bg-muted/40 p-4 text-sm leading-7 text-foreground">
                {preview}
              </pre>
            </div>
          </Card>

          <Card className="space-y-4">
            <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Przykładowe lekcje</div>
            <div className="space-y-3">
              {[
                "Co to jest kod QR i co naprawdę robi po skanie.",
                "Statyczny vs dynamiczny QR bez technicznego żargonu.",
                "Jak nie zniszczyć materiału po druku.",
                "Jak mierzyć skuteczność offline bez ciężkiego dashboardu.",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-2xl border border-border bg-background p-3">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" />
                  <p className="text-sm leading-7">{item}</p>
                </div>
              ))}
            </div>
            <Button href="/login" className="w-full">
              Zaloguj się, aby czytać poradnik
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/register" variant="secondary" className="w-full">
              Załóż konto
            </Button>
          </Card>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_0.8fr]">
          <Card className="space-y-4">
            <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Dlaczego warto</div>
            <p className="text-base leading-8 text-foreground">
              Poradnik tłumaczy, jak używać kodów QR w praktyce: do wizytówek, ulotek, menu, opakowań, ofert PDF, opinii
              Google i prostych kampanii offline.
            </p>
            <p className="text-base leading-8 text-muted-foreground">
              Ma być przydatny sam w sobie, nawet jeśli pełny SaaS jest jeszcze w budowie.
            </p>
          </Card>

          <WaitlistForm />
        </div>
      </div>
    </Container>
  );
}
