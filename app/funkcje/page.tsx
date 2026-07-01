import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { SeoPage } from "@/components/seo-page";

export const metadata: Metadata = buildMetadata({
  title: "Funkcje QRex — co jest gotowe, a co w przygotowaniu?",
  description:
    "QRex startuje od frontendu, poradnika, auth i SEO. Generator QR, shortlinki i pełny SaaS są pokazane uczciwie jako kolejny etap.",
  pathname: "/funkcje",
});

export default function FunkcjePage() {
  return (
    <SeoPage
      eyebrow="Roadmapa produktu"
      title="Funkcje QRex — co jest gotowe, a co w przygotowaniu?"
      lead="Tu nie udajemy gotowego SaaS-u. Pokazujemy dokładnie, co działa teraz, a co jest w kolejce na kolejny etap."
      quickAnswer={
        <>
          <p>Gotowe są publiczny frontend, strony SEO/AEO, Firebase Auth scaffold, waitlista, konto użytkownika i gated course.</p>
          <p className="mt-3">
            W przygotowaniu są generator kodów QR, dynamiczne QR, shortlinki, dashboard kampanii, eksport CSV i własna domena.
          </p>
        </>
      }
      ctas={[
        { label: "Zobacz poradnik", href: "/poradnik" },
        { label: "Dołącz do listy oczekujących", href: "/waitlist", variant: "secondary" },
      ]}
      sections={[
        {
          title: "Gotowe w v1",
          body: (
            <>
              <ul>
                <li>publiczny landing i strony SEO/AEO;</li>
                <li>rejestracja i logowanie e-mail + hasło;</li>
                <li>HTTP-only session cookie;</li>
                <li>chroniony crash course;</li>
                <li>konto z podstawowym statusem;</li>
                <li>waitlista i dokumentacja.</li>
              </ul>
            </>
          ),
        },
        {
          title: "W przygotowaniu",
          body: (
            <>
              <ul>
                <li>generator QR;</li>
                <li>shortlinki i dynamiczne przekierowania;</li>
                <li>raporty kampanii i eksport CSV;</li>
                <li>opakowanie premium, własna domena i prosta analityka;</li>
                <li>szerszy panel konta i kolejne moduły SaaS.</li>
              </ul>
            </>
          ),
        },
      ]}
      faq={[
        {
          question: "Czy QRex już generuje kody QR?",
          answer:
            "Nie. W tej wersji produkt uczciwie mówi, że generator jest w przygotowaniu. Frontend i treści są gotowe, ale nie udają gotowego narzędzia.",
        },
        {
          question: "Czy mogę już korzystać z auth?",
          answer:
            "Tak, jeśli uzupełnisz zmienne środowiskowe Firebase. Mechanika logowania i sesji jest przygotowana w sposób produkcyjny.",
        },
      ]}
    />
  );
}
