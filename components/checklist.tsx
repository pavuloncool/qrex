import { Check } from "lucide-react";
import { Card } from "./card";

type ChecklistProps = {
  title?: string;
  items: string[];
};

export function Checklist({ title = "Checklist", items }: ChecklistProps) {
  return (
    <Card>
      <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">{title}</div>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-7 text-foreground">
            <Check className="mt-1 h-4 w-4 shrink-0 text-primary" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
