import { NextResponse } from "next/server";
import { getInstruments } from "@/lib/queries/instruments";

export async function GET() {
  return NextResponse.json(await getInstruments());
}
