'"use client";';

import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent } from "./card";
import { useEffect, useRef, useState } from "react";
import { ScaleDotsAnimation } from "./three-dots-animation";
import { Bot, Check, Copy, ThumbsUp, ThumbsDown } from "lucide-react";
import MarkdownRenderer from "./markdown-response";

export default function MessageChat({
  messages,
}: {
  messages: {
    message: string | null;
    sender: "user" | "bot";
    loading: boolean;
  }[];
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    // optional: only scroll if user is near bottom
    const nearBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 300;

    console.log("Scrolling to bottom, nearBottom:", nearBottom);
    console.log("el.scrollTop:", el.scrollTop);
    console.log("el.clientHeight:", el.clientHeight);
    console.log("el.scrollHeight:", el.scrollHeight);

    if (nearBottom) {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    }
  }, [messages]);
  return (
    <ScrollArea ref={scrollRef} className="h-full w-full p-2">
      {messages.map(({ message, sender, loading }, index) => (
        <div
          key={index}
          className={`flex w-full mb-2 animate-[slideUp_0.3s_ease-out] ${
            sender === "user" ? "justify-end" : "justify-start"
          }`}
          style={{
            animationFillMode: "forwards",
            animationDelay: `${index * 0.1}s`,
          }}
        >
          <Message text={message} sender={sender} loading={loading} />
        </div>
      ))}
    </ScrollArea>
  );
}

function Message({
  text,
  sender,
  loading,
}: {
  text: string | null;
  sender: "user" | "bot";
  loading: boolean;
}) {
  const isUser = sender === "user";
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState(false);
  return (
    <>
      {isUser ? (
        <Card
          className={`max-w-[80%] w-fit h-auto ${
            sender === "user" ? "bg-[#303030]" : "bg-neutral-900"
          } border border-[#383838] rounded-[18px]`}
        >
          <CardContent className="whitespace-pre-wrap break-words break-all">
            <div className="text-sm text-white">{text}</div>
          </CardContent>
        </Card>
      ) : (
        <div className="flex items-start gap-2">
          {/* Avatar */}
          <div className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold bg-black outline">
            <Bot />
          </div>
          {/* Bot message */}
          <div className="flex-1 flex-col text-sm text-white wrap-break-word">
            <MarkdownRenderer content={text || ""} />
            <div className="flex justify-start gap-x-2">
              <button
                // onClick={handleCopy}
                className="text-xs text-muted-foreground transition-colors flex items-center p-1 hover:bg-[#383838] hover:text-white rounded-md cursor-pointer"
              >
                {liked ? (
                  <>
                    <Check size={14} />
                    Liked
                  </>
                ) : (
                  <>
                    <ThumbsUp size={14} />
                  </>
                )}
              </button>
              <button
                // onClick={handleCopy}
                className="text-xs text-muted-foreground transition-colors flex items-center p-1 hover:bg-[#383838] hover:text-white rounded-md cursor-pointer"
              >
                {liked ? (
                  <>
                    <Check size={14} />
                    Liked
                  </>
                ) : (
                  <>
                    <ThumbsDown size={14} />
                  </>
                )}
              </button>
              <button
                // onClick={handleCopy}
                className="text-xs text-muted-foreground transition-colors flex items-center p-1 hover:bg-[#383838] hover:text-white rounded-md cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check size={14} />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
