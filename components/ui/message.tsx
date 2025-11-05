// '"use client";';

// import {
//   Card,
//   CardContent,
// } from "@/components/ui/card";
// import { ScrollArea } from "@/components/ui/scroll-area";

// export default function MessageChat({
//   messages,
// }: {
//   messages: { message: string; sender: "user" | "bot" }[];
// }) {
//   return (
//     <ScrollArea className="h-[75vh] w-full whitespace-nowrap">
//       {messages.map(({ message, sender }, index) => (
//         <div
//           key={index}
//           className={`flex w-full mb-2 animate-[slideUp_0.3s_ease-out] ${
//             sender === "user" ? "justify-end" : "justify-start"
//           }`}
//           style={{
//             animationFillMode: "forwards",
//             animationDelay: `${index * 0.1}s`,
//           }}
//         >
//           <Message text={message} sender={sender} />
//         </div>
//       ))}
//     </ScrollArea>
//   );
// }

// function Message({ text, sender }: { text: string; sender: "user" | "bot" }) {
//   return (
//     <Card
//       className={`w-full max-w-sm ${
//         sender === "user" ? "bg-[#303030]" : "bg-neutral-900"
//       } border border-[#383838] rounded-[18px]`}
//     >
//       <CardContent className="break-words whitespace-pre-wrap p-4">
//         <p
//           className={`text-sm ${
//             sender === "user" ? "text-white" : "text-white"
//           }`}
//         >
//           {text}
//         </p>
//       </CardContent>
//     </Card>
//   );
// }
