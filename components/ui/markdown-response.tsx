import ReactMarkdown from "react-markdown"

interface MarkdownRendererProps {
  content: string
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  // 🔥 FIX: convert escaped JSON text → real Markdown
  const fixedContent = content
    .replace(/\\n/g, "\n")
    .replace(/\\t/g, "\t")
    .replace(/\\"/g, '"')
    .replace(/\\\\/g, "\\");

  console.log("Fixed Markdown Content:", fixedContent);

  return (
    <ReactMarkdown
      components={{
        p: ({ children }) => <p className="text-sm sm:text-base mb-2 last:mb-0 break-words">{children}</p>,
        h1: ({ children }) => <h1 className="text-lg font-bold mb-2 break-words">{children}</h1>,
        h2: ({ children }) => <h2 className="text-base font-bold mb-2 break-words">{children}</h2>,
        h3: ({ children }) => <h3 className="text-sm font-bold mb-2 break-words">{children}</h3>,

        ul: ({ children }) => <ul className="list-disc list-inside space-y-1 mb-2">{children}</ul>,
        ol: ({ children }) => <ol className="list-decimal list-inside space-y-1 mb-2">{children}</ol>,
        li: ({ children }) => <li className="text-sm sm:text-base break-words">{children}</li>,

        blockquote: ({ children }) => (
          <blockquote className="border-l-4 border-primary pl-4 italic my-2 opacity-80 break-words">
            {children}
          </blockquote>
        ),

        // ⭐ TABLE SUPPORT ⭐
        table: ({ children }) => (
          <div className="overflow-x-auto my-3">
            <table className="w-full border-collapse text-sm sm:text-base">
              {children}
            </table>
          </div>
        ),
        thead: ({ children }) => <thead className="bg-primary/10">{children}</thead>,
        tbody: ({ children }) => <tbody>{children}</tbody>,
        tr: ({ children }) => <tr className="border-b border-muted/40">{children}</tr>,
        th: ({ children }) => (
          <th className="px-3 py-2 text-left font-semibold text-primary whitespace-nowrap">
            {children}
          </th>
        ),
        td: ({ children }) => (
          <td className="px-3 py-2 whitespace-nowrap">
            {children}
          </td>
        ),

        code: (props) => {
          const { inline, children } = props as any;
          if (inline) {
            return (
              <code className="bg-primary/20 text-primary px-1.5 py-0.5 rounded text-xs font-mono break-all">
                {children}
              </code>
            );
          }
          return (
            <div className="my-2 rounded-lg overflow-hidden bg-black/50 border border-primary/20 w-full">
              <div className="bg-black/70 px-4 py-3 overflow-x-auto w-full">
                <code className="text-xs sm:text-sm font-mono text-primary/90 block whitespace-pre-wrap break-words">
                  {children}
                </code>
              </div>
            </div>
          );
        },

        a: ({ href, children }) => (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline break-words"
          >
            {children}
          </a>
        ),

        strong: ({ children }) => <strong className="font-bold break-words">{children}</strong>,
        em: ({ children }) => <em className="italic break-words">{children}</em>,
      }}
    >
      {fixedContent}
    </ReactMarkdown>
  );
}
