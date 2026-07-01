import type { PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

type AnswerBoxProps = PropsWithChildren<{
  title?: string;
  className?: string;
}>;

export function AnswerBox({ title = "W skrócie", className, children }: AnswerBoxProps) {
  return (
    <aside className={cn("rounded-3xl border border-primary/15 bg-primary/5 p-5 shadow-soft", className)}>
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">{title}</p>
      <div className="mt-3 text-sm leading-7 text-foreground">{children}</div>
    </aside>
  );
}
