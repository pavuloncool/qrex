import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { SeoPage } from "@/components/seo-page";

export const metadata: Metadata = buildMetadata({
  title: "Dynamiczny kod QR — kiedy ma sens i czym różni się od statycznego?",
  description:
    "Dynamiczny kod QR pozwala zmienić cel po druku i mierzyć skany. Sprawdź, kiedy ma sens w małej firmie, a kiedy prosty statyczny kod wystarczy.",
  pathname: "/dynamiczny-kod-qr",
});

export default function DynamicznyKodQrPage() {
  return (
    <SeoPage
      eyebrow="SEO / edukacja"
      title="Dynamiczny kod QR — kiedy ma sens i czym różni się od statycznego?"
      lead="Dynamiczny kod QR jest przydatny wtedy, gdy link może się zmienić po druku i chcesz zachować ten sam obrazek. To jest dokładnie ten przypadek, w którym zwykły generator bywa za mały."
      quickAnswer={
        <>
          <p>
            Dynamiczny kod QR to kod, który prowadzi przez warstwę pośrednią, dzięki czemu możesz zmienić cel bez ponownego
            drukowania materiałów.
          </p>
        </>
      }
      ctas={[
        { label: "Statyczny vs dynamiczny", href: "/statyczny-vs-dynamiczny-kod-qr" },
        { label: "Dołącz do listy oczekujących", href: "/waitlist", variant: "secondary" },
      ]}
      sections={[
        {
          title: "Kiedy dynamiczny QR ma sens?",
          body: (
            <>
              <p>Najbardziej wtedy, gdy QR trafia na nośnik fizyczny i chcesz zachować kontrolę po druku.</p>
              <ul>
                <li>menu w restauracji;</li>
                <li>wizytówki;</li>
                <li>ulotki i plakaty;</li>
                <li>opakowania;</li>
                <li>oferty PDF i kampanie sezonowe.</li>
              </ul>
            </>
          ),
        },
        {
          title: "Dlaczego jest ważny?",
          body: (
            <>
              <p>
                Zmieniasz adres, ofertę albo formularz, ale nie musisz wyrzucać całego nakładu. To oszczędza czas, pieniądze i
                nerwy.
              </p>
            </>
          ),
        },
      ]}
      checklist={[
        "Jeśli drukujesz raz i zmieniasz cel później, dynamiczny QR ma sens.",
        "Jeśli chcesz tylko prosty, stały link, statyczny kod może wystarczyć.",
      ]}
      faq={[
        {
          question: "Czym różni się statyczny i dynamiczny QR?",
          answer:
            "Statyczny ma docelowy adres wpisany na stałe w sam kod. Dynamiczny ma warstwę pośrednią, więc możesz później zmienić cel.",
        },
        {
          question: "Czy dynamiczny kod QR może przestać działać?",
          answer:
            "Tak, jeśli usługa pośrednicząca przestanie go obsługiwać. Dlatego ważna jest jasna polityka produktu i trwałe przekierowania.",
        },
      ]}
    />
  );
}
