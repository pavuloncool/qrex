import type { PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

type CardProps = PropsWithChildren<{
  className?: string;
}>;

export function Card({ className, children }: CardProps) {
  return (
    <div className={cn("rounded-3xl border border-border bg-card/95 p-6 shadow-soft backdrop-blur", className)}>
      {children}
    </div>
  );
}
