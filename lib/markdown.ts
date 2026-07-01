import { slugify } from "./utils";

export type TocItem = {
  id: string;
  title: string;
  level: number;
};

export function extractToc(markdown: string, maxLevel = 3): TocItem[] {
  return markdown
    .split("\n")
    .flatMap((line) => {
      const match = /^(#{1,6})\s+(.+)$/.exec(line.trim());
      if (!match) return [];
      const level = match[1].length;
      if (level > maxLevel) return [];
      const title = match[2].replace(/\s+#*$/, "").trim();
      return [
        {
          id: slugify(title),
          title,
          level,
        },
      ];
    });
}

export function previewMarkdown(markdown: string, maxBlocks = 3) {
  const blocks = markdown
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean);
  return blocks.slice(0, maxBlocks).join("\n\n");
}
