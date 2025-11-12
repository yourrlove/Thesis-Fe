import { NextRequest, NextResponse } from "next/server";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ table_name: string }> }
) {
  const { table_name } = await context.params;

  const result = await fetch(`http://localhost:8000/tables/${table_name}`);
  const data = await result.json();

  return NextResponse.json(data["data"]);
}