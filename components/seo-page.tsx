import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { AnswerBox } from "./answer-box";
import { Badge } from "./badge";
import { Button } from "./button";
import { Checklist } from "./checklist";
import { ComparisonTable, type ComparisonRow } from "./comparison-table";
import { Container } from "./container";
import { FAQ, type FaqItem } from "./faq";
import { Card } from "./card";

type SeoSection = {
  title: string;
  body: ReactNode;
};

type SeoPageProps = {
  eyebrow?: string;
  title: string;
  lead: string;
  quickAnswer: ReactNode;
  sections: SeoSection[];
  ctas: { label: string; href: string; variant?: "primary" | "secondary" | "ghost" | "outline" }[];
  faq: FaqItem[];
  checklist?: string[];
  comparison?: {
    leftLabel: string;
    rightLabel: string;
    rows: ComparisonRow[];
  };
  note?: ReactNode;
};

export function SeoPage({
  eyebrow,
  title,
  lead,
  quickAnswer,
  sections,
  ctas,
  faq,
  checklist,
  comparison,
  note,
}: SeoPageProps) {
  return (
    <Container className="py-12 lg:py-16">
      <div className="mx-auto max-w-4xl">
        {eyebrow ? <Badge className="mb-4">{eyebrow}</Badge> : null}
        <h1 className="font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">{lead}</p>

        <div className="mt-8 grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
          <AnswerBox>{quickAnswer}</AnswerBox>
          <Card className="flex flex-col justify-between gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Następny krok</div>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Jeśli chcesz, możesz od razu przejść do poradnika, konta albo listy oczekujących.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {ctas.map((cta) => (
                <Button key={cta.href} href={cta.href} variant={cta.variant ?? "primary"} size="sm">
                  {cta.label}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              ))}
            </div>
          </Card>
        </div>

        <div className="mt-10 space-y-8">
          {sections.map((section) => (
            <section key={section.title} className="space-y-4">
              <h2 className="font-display text-2xl font-semibold tracking-tight">{section.title}</h2>
              <div className="space-y-4 text-base leading-8 text-foreground">{section.body}</div>
            </section>
          ))}
        </div>

        {comparison ? (
          <div className="mt-10">
            <ComparisonTable leftLabel={comparison.leftLabel} rightLabel={comparison.rightLabel} rows={comparison.rows} />
          </div>
        ) : null}

        {checklist ? (
          <div className="mt-10">
            <Checklist items={checklist} />
          </div>
        ) : null}

        <div className="mt-10">
          <h2 className="font-display text-2xl font-semibold tracking-tight">FAQ</h2>
          <div className="mt-4">
            <FAQ items={faq} />
          </div>
        </div>

        {note ? <div className="mt-10 text-sm leading-7 text-muted-foreground">{note}</div> : null}

        <div className="mt-10 rounded-3xl border border-border bg-card p-6 shadow-soft">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Kolejny krok</div>
            <p className="mt-3 text-lg leading-8">
              Chcesz zobaczyć, jak QRex prowadzi przez crash course i prosty onboarding? Zaloguj się albo dołącz do listy oczekujących.
            </p>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button href="/waitlist">Dołącz do listy oczekujących</Button>
            <Button href="/poradnik" variant="secondary">
              Zobacz poradnik
            </Button>
            <Button href="/generator-kodow-qr" variant="ghost">
              Generator QR w przygotowaniu
            </Button>
          </div>
        </div>
      </div>
    </Container>
  );
}
