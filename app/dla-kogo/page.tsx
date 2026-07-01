import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { SeoPage } from "@/components/seo-page";

export const metadata: Metadata = buildMetadata({
  title: "Dla kogo jest QRex?",
  description:
    "QRex powstaje dla freelancerów, JDG, mikrofirm, lokali usługowych i małych biznesów, które drukują rzeczy i chcą wiedzieć, czy działały.",
  pathname: "/dla-kogo",
});

export default function DlaKogoPage() {
  return (
    <SeoPage
      eyebrow="Segmenty i use case'y"
      title="Dla kogo jest QRex?"
      lead="QRex nie celuje w korporacyjny marketing automation. Ma być prosty dla ludzi, którzy drukują rzeczy i potrzebują zrozumiałego pomostu między offline i online."
      quickAnswer={
        <>
          <p>Najlepiej pasuje do freelancerów, JDG, mikrofirm, lokali usługowych, salonów, restauracji, eventów i małych marek.</p>
        </>
      }
      ctas={[
        { label: "Zobacz funkcje", href: "/funkcje" },
        { label: "Dołącz do listy oczekujących", href: "/waitlist", variant: "secondary" },
      ]}
      sections={[
        {
          title: "Freelancerzy i JDG",
          body: (
            <>
              <p>
                Portfolio, oferta PDF, kontakt, rezerwacja, case studies, lead magnet. QRex ma pomagać w prostym dowożeniu
                większej liczby wejść z tych samych materiałów.
              </p>
            </>
          ),
        },
        {
          title: "Lokale usługowe, beauty i horeca",
          body: (
            <>
              <p>
                Menu, rezerwacje, opinie Google, cennik, promocje i materiały na stolikach lub ladzie. Tu QR przynosi realną
                wartość, bo nośnik fizyczny żyje długo, a treść zmienia się częściej.
              </p>
            </>
          ),
        },
        {
          title: "Mikromarki i mały retail",
          body: (
            <>
              <p>
                QR na opakowaniu, wkładce, paragonie, katalogu albo ulotce. To prosta warstwa, która pozwala mierzyć
                działania offline bez budowania ciężkiej platformy od pierwszego dnia.
              </p>
            </>
          ),
        },
      ]}
      faq={[
        {
          question: "Czy QRex jest dla korporacji?",
          answer:
            "Nie w pierwszej kolejności. Produkt jest pisany pod małe firmy, gdzie prostota i zaufanie są ważniejsze niż ciężki dashboard.",
        },
        {
          question: "Czy mogę używać QRex do własnego brandu?",
          answer:
            "Tak. W przyszłości ważna będzie też własna domena i własny kontekst linku, aby materiał drukowany budził większe zaufanie.",
        },
      ]}
      checklist={[
        "Jeśli drukujesz rzeczy i chcesz wiedzieć, czy działały, to jest właściwy kierunek.",
        "Jeśli potrzebujesz dużej analityki korporacyjnej, to nie jest ten etap produktu.",
      ]}
    />
  );
}
