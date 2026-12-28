import { NextResponse, type NextRequest } from "next/server";
import { apiSession } from "@/lib/auth";
import { handler } from "@/lib/http";
import { createOrder, portalOrder } from "@/lib/orders";
import { listOrders } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const GET = handler(async (req: NextRequest) => {
  const s = await apiSession();
  const p = req.nextUrl.searchParams;
  const rows = listOrders(s, {q:p.get("q") || "",clientId:p.get("clientId") || "",status:p.get("status") || "",incident:p.get("incident") || ""});
  return NextResponse.json(s.role === "CLIENTE" ? rows.map(portalOrder) : rows);
});

/** POST /api/orders — crea una orden (comercial/operaciones o cliente desde el portal) */
export const POST = handler(async (req: Request) => {
  const s = await apiSession(["ADMIN", "COMERCIAL", "DESPACHO", "CLIENTE"]);
  const body = await req.json();
  if (s.role === "CLIENTE") body.clientId = s.clientId;
  const order = await createOrder(s, body, s.role === "CLIENTE" ? "PORTAL_CLIENTE" : "COMERCIAL");
  return NextResponse.json(order, { status: 201 });
});
