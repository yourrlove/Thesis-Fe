import { NextResponse } from "next/server";

export async function GET() {
  const url = `http://localhost:8000/tables`;
  const result = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
    }
  });
  console.log("wrong")
  if (!result.ok) {
    return NextResponse.json({ error: "Failed to fetch table list" }, { status: 500 });
  }

  const data = await result.json();
  return NextResponse.json(data);
}


