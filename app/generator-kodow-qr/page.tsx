import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { SeoPage } from "@/components/seo-page";

export const metadata: Metadata = buildMetadata({
  title: "Generator kodów QR dla firm — QRex",
  description:
    "Prosty generator kodów QR w przygotowaniu. Dowiedz się, kiedy wystarczy darmowy kod QR, a kiedy potrzebujesz dynamicznego, nieznikającego QR z możliwością zmiany linku po druku.",
  pathname: "/generator-kodow-qr",
});

export default function GeneratorKodowQrPage() {
  return (
    <SeoPage
      eyebrow="Intencja narzędziowa"
      title="Generator kodów QR dla firm — QRex"
      lead="Jeśli wpisujesz „generator kodów QR”, najpewniej chcesz narzędzia, które rozwiązuje problem, a nie tylko generuje obrazek. QRex idzie dalej: ma być prostym systemem do trwałych kodów, krótkich linków i mierzenia skuteczności materiałów offline."
      quickAnswer={
        <>
          <p>
            Generator kodów QR to narzędzie, które tworzy kod prowadzący do strony, wizytówki, menu, formularza albo PDF.
          </p>
          <p className="mt-3">
            W QRex generator jest jeszcze w przygotowaniu, ale już teraz możesz zrozumieć, kiedy zwykły generator wystarcza, a
            kiedy potrzebujesz dynamicznego QR z możliwością zmiany linku po druku.
          </p>
        </>
      }
      ctas={[
        { label: "Dołącz do listy oczekujących", href: "/waitlist" },
        { label: "Zobacz darmowy generator", href: "/darmowy-generator-kodow-qr", variant: "secondary" },
      ]}
      sections={[
        {
          title: "Kiedy zwykły generator wystarczy?",
          body: (
            <>
              <p>
                Wystarczy, gdy tworzysz prosty kod statyczny do jednego adresu i nie planujesz później zmieniać celu. Takie
                rozwiązanie jest dobre przy jednorazowych materiałach, instrukcjach albo treściach, które mają żyć długo bez
                zmian.
              </p>
            </>
          ),
        },
        {
          title: "Kiedy zwykły generator to za mało?",
          body: (
            <>
              <p>To za mało, gdy QR trafia na drukowane materiały, które chcesz mierzyć albo aktualizować po publikacji.</p>
              <ul>
                <li>ulotki i plakaty;</li>
                <li>wizytówki;</li>
                <li>menu i karty dań;</li>
                <li>opakowania produktu;</li>
                <li>oferty PDF;</li>
                <li>formularze rezerwacji i leady.</li>
              </ul>
            </>
          ),
        },
        {
          title: "Dlaczego dynamiczny QR ma znaczenie?",
          body: (
            <>
              <p>
                Dynamiczny QR pozwala zmienić cel bez ponownego druku. To szczególnie ważne w małej firmie, gdy oferta, menu lub
                formularz zmieniają się częściej niż sam nośnik fizyczny.
              </p>
            </>
          ),
        },
      ]}
      comparison={{
        leftLabel: "Prosty generator QR",
        rightLabel: "QRex",
        rows: [
          {
            label: "Status",
            left: "Dobry do jednorazowych kodów statycznych.",
            right: "Generator i panel są w przygotowaniu, ale produkt jest projektowany pod trwałe QR i pomiar.",
          },
          {
            label: "Zmiana celu po druku",
            left: "Nie.",
            right: "Tak, to kluczowa obietnica produktu.",
          },
          {
            label: "Pomiar",
            left: "Często brak lub minimum.",
            right: "Prosta analityka bez konieczności znajomości GA4.",
          },
        ],
      }}
      checklist={[
        "Sprawdź, czy generator pozwala zmienić link po druku.",
        "Zobacz, czy masz prosty podgląd miejsca docelowego.",
        "Ustal, czy możesz mierzyć skany bez ciężkiego dashboardu.",
        "Unikaj podejrzanych shortlinków na materiałach drukowanych.",
      ]}
      faq={[
        {
          question: "Jak działa generator kodów QR?",
          answer:
            "Generator tworzy obrazek QR zakodowany statycznie albo przez warstwę dynamiczną, która później kieruje użytkownika do właściwego celu.",
        },
        {
          question: "Czy generator kodów QR w QRex jest już gotowy?",
          answer:
            "Nie. W tej wersji generator jest komunikowany uczciwie jako funkcja w przygotowaniu, a nie gotowy produkt do produkcji.",
        },
        {
          question: "Czy darmowy generator kodów QR wystarczy do firmy?",
          answer:
            "Tak, jeśli chcesz tylko prosty statyczny kod. Jeśli drukujesz materiały i chcesz możliwość zmiany celu, zwykle potrzebujesz czegoś więcej.",
        },
        {
          question: "Jaki generator kodów QR wybrać do wizytówki?",
          answer:
            "Do wizytówki zwykle najlepiej działa prosty, czytelny generator z dynamicznym celem albo krótką stroną startową, a nie sam przypadkowy link.",
        },
      ]}
      note={
        <>
          Jeśli interesuje Cię praktyczna strona tematu, zobacz też{" "}
          <a href="/kod-qr" className="font-medium text-foreground underline underline-offset-4">
            czym jest kod QR
          </a>{" "}
          oraz{" "}
          <a href="/darmowy-generator-kodow-qr" className="font-medium text-foreground underline underline-offset-4">
            darmowy generator kodów QR
          </a>
          .
        </>
      }
    />
  );
}
