"use client"

import type React from "react"

interface ReactMarkdownProps {
  content: string
}

export function ReactMarkdown({ content }: ReactMarkdownProps) {
  const parseMarkdown = (text: string) => {
    const lines = text.split("\n")
    const elements: React.ReactNode[] = []
    let codeBlockContent: string[] = []
    let inCodeBlock = false
    let codeLanguage = ""

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i]

      // Handle code blocks
      if (line.startsWith("```")) {
        if (!inCodeBlock) {
          inCodeBlock = true
          codeLanguage = line.slice(3).trim() || "text"
          codeBlockContent = []
        } else {
          inCodeBlock = false
          elements.push(
            <pre
              key={`code-${i}`}
              className="bg-card border border-border rounded-lg p-4 my-3 overflow-x-auto text-xs font-mono"
            >
              <code className="text-foreground">{codeBlockContent.join("\n")}</code>
            </pre>,
          )
        }
        continue
      }

      if (inCodeBlock) {
        codeBlockContent.push(line)
        continue
      }

      // Handle headings
      if (line.startsWith("## ")) {
        elements.push(
          <h2 key={`h2-${i}`} className="text-base font-semibold mt-3 mb-2 text-foreground">
            {line.slice(3).trim()}
          </h2>,
        )
        continue
      }

      if (line.startsWith("# ")) {
        elements.push(
          <h1 key={`h1-${i}`} className="text-lg font-bold mt-4 mb-2 text-foreground">
            {line.slice(2).trim()}
          </h1>,
        )
        continue
      }

      // Handle bold and italic
      if (line.startsWith("- ")) {
        elements.push(
          <li key={`li-${i}`} className="ml-4 my-1 list-disc">
            {parseInlineMarkdown(line.slice(2).trim())}
          </li>,
        )
        continue
      }

      // Empty lines
      if (line.trim() === "") {
        elements.push(<div key={`empty-${i}`} className="my-2" />)
        continue
      }

      // Regular paragraphs
      if (line.trim()) {
        elements.push(
          <p key={`p-${i}`} className="my-2">
            {parseInlineMarkdown(line)}
          </p>,
        )
      }
    }

    return elements
  }

  const parseInlineMarkdown = (text: string): React.ReactNode => {
    const parts: React.ReactNode[] = []
    let lastIndex = 0

    // Handle bold, italic, code, and links
    const regex = /\*\*(.*?)\*\*|_(.*?)_|`(.*?)`|\[(.*?)\]$$(.*?)$$/g
    let match

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push(text.slice(lastIndex, match.index))
      }

      if (match[1]) {
        // Bold
        parts.push(
          <strong key={parts.length} className="font-semibold">
            {match[1]}
          </strong>,
        )
      } else if (match[2]) {
        // Italic
        parts.push(
          <em key={parts.length} className="italic">
            {match[2]}
          </em>,
        )
      } else if (match[3]) {
        // Inline code
        parts.push(
          <code key={parts.length} className="bg-secondary text-foreground px-2 py-1 rounded text-xs font-mono">
            {match[3]}
          </code>,
        )
      } else if (match[4]) {
        // Links
        parts.push(
          <a
            key={parts.length}
            href={match[5]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            {match[4]}
          </a>,
        )
      }

      lastIndex = regex.lastIndex
    }

    if (lastIndex < text.length) {
      parts.push(text.slice(lastIndex))
    }

    return parts.length > 0 ? parts : text
  }

  return <div className="space-y-1">{parseMarkdown(content)}</div>
}
