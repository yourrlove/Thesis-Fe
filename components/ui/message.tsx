'"use client";';

import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent } from "./card";
import { useEffect, useRef } from "react";
import { ScaleDotsAnimation } from "./three-dots-animation";
import { ReactMarkdown } from "./markdown-response";

export default function MessageChat({
  messages,
}: {
  messages: { message: string | null; sender: "user" | "bot"; loading: boolean }[];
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
    <ScrollArea ref={scrollRef} className="h-full w-full whitespace-nowrap">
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
  const isUser = sender === "user"
  return (
    <>
      {isUser ? (
        <Card
          className={`w-auto h-auto max-w-sm ${
            sender === "user" ? "bg-[#303030]" : "bg-neutral-900"
          } border border-[#383838] rounded-[18px]`}
        >
          <CardContent className="whitespace-pre-wrap wrap-break-word">
            <div className="whitespace-pre-wrap wrap-break-word text-sm text-white">
                <span className="text-sm">{text}</span>
            </div>
          </CardContent>
        </Card>
      ) : (
        <ReactMarkdown content={text || ""} />
      )}
    </>
  );
}
