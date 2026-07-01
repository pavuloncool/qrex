import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { getCourseMarkdown, getCourseToc } from "@/lib/course";
import { getSessionUser } from "@/lib/auth";
import { MarkdownRenderer } from "@/components/markdown-renderer";
import { ProtectedLayout } from "@/components/protected-layout";
import { TableOfContents } from "@/components/toc";
import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { Badge } from "@/components/badge";

export const metadata: Metadata = buildMetadata({
  title: "QR Crash Course",
  description: "Chroniony kurs o kodach QR dla firm. Dostęp po zalogowaniu.",
  pathname: "/poradnik/qr-crash-course",
  noIndex: true,
});

export const dynamic = "force-dynamic";

export default async function QrCrashCoursePage() {
  const user = await getSessionUser();

  if (!user) {
    redirect("/login?redirect=/poradnik/qr-crash-course");
  }

  const [markdown, toc] = await Promise.all([getCourseMarkdown(), getCourseToc()]);

  return (
    <ProtectedLayout
      title="QR Crash Course"
      description="Pełny kurs o kodach QR, statycznych i dynamicznych zastosowaniach oraz praktycznych zasadach użycia w małej firmie."
      sidebar={<TableOfContents items={toc} />}
    >
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <Badge>Po zalogowaniu</Badge>
        <Badge>Treść serwerowa</Badge>
        <Badge>Mobile-friendly</Badge>
      </div>
      <div className="mb-6 grid gap-4 lg:grid-cols-[1fr_auto]">
        <Card className="space-y-3">
          <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Dostęp</div>
          <p className="text-sm leading-7 text-muted-foreground">
            Zalogowano jako <span className="font-medium text-foreground">{user.email ?? "użytkownik"}</span>.
          </p>
        </Card>
        <div className="flex flex-wrap items-start gap-3">
          <Button href="/account" variant="secondary">
            Przejdź do konta
          </Button>
          <Button href="/waitlist" variant="outline">
            Lista oczekujących
          </Button>
        </div>
      </div>
      <MarkdownRenderer markdown={markdown} />
    </ProtectedLayout>
  );
}
