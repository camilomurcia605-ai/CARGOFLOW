import { NextResponse } from "next/server";
import { apiSession } from "@/lib/auth";
import { handler } from "@/lib/http";
import { computeKpis } from "@/lib/kpis";

export const dynamic = "force-dynamic";

export const GET = handler(async () => {
  const s = await apiSession();
  const k = computeKpis(s.tenantId, s.role === "CLIENTE" ? s.clientId : null);
  return NextResponse.json(s.role === "CLIENTE" ? { active:k.active, enRuta:k.enRuta, incidents:k.incidents, onTimeRate:k.onTimeRate, receivables:k.receivables, receivablesCount:k.receivablesCount, byStatus:k.byStatus, series:k.series } : k);
});
