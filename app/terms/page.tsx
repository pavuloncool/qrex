import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Badge } from "@/components/badge";
import { Card } from "@/components/card";
import { Container } from "@/components/container";

export const metadata: Metadata = buildMetadata({
  title: "Regulamin QRex",
  description: "Regulamin w wersji roboczej dla frontendu QRex i etapów produktu opisanych w promptcie.",
  pathname: "/terms",
});

export default function TermsPage() {
  return (
    <Container className="py-12 lg:py-16">
      <div className="mx-auto max-w-4xl space-y-8">
        <div>
          <Badge>Draft</Badge>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight">Regulamin</h1>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            To robocza wersja regulaminu dla etapu frontend + auth + content. Przed launch produkcyjnym warto dopracować
            zapisy z prawnikiem.
          </p>
        </div>

        <Card className="space-y-4">
          <h2 className="font-display text-2xl font-semibold tracking-tight">Zakres obecnej wersji</h2>
          <ul className="space-y-3 text-sm leading-7">
            <li>publiczny frontend i treści SEO/AEO;</li>
            <li>rejestracja, logowanie i sesja użytkownika;</li>
            <li>chroniony poradnik;</li>
            <li>waitlista i konto użytkownika z placeholderami.</li>
          </ul>
        </Card>

        <Card className="space-y-4">
          <h2 className="font-display text-2xl font-semibold tracking-tight">Czego nie obiecujemy jeszcze w v1</h2>
          <ul className="space-y-3 text-sm leading-7">
            <li>pełnego generatora QR;</li>
            <li>płatności i rozliczeń;</li>
            <li>zaawansowanej analityki kampanii;</li>
            <li>gotowego dashboardu SaaS.</li>
          </ul>
        </Card>

        <Card className="space-y-4">
          <h2 className="font-display text-2xl font-semibold tracking-tight">Zasada uczciwej komunikacji</h2>
          <p className="text-sm leading-7">
            Jeśli funkcja jest w przygotowaniu, mówimy to wprost. Jeśli treść jest edukacyjna, nie udajemy produktu. Jeśli
            coś wymaga późniejszej finalizacji prawnej, traktujemy ten dokument jako draft.
          </p>
        </Card>
      </div>
    </Container>
  );
}
