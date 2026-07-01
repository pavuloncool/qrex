import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Badge } from "@/components/badge";
import { Card } from "@/components/card";
import { Container } from "@/components/container";

export const metadata: Metadata = buildMetadata({
  title: "Polityka prywatności QRex",
  description: "Draught polityki prywatności dla QRex z opisem logowania, waitlisty i przyszłej analityki.",
  pathname: "/privacy",
});

export default function PrivacyPage() {
  return (
    <Container className="py-12 lg:py-16">
      <div className="mx-auto max-w-4xl space-y-8">
        <div>
          <Badge>Draft</Badge>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight">Polityka prywatności</h1>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Ta strona opisuje obecny etap produktu i podstawowe zasady przetwarzania danych w QRex. Przed launch produkcyjnym
            warto poddać ją ostatecznej weryfikacji prawnej.
          </p>
        </div>

        <Card className="space-y-4">
          <h2 className="font-display text-2xl font-semibold tracking-tight">Jakie dane zbieramy</h2>
          <ul className="space-y-3 text-sm leading-7">
            <li>dane konta potrzebne do logowania e-mail + hasło;</li>
            <li>adres e-mail i opcjonalnie nazwa firmy z waitlisty;</li>
            <li>podstawowe informacje techniczne wymagane do działania aplikacji;</li>
            <li>treści kursu i śledzenie postępu po zalogowaniu, jeśli zostanie włączone.</li>
          </ul>
        </Card>

        <Card className="space-y-4">
          <h2 className="font-display text-2xl font-semibold tracking-tight">W jakim celu</h2>
          <ul className="space-y-3 text-sm leading-7">
            <li>logowanie i utrzymanie sesji użytkownika;</li>
            <li>dostęp do chronionego kursu;</li>
            <li>kontakt w sprawie waitlisty i przyszłych funkcji;</li>
            <li>bezpieczny rozwój produktu i podstawowa administracja kontami.</li>
          </ul>
        </Card>

        <Card className="space-y-4">
          <h2 className="font-display text-2xl font-semibold tracking-tight">Co jest ważne na tym etapie</h2>
          <ul className="space-y-3 text-sm leading-7">
            <li>nie budujemy agresywnego śledzenia reklamowego w v1;</li>
            <li>generator QR jest jeszcze w przygotowaniu i nie udajemy jego dostępności;</li>
            <li>przed produkcyjnym uruchomieniem polityka prywatności powinna zostać zrecenzowana prawnie.</li>
          </ul>
        </Card>
      </div>
    </Container>
  );
}
