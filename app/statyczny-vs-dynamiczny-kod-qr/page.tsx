import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { SeoPage } from "@/components/seo-page";

export const metadata: Metadata = buildMetadata({
  title: "Statyczny vs dynamiczny kod QR — różnica, która ma znaczenie po druku",
  description:
    "Porównanie statycznego i dynamicznego QR dla firm. Sprawdź, kiedy prosty kod wystarczy, a kiedy potrzebujesz zmiany linku po druku i prostego pomiaru.",
  pathname: "/statyczny-vs-dynamiczny-kod-qr",
});

export default function StatycznyVsDynamicznyPage() {
  return (
    <SeoPage
      eyebrow="Porównanie"
      title="Statyczny vs dynamiczny kod QR — różnica, która ma znaczenie po druku"
      lead="To jedna z najważniejszych decyzji przy QR. Jeśli kod ma żyć w druku, różnica między statycznym i dynamicznym często decyduje o tym, czy po kampanii wydrukujesz wszystko od nowa."
      quickAnswer={
        <>
          <p>
            Statyczny QR jest prosty i trwały, ale nieedytowalny. Dynamiczny daje zmianę celu po druku i zwykle lepszy pomiar.
          </p>
        </>
      }
      ctas={[
        { label: "Zobacz kod QR", href: "/kod-qr" },
        { label: "Zobacz generator", href: "/generator-kodow-qr", variant: "secondary" },
      ]}
      sections={[
        {
          title: "Kiedy wybrać statyczny?",
          body: (
            <>
              <p>Gdy potrzebujesz jednego prostego linku, który nie będzie się zmieniał.</p>
            </>
          ),
        },
        {
          title: "Kiedy wybrać dynamiczny?",
          body: (
            <>
              <p>
                Gdy kod ma żyć na wizytówkach, ulotkach, menu albo opakowaniach i chcesz później zmieniać cel bez ponownego
                druku.
              </p>
            </>
          ),
        },
      ]}
      checklist={[
        "Stały link i brak zmian = statyczny QR.",
        "Druk i możliwość edycji po czasie = dynamiczny QR.",
      ]}
      faq={[
        {
          question: "Czy mogę zmienić link w kodzie QR po wydrukowaniu?",
          answer:
            "Tylko wtedy, gdy używasz dynamicznego modelu lub własnej warstwy przekierowań. Statyczny kod jest zamrożony na stałe.",
        },
        {
          question: "Co jest bezpieczniejsze biznesowo?",
          answer:
            "Przy materiałach drukowanych zwykle bezpieczniejszy jest dynamiczny model, bo daje możliwość korekty bez ponownego druku.",
        },
      ]}
    />
  );
}
