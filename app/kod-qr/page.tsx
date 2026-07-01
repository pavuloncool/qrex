import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { SeoPage } from "@/components/seo-page";

export const metadata: Metadata = buildMetadata({
  title: "Kod QR — co to jest, jak działa i jak używać go w firmie?",
  description:
    "Kod QR może prowadzić do strony, menu, formularza, pliku PDF, opinii Google albo płatności. Sprawdź, jak używać QR w małej firmie i czego unikać.",
  pathname: "/kod-qr",
});

export default function KodQrPage() {
  return (
    <SeoPage
      eyebrow="Intencja informacyjna"
      title="Kod QR — co to jest, jak działa i jak używać go w firmie?"
      lead="Szukasz prostej odpowiedzi na pytanie „kod QR”? Tu dostajesz ją od razu, bez żargonu. Kod QR to po prostu dwuwymiarowy kod, który po zeskanowaniu może otworzyć stronę, formularz, menu, wizytówkę, plik PDF albo opinię Google."
      quickAnswer={
        <>
          <p>
            Kod QR to dwuwymiarowy kod, który po zeskanowaniu telefonem może otworzyć stronę, formularz, menu, wizytówkę,
            plik PDF, płatność albo opinię Google.
          </p>
          <p className="mt-3">
            W biznesie najważniejsze jest to, czy kod jest statyczny, czy dynamiczny, bo od tego zależy, czy możesz zmienić
            jego cel po wydruku.
          </p>
        </>
      }
      ctas={[
        { label: "Zobacz poradnik", href: "/poradnik" },
        { label: "Dołącz do listy oczekujących", href: "/waitlist", variant: "secondary" },
      ]}
      sections={[
        {
          title: "Czym jest kod QR?",
          body: (
            <>
              <p>
                Kod QR działa jak szybki most między offline a online. Wystarczy aparat w telefonie i użytkownik może od razu
                przejść do treści, którą przygotowałeś. To może być link do strony, formularz kontaktowy, menu restauracji,
                wizytówka vCard, plik PDF albo bezpośredni link do opinii Google.
              </p>
              <p>
                Dla małej firmy najważniejsze nie jest samo „posiadanie QR”, tylko to, czy użytkownik po skanie robi jedną,
                konkretną rzecz.
              </p>
            </>
          ),
        },
        {
          title: "Gdzie kod QR ma sens?",
          body: (
            <>
              <p>Najlepiej działa tam, gdzie masz fizyczny nośnik i chcesz skrócić drogę do akcji.</p>
              <ul>
                <li>wizytówka: szybki kontakt lub portfolio;</li>
                <li>ulotka: landing page, oferta, zapis;</li>
                <li>menu: wersja mobilna i aktualne pozycje;</li>
                <li>opakowanie: instrukcja, historia produktu, bonus;</li>
                <li>PDF: brief, ofertowanie, case study, cennik;</li>
                <li>opinie Google: mniej tarcia przy proszeniu o recenzję.</li>
              </ul>
            </>
          ),
        },
        {
          title: "Czy kod QR może przestać działać?",
          body: (
            <>
              <p>
                Tak, jeśli zniknie strona docelowa, skończy się usługa pośrednicząca albo ktoś zmieni adres bez aktualizacji
                materiału. W praktyce właśnie dlatego dynamiczny QR bywa bezpieczniejszy biznesowo niż statyczny.
              </p>
              <p>
                Statyczny kod działa tak długo, jak działa zakodowany link. Dynamiczny pozwala zmienić cel po wydruku, bez
                ponownego drukowania całej partii materiałów.
              </p>
            </>
          ),
        },
      ]}
      checklist={[
        "Daj jasny podpis przy kodzie, np. „Zobacz cennik” albo „Pobierz menu”.",
        "Testuj kod po wydruku na telefonie z aparatem.",
        "Prowadź użytkownika do strony mobile-first.",
        "Używaj osobnych kodów dla różnych materiałów.",
        "Nie kieruj ciężkich plików PDF bezpośrednio na pierwszy ekran.",
      ]}
      faq={[
        {
          question: "Co to jest kod QR?",
          answer:
            "Kod QR to dwuwymiarowy kod, który po zeskanowaniu telefonem może otworzyć stronę, formularz, menu, wizytówkę, PDF albo płatność.",
        },
        {
          question: "Jaki kod QR wybrać do wizytówki?",
          answer:
            "Do wizytówki zwykle najlepszy jest prosty, czytelny QR prowadzący do kontaktu, portfolio albo strony z krótkim wyborem akcji.",
        },
        {
          question: "Czy kod QR może wygasnąć?",
          answer:
            "Sam obrazek nie wygasa, ale może przestać działać link po stronie docelowej albo warstwa pośrednia, jeśli używasz dynamicznego QR.",
        },
        {
          question: "Czy kod QR powinien prowadzić do PDF-a?",
          answer:
            "Może, ale zwykle lepiej jest prowadzić do lekkiej strony mobilnej, a dopiero stamtąd udostępnić PDF, jeśli naprawdę jest potrzebny.",
        },
      ]}
      note={
        <>
          Chcesz przejść od teorii do praktyki? Zobacz{" "}
          <a href="/generator-kodow-qr" className="font-medium text-foreground underline underline-offset-4">
            generator kodów QR dla firm
          </a>{" "}
          albo{" "}
          <a href="/darmowy-generator-kodow-qr" className="font-medium text-foreground underline underline-offset-4">
            darmowy generator kodów QR
          </a>
          .
        </>
      }
    />
  );
}
