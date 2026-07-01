import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { SeoPage } from "@/components/seo-page";

export const metadata: Metadata = buildMetadata({
  title: "Darmowy generator kodów QR — kiedy wystarczy, a kiedy nie?",
  description:
    "Darmowy generator QR sprawdzi się przy prostych kodach statycznych. Zobacz, kiedy warto użyć dynamicznego kodu QR, który pozwala zmienić link po wydrukowaniu materiałów.",
  pathname: "/darmowy-generator-kodow-qr",
});

export default function DarmowyGeneratorKodowQrPage() {
  return (
    <SeoPage
      eyebrow="Intencja porównawcza"
      title="Darmowy generator kodów QR — kiedy wystarczy, a kiedy nie?"
      lead="Jeśli szukasz „darmowy generator kodów QR”, najpierw odpowiedz sobie na jedno pytanie: czy kod ma być jednorazowy, czy ma żyć na materiałach drukowanych, których nie chcesz wymieniać po każdej zmianie linku?"
      quickAnswer={
        <>
          <p>
            Darmowy generator kodów QR wystarczy, gdy tworzysz prosty kod statyczny do adresu, który nie będzie się zmieniał.
          </p>
          <p className="mt-3">
            Problem zaczyna się wtedy, gdy kod trafia na ulotkę, menu, opakowanie albo wizytówkę. Jeśli po druku zmieni się
            link, oferta albo formularz, zwykły kod trzeba wygenerować i wydrukować od nowa.
          </p>
        </>
      }
      ctas={[
        { label: "Zobacz poradnik QR dla firm", href: "/poradnik" },
        { label: "Dołącz do listy oczekujących", href: "/waitlist", variant: "secondary" },
        { label: "Załóż konto i czytaj crash-course", href: "/register", variant: "outline" },
      ]}
      sections={[
        {
          title: "Kiedy darmowy generator kodów QR wystarczy?",
          body: (
            <>
              <p>
                Wystarczy wtedy, gdy chcesz jeden kod do jednego adresu i nie potrzebujesz żadnych zmian po druku. To dobry
                wybór do prostych, trwałych zastosowań, gdzie najważniejsza jest szybkość i brak dodatkowych kosztów.
              </p>
            </>
          ),
        },
        {
          title: "Jakie są ograniczenia darmowych generatorów?",
          body: (
            <>
              <p>Darmowy nie zawsze znaczy bez ryzyka. Ograniczenia zwykle pojawiają się w trzech miejscach:</p>
              <ul>
                <li>brak możliwości zmiany celu po wydruku;</li>
                <li>brak lub bardzo skromna analityka;</li>
                <li>krótsza kontrola nad zaufaniem do domeny i linku.</li>
              </ul>
            </>
          ),
        },
        {
          title: "Dlaczego „darmowy” nie zawsze znaczy „bez ryzyka”?",
          body: (
            <>
              <p>
                Jeśli kod trafia na nośnik fizyczny, koszt błędu jest wyższy niż koszt samego narzędzia. Pomyłka w linku, zmiana
                oferty albo wygaśnięcie usługi może oznaczać ponowny druk i stratę czasu.
              </p>
            </>
          ),
        },
      ]}
      comparison={{
        leftLabel: "Darmowy generator",
        rightLabel: "Dynamiczny QRex",
        rows: [
          {
            label: "Koszt startu",
            left: "Niski.",
            right: "Start od waitlisty i przyszłego panelu.",
          },
          {
            label: "Zmiana celu po druku",
            left: "Zwykle nie.",
            right: "Tak, to główna wartość produktu.",
          },
          {
            label: "Użycie biznesowe",
            left: "Prosty, jednorazowy kod.",
            right: "Materiały drukowane, które mają żyć i być mierzalne.",
          },
        ],
      }}
      checklist={[
        "Sprawdź, czy kod będzie używany na materiałach drukowanych.",
        "Pomyśl, czy link może się zmienić po kampanii.",
        "Zobacz, czy potrzebujesz prostego raportu skanów.",
        "Nie używaj darmowego narzędzia tylko dlatego, że jest darmowe.",
      ]}
      faq={[
        {
          question: "Czy darmowy generator kodów QR wystarczy do firmy?",
          answer:
            "Tak, jeśli chcesz prosty kod statyczny i nie potrzebujesz zmiany linku po druku. Do materiałów drukowanych częściej przydaje się jednak dynamiczny model.",
        },
        {
          question: "Czy darmowy generator kodów QR jest bezpieczny?",
          answer:
            "Bezpieczny może być sam kod, ale ryzyko pojawia się przy zmianie celu, znikającej usłudze albo braku jasnej informacji, dokąd prowadzi link.",
        },
        {
          question: "Czy kod QR może przestać działać?",
          answer:
            "Tak, jeśli strona docelowa zniknie albo dynamiczna usługa przestanie obsługiwać przekierowanie. Dlatego warto czytać warunki narzędzia, którego używasz.",
        },
        {
          question: "Czy QR z Canvy nadaje się do biznesu?",
          answer:
            "Może wystarczyć do jednorazowego użycia. Do materiałów, które muszą żyć dłużej i być mierzalne, zwykle lepszy jest dedykowany system.",
        },
      ]}
      note={
        <>
          Jeśli szukasz praktycznej odpowiedzi, zobacz też{" "}
          <a href="/generator-kodow-qr" className="font-medium text-foreground underline underline-offset-4">
            generator kodów QR dla firm
          </a>{" "}
          i{" "}
          <a href="/kod-qr" className="font-medium text-foreground underline underline-offset-4">
            czym jest kod QR
          </a>
          .
        </>
      }
    />
  );
}
