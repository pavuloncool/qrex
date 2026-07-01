import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Badge } from "@/components/badge";
import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { Container } from "@/components/container";
import { WaitlistForm } from "@/components/waitlist-form";

export const metadata: Metadata = buildMetadata({
  title: "Lista oczekujących QRex",
  description: "Dołącz do listy oczekujących, jeśli chcesz dostać dostęp do kolejnych etapów QRex i generatora QR.",
  pathname: "/waitlist",
});

export default function WaitlistPage() {
  return (
    <Container className="py-12 lg:py-16">
      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_0.9fr]">
        <div className="space-y-6">
          <Badge>Waitlist</Badge>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Dołącz do listy oczekujących QRex
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
            Generator kodów QR jest w przygotowaniu. Jeśli chcesz dostać dostęp jako pierwszy, zostaw kontakt i napisz,
            do czego planujesz używać QR w swojej firmie.
          </p>

          <Card className="space-y-4">
            <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Co dostaniesz</div>
            <ul className="space-y-3 text-sm leading-7">
              <li>informację o kolejnych etapach produktu;</li>
              <li>dostęp do nowych landingów i funkcji;</li>
              <li>poradnik o kodach QR dla firm;</li>
              <li>uczciwy status tego, co jest gotowe, a co w budowie.</li>
            </ul>
            <div className="flex flex-wrap gap-3">
              <Button href="/poradnik">Zobacz poradnik</Button>
              <Button href="/generator-kodow-qr" variant="secondary">
                Generator QR w przygotowaniu
              </Button>
            </div>
          </Card>
        </div>

        <WaitlistForm />
      </div>
    </Container>
  );
}
