import { ChevronDown } from "lucide-react";

export type FaqItem = {
  question: string;
  answer: string;
};

type FaqProps = {
  items: FaqItem[];
};

export function FAQ({ items }: FaqProps) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <details key={item.question} className="group rounded-3xl border border-border bg-card p-5 shadow-soft">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
            <span>{item.question}</span>
            <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition group-open:rotate-180" />
          </summary>
          <div className="mt-4 text-sm leading-7 text-muted-foreground">{item.answer}</div>
        </details>
      ))}
    </div>
  );
}
