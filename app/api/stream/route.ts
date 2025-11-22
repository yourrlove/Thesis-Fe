import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    const url = "http://localhost:8000/chatbot/stream";
      const userBody = await req.json();
    const upstream = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userBody),
    });

  // Create a new readable stream to forward SSE
    const readable = new ReadableStream({
        async start(controller) {
        const decoder = new TextDecoder();
        const encoder = new TextEncoder();

        const reader = upstream.body!.getReader();

        while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            // relay chunks to client
            controller.enqueue(value);
        }

        controller.close();
        },
    });

    return new Response(readable, {
        headers: {
        "Content-Type": "text/plain",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
        },
    });
}