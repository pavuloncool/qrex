import { Card } from "./card";

export type ComparisonRow = {
  label: string;
  left: string;
  right: string;
};

type ComparisonTableProps = {
  title?: string;
  leftLabel: string;
  rightLabel: string;
  rows: ComparisonRow[];
};

export function ComparisonTable({ title = "Porównanie", leftLabel, rightLabel, rows }: ComparisonTableProps) {
  return (
    <Card className="overflow-hidden p-0">
      <div className="border-b border-border px-6 py-4">
        <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">{title}</div>
      </div>
      <div className="grid grid-cols-[1.1fr_1fr_1fr] gap-px bg-border text-sm">
        <div className="bg-card px-4 py-3 font-medium text-muted-foreground">Cecha</div>
        <div className="bg-card px-4 py-3 font-medium text-muted-foreground">{leftLabel}</div>
        <div className="bg-card px-4 py-3 font-medium text-muted-foreground">{rightLabel}</div>
        {rows.map((row) => (
          <div key={row.label} className="contents">
            <div className="bg-card px-4 py-4 font-medium">{row.label}</div>
            <div className="bg-card px-4 py-4 leading-7 text-muted-foreground">{row.left}</div>
            <div className="bg-card px-4 py-4 leading-7 text-muted-foreground">{row.right}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}
