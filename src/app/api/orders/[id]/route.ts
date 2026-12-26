import { NextResponse } from "next/server";
import { asc, eq } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { apiSession, assertOrderAccess } from "@/lib/auth";
import { handler } from "@/lib/http";
import { enrich, getOrderFull, portalOrder, updateOrder } from "@/lib/orders";

export const dynamic = "force-dynamic";

type Ctx = { params: { id: string } };

export const GET = handler(async (_req: Request, { params }: Ctx) => {
  const s = await apiSession();
  assertOrderAccess(s, params.id);
  const o = enrich(getOrderFull(params.id));
  let events = db.query.trackingEvents.findMany({ where: eq(schema.trackingEvents.orderId, params.id), orderBy: asc(schema.trackingEvents.createdAt) }).sync();
  if (s.role === "CLIENTE") events = events.filter((e) => e.visibleToClient);
  const out = s.role === "CLIENTE" ? portalOrder(o) : o;
  return NextResponse.json({ ...out, events });
});

export const PATCH = handler(async (req: Request, { params }: Ctx) => {
  const s = await apiSession(["ADMIN", "COMERCIAL", "DESPACHO", "CLIENTE"]);
  assertOrderAccess(s, params.id);
  const updated = updateOrder(s, params.id, await req.json());
  return NextResponse.json(s.role === "CLIENTE" ? portalOrder(getOrderFull(params.id)) : updated);
});
