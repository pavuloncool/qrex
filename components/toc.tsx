import type { TocItem } from "@/lib/markdown";
import { Card } from "./card";

type TocProps = {
  items: TocItem[];
};

export function TableOfContents({ items }: TocProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <Card className="sticky top-24">
      <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Spis treści</div>
      <nav className="mt-4 flex flex-col gap-2">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={item.level === 2 ? "text-sm font-medium text-foreground" : "ml-3 text-sm text-muted-foreground"}
          >
            {item.title}
          </a>
        ))}
      </nav>
    </Card>
  );
}
