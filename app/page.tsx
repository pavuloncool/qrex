import { ArrowRight, CheckCircle2, ShieldCheck, Gauge, Link2, Sparkles, Lock, BarChart3, Printer, Target } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { Badge } from "@/components/badge";
import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { Checklist } from "@/components/checklist";
import { ComparisonTable } from "@/components/comparison-table";
import { Container } from "@/components/container";
import { FAQ } from "@/components/faq";
import { SectionHeading } from "@/components/section-heading";
import { WaitlistForm } from "@/components/waitlist-form";

export const metadata = buildMetadata({
  title: "QRex — nieznikające kody QR dla małych firm",
  description:
    "Prosty system do trwałych kodów QR, krótkich linków i mierzenia skuteczności materiałów offline. Dla freelancerów, JDG i małych firm.",
  pathname: "/",
});

const faq = [
  {
    question: "Co daje QRex, jeśli generator kodów QR nie jest jeszcze gotowy?",
    answer:
      "Daje gotowy frontend, treść SEO/AEO, działające logowanie, waitlistę i crash course. Generator jest opisany uczciwie jako funkcja w przygotowaniu.",
  },
  {
    question: "Czy mogę już czytać poradnik?",
    answer:
      "Tak, teaser poradnika jest publiczny. Pełna treść crash-course jest chroniona i po poprawnym logowaniu otwiera się tylko dla zalogowanych użytkowników.",
  },
  {
    question: "Czy strona jest gotowa pod Vercel?",
    answer:
      "Tak. Routing, metadata, sitemap, robots.txt i architektura Next.js są przygotowane pod deployment na Vercel.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <Container className="py-16 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="max-w-2xl">
              <Badge className="mb-5">QR dla mikrofirm, JDG i lokalnych biznesów</Badge>
              <h1 className="font-display text-5xl font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">
                QR-y, które nie znikają.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
                Drukujesz kod raz. Cel możesz zmienić później. QRex pomaga małym firmom prowadzić klientów z ulotek, wizytówek,
                menu, opakowań i ofert PDF do właściwego miejsca online, bez skomplikowanego panelu i bez obowiązkowego GA4.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/poradnik">
                  Zobacz poradnik
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button href="/waitlist" variant="secondary">
                  Dołącz do listy oczekujących
                </Button>
                <Button href="/register" variant="outline">
                  Załóż konto
                </Button>
              </div>
              <div className="mt-8 flex flex-wrap gap-3 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  Projektowane z myślą o RODO
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2">
                  <Gauge className="h-4 w-4 text-primary" />
                  Statystyki zrozumiałe dla właściciela firmy
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2">
                  <Lock className="h-4 w-4 text-primary" />
                  QR nie znika po druku
                </span>
              </div>
            </div>

            <Card className="relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-transparent to-transparent" />
              <div className="relative space-y-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-card">
                    <Sparkles className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">QRex</div>
                    <div className="text-sm text-muted-foreground">Prosty system do materiałów offline</div>
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-border bg-background p-4">
                    <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Use case</div>
                    <p className="mt-2 text-sm leading-7">QR na ulotkę, wizytówkę, menu, opakowanie, pdf lub formularz.</p>
                  </div>
                  <div className="rounded-2xl border border-border bg-background p-4">
                    <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Obietnica</div>
                    <p className="mt-2 text-sm leading-7">Drukujesz raz. Link możesz zmienić później.</p>
                  </div>
                  <div className="rounded-2xl border border-border bg-background p-4">
                    <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Pomiar</div>
                    <p className="mt-2 text-sm leading-7">Widoczne skany, bez konieczności rozumienia GA4.</p>
                  </div>
                  <div className="rounded-2xl border border-border bg-background p-4">
                    <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Status</div>
                    <p className="mt-2 text-sm leading-7">Generator QR jest w przygotowaniu. Frontend i poradnik są gotowe.</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </Container>
      </section>

      <section className="border-y border-border/70 bg-card/60">
        <Container className="py-14">
          <SectionHeading
            eyebrow="Problem"
            title="Offline jest prosty. Pomiar offline zwykle już nie."
            description="QRex powstał dla firm, które drukują rzeczy, ale nie chcą tracić kontroli nad tym, dokąd prowadzi kod i czy cokolwiek działa."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {[
              "Wydrukowałem QR i boję się, że przestanie działać.",
              "Zmieniła się oferta, a druk już poszedł.",
              "Nie wiem, czy ulotka albo wizytówka działa.",
              "GA4 i UTM-y są zbyt trudne.",
              "Krótkie linki i QR-y budzą nieufność.",
              "Chcę prosty raport, nie kolejny dashboard.",
            ].map((item) => (
              <Card key={item} className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <p className="text-sm leading-7 text-foreground">{item}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16">
          <SectionHeading
            eyebrow="Co zyskujesz"
            title="Mniej kombinowania. Więcej kontroli nad tym, dokąd prowadzi kod."
          />
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {[
              {
                icon: Lock,
                title: "Nieznikające kody",
                body: "Kod ma prowadzić dalej nawet wtedy, gdy zmienisz link docelowy po druku.",
              },
              {
                icon: BarChart3,
                title: "Prosta analityka",
                body: "Widzisz, które materiały działają, bez uczenia się pełnego GA4 od zera.",
              },
              {
                icon: Link2,
                title: "Zmiana celu po druku",
                body: "Menu, oferta, formularz albo PDF mogą się zmienić bez ponownego drukowania.",
              },
              {
                icon: Printer,
                title: "Lepszy druk",
                body: "Osobne kody dla różnych nośników i jasny kontekst przy samym QR.",
              },
              {
                icon: ShieldCheck,
                title: "Projektowane pod RODO",
                body: "Bez agresywnego śledzenia na starcie i z czytelną architekturą danych.",
              },
              {
                icon: Target,
                title: "Poradnik w środku",
                body: "Crash course uczy, jak używać QR w firmie bez przepalania materiałów.",
              },
            ].map((feature) => (
              <Card key={feature.title}>
                <feature.icon className="h-5 w-5 text-primary" />
                <h3 className="mt-4 font-display text-xl font-semibold tracking-tight">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{feature.body}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-card/60">
        <Container className="py-16">
          <SectionHeading
            eyebrow="Statyczny vs dynamiczny QR"
            title="Różnica, która ma znaczenie po druku."
            description="Darmowy generator wystarczy do prostych, stałych adresów. Gdy nośnik jest fizyczny i link może się zmienić, dynamiczny QR jest bezpieczniejszy biznesowo."
          />
          <div className="mt-8">
            <ComparisonTable
              leftLabel="Statyczny QR"
              rightLabel="Dynamiczny QR"
              rows={[
                {
                  label: "Zmiana linku",
                  left: "Nie, trzeba wygenerować nowy kod.",
                  right: "Tak, bez ponownego druku.",
                },
                {
                  label: "Pomiar",
                  left: "Brak albo bardzo ograniczony.",
                  right: "Skan, czas, urządzenie, kampania.",
                },
                {
                  label: "Ryzyko po druku",
                  left: "Link jest zamrożony w obrazku.",
                  right: "Kod zachowujesz, zmieniasz tylko cel.",
                },
              ]}
            />
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16">
          <SectionHeading
            eyebrow="Generator kodów QR"
            title="Kiedy darmowy generator wystarczy, a kiedy potrzebujesz czegoś więcej?"
          />
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1fr]">
            <Card>
              <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Darmowy wystarczy, gdy</div>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-foreground">
                <li>tworzysz prosty kod statyczny do adresu, którego nie będziesz zmieniać;</li>
                <li>drukujesz jednorazowy materiał i nie potrzebujesz raportu;</li>
                <li>celem jest jedno kliknięcie, a nie pomiar kampanii;</li>
                <li>nie chcesz jeszcze prowadzić leadów ani kampanii offline.</li>
              </ul>
            </Card>
            <Card>
              <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Za mało, gdy</div>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-foreground">
                <li>QR trafia na ulotkę, wizytówkę, menu albo opakowanie;</li>
                <li>link może się zmienić po wydruku;</li>
                <li>chcesz wiedzieć, czy materiał zadziałał;</li>
                <li>potrzebujesz zaufania, własnej domeny i prostego raportu.</li>
              </ul>
            </Card>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/generator-kodow-qr">Generator kodów QR w przygotowaniu</Button>
            <Button href="/kod-qr" variant="secondary">
              Czym jest kod QR?
            </Button>
            <Button href="/waitlist" variant="outline">
              Dołącz do listy oczekujących
            </Button>
          </div>
        </Container>
      </section>

      <section className="border-y border-border/70 bg-card/60">
        <Container className="py-16">
          <SectionHeading
            eyebrow="Poradnik"
            title="Crash course dla ludzi, którzy drukują rzeczy i chcą wiedzieć, czy działały."
            description="Pełny kurs jest za logowaniem. Na stronie głównej pokazujemy tylko teaser i kierunek nauki."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {[
              "Co to jest kod QR i kiedy go używać.",
              "Statyczny vs dynamiczny QR bez technicznego żargonu.",
              "Jak sprawdzić, czy druk działa i co mierzyć.",
              "Jak używać QR na ulotce, wizytówce i menu.",
            ].map((item) => (
              <Card key={item}>
                <p className="text-sm leading-7">{item}</p>
              </Card>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/poradnik">Zobacz teaser poradnika</Button>
            <Button href="/login" variant="secondary">
              Zaloguj się, aby czytać poradnik
            </Button>
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16">
          <SectionHeading
            eyebrow="Co robić / czego unikać"
            title="Dobre kody QR są proste. Złe kody robią bałagan po druku."
          />
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <Checklist
              title="Rób"
              items={[
                "Dawaj jasne CTA przy kodzie.",
                "Testuj kod po wydruku.",
                "Prowadź do strony mobile-first.",
                "Używaj osobnych kodów dla różnych nośników.",
                "Mierz skany i konwersje.",
                "Pilnuj domeny docelowej.",
              ]}
            />
            <Checklist
              title="Unikaj"
              items={[
                "Samego podpisu „zeskanuj mnie”.",
                "Ciężkich PDF-ów na mobile.",
                "Jednego kodu do wszystkiego.",
                "Zbyt małego kodu w druku.",
                "Dziwnych shortlinków.",
                "Obietnic bez pokrycia.",
              ]}
            />
          </div>
        </Container>
      </section>

      <section className="bg-card/60">
        <Container className="py-16">
          <SectionHeading eyebrow="FAQ" title="Najczęstsze pytania" />
          <div className="mt-8">
            <FAQ items={faq} />
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16">
          <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
            <Card className="space-y-4">
              <Badge>Gotowe do użycia</Badge>
              <h2 className="font-display text-3xl font-semibold tracking-tight">Dołącz do listy oczekujących, jeśli chcesz pierwszego dostępu.</h2>
              <p className="text-base leading-8 text-muted-foreground">
                Generator kodów QR jest w przygotowaniu. Na tym etapie dowozimy front, treść, auth i porządną architekturę pod
                kolejny etap produktu.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button href="/waitlist">Zapisz się na listę oczekujących</Button>
                <Button href="/register" variant="secondary">
                  Załóż konto
                </Button>
              </div>
            </Card>

            <div id="waitlist">
              <WaitlistForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
