import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function MessageChat({ messages, sender }: { messages: string[]; sender: "user" | "bot" }) {
  return (
    <Card className={`w-full max-w-sm ${sender === "user" ? "bg-[#303030]" : "bg-neutral-900"} border border-[#383838] rounded-[18px]`}>
      <CardHeader>
        <CardDescription className="text-sm">
          {messages.join(" ")}
        </CardDescription>
      </CardHeader>
    </Card>
  );
}
