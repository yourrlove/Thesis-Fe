import { Bot } from "lucide-react";

export function TypingIndicator() {
  return (
    <div className="flex w-full mb-auto p-2 gap-3 animate-in fade-in-50 slide-in-from-bottom-2 duration-300">
      {/* Avatar */}
      <div className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold bg-black outline">
          <Bot />
      </div>

      {/* Typing dots */}
      <div className="flex items-center gap-1.5 pt-1">
        <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "0ms" }} />
        <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "150ms" }} />
        <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "300ms" }} />
      </div>
    </div>
  )
}
