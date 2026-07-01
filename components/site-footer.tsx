import Link from "next/link";
import { Container } from "./container";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 bg-card/70">
      <Container className="grid gap-8 py-12 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div className="space-y-3">
          <div className="font-display text-xl font-semibold tracking-tight">{site.name}</div>
          <p className="max-w-md text-sm leading-7 text-muted-foreground">{site.description}</p>
        </div>
        <div className="space-y-3">
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">Nawigacja</div>
          <div className="flex flex-col gap-2">
            {site.nav.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-muted-foreground transition hover:text-foreground">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="space-y-3">
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">Prawne</div>
          <div className="flex flex-col gap-2">
            {site.footer.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-muted-foreground transition hover:text-foreground">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
