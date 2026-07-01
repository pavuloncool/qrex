import ReactMarkdown from "react-markdown";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/utils";

type MarkdownRendererProps = {
  markdown: string;
  className?: string;
};

export function MarkdownRenderer({ markdown, className }: MarkdownRendererProps) {
  return (
    <div className={cn("prose-qrex max-w-none", className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[
          rehypeSlug,
          [
            rehypeAutolinkHeadings,
            {
              behavior: "wrap",
            },
          ],
        ]}
        components={{
          h1: ({ children }) => <h1 className="mb-4 mt-0 font-display text-4xl font-semibold tracking-tight">{children}</h1>,
          h2: ({ children }) => <h2>{children}</h2>,
          h3: ({ children }) => <h3>{children}</h3>,
          p: ({ children }) => <p className="my-4 leading-8 text-foreground">{children}</p>,
          ul: ({ children }) => <ul className="my-4 space-y-2">{children}</ul>,
          ol: ({ children }) => <ol className="my-4 space-y-2">{children}</ol>,
          li: ({ children }) => <li className="leading-7">{children}</li>,
          blockquote: ({ children }) => <blockquote>{children}</blockquote>,
          a: ({ children, href }) => (
            <a href={href} className="font-medium text-primary">
              {children}
            </a>
          ),
          pre: ({ children }) => (
            <pre className="my-6 overflow-x-auto rounded-2xl border border-border bg-muted/40 p-4 text-sm leading-7">
              {children}
            </pre>
          ),
          code: ({ children, className }) => (
            <code className={cn("rounded bg-muted px-1.5 py-0.5 font-mono text-[0.9em]", className)}>{children}</code>
          ),
          table: ({ children }) => (
            <div className="my-6 overflow-x-auto rounded-2xl border border-border">
              <table className="w-full border-collapse text-sm">{children}</table>
            </div>
          ),
          th: ({ children }) => <th className="border-b border-border bg-muted px-4 py-3 text-left font-semibold">{children}</th>,
          td: ({ children }) => <td className="border-b border-border px-4 py-3 align-top">{children}</td>,
          hr: () => <hr className="my-8 border-border" />,
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
