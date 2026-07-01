import Link from "next/link";
import { ArrowRight, LogIn, Sparkles } from "lucide-react";
import { Container } from "./container";
import { Button } from "./button";
import { site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 font-display text-lg font-semibold tracking-tight">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-border bg-card text-primary shadow-soft">
            <Sparkles className="h-5 w-5" />
          </span>
          <span>
            {site.name}
            <span className="ml-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">qrex.pl</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex">
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-muted-foreground transition hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button href={site.links.login} variant="ghost" size="sm" className="hidden sm:inline-flex">
            <LogIn className="h-4 w-4" />
            Zaloguj
          </Button>
          <Button href={site.links.waitlist} size="sm">
            Lista oczekujących
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </Container>
    </header>
  );
}
