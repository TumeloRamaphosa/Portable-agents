import { collectAllServiceStatuses } from "@/lib/service-probes";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const services = await collectAllServiceStatuses();
  return NextResponse.json({ services });
}