import type { PropsWithChildren, ReactNode } from "react";
import { ArrowRight, Lock } from "lucide-react";
import Link from "next/link";
import { Container } from "./container";
import { Card } from "./card";

type ProtectedLayoutProps = PropsWithChildren<{
  title: string;
  description: string;
  sidebar?: ReactNode;
}>;

export function ProtectedLayout({ title, description, sidebar, children }: ProtectedLayoutProps) {
  return (
    <Container className="py-12 lg:py-16">
      <div className="mb-8 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1">
          <Lock className="h-4 w-4 text-primary" />
          Treść chroniona
        </span>
        <span>{description}</span>
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px]">
        <Card className="min-w-0">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-4xl font-semibold tracking-tight text-balance">{title}</h1>
              <p className="mt-3 max-w-2xl text-base leading-8 text-muted-foreground">{description}</p>
            </div>
            <Link
              href="/account"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium transition hover:border-primary/40 hover:bg-accent/50"
            >
              Przejdź do konta
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          {children}
        </Card>

        <div className="lg:pt-1">{sidebar}</div>
      </div>
    </Container>
  );
}
