'"use client";';


import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent } from "./card";
import { useEffect, useRef } from "react";

export default function MessageChat({
  messages,
}: {
  messages: { message: string; sender: "user" | "bot" }[];
}) {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return

    // optional: only scroll if user is near bottom
    const nearBottom =
      el.scrollTop + el.clientHeight >= el.scrollHeight - 300

      console.log("Scrolling to bottom, nearBottom:", nearBottom);
      console.log("el.scrollTop:", el.scrollTop);
      console.log("el.clientHeight:", el.clientHeight);
      console.log("el.scrollHeight:", el.scrollHeight);

    if (nearBottom) {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" })
    }
  }, [messages])
  return (
    <ScrollArea ref={scrollRef} className="h-[70vh] w-full whitespace-nowrap">
      {messages.map(({ message, sender }, index) => (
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
          <Message text={message} sender={sender} />
        </div>
      ))}
    </ScrollArea>
  );
}

function Message({ text, sender }: { text: string; sender: "user" | "bot" }) {
  return (
    <Card
      className={`w-full max-w-sm ${
        sender === "user" ? "bg-[#303030]" : "bg-neutral-900"
      } border border-[#383838] rounded-[18px]`}
    >
      <CardContent className="wrap-break-word whitespace-pre-wrap p-4">
        <p
          className={`text-sm ${
            sender === "user" ? "text-white" : "text-white"
          }`}
        >
          {text}
        </p>
      </CardContent>
    </Card>
  );
}
