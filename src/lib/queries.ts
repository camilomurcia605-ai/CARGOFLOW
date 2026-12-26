import { and, inArray, sql, asc, desc, eq, gte, like, lte, or, type SQL } from "drizzle-orm";
import { db, schema } from "./db";
import { orderScope, type Session } from "./auth";
import { orderWith, toSnapshot } from "./orders";
import { ACTIVE_STATUSES, detectAnomalies, isStatus } from "./domain";

export type OrderFilters = { active?: string; status?: string; q?: string; incident?: string; clientId?: string; from?: Date; to?: Date };

/** Consulta de órdenes para vistas de servidor (respeta tenant y cliente) */
function conditions(s: Session, f: OrderFilters) {
  const O = schema.serviceOrders;
  const c: SQL[] = [orderScope(s)];
  if (f.status && isStatus(f.status)) c.push(eq(O.status, f.status));
  if (f.active === "1" || f.incident === "1") c.push(inArray(O.status, ACTIVE_STATUSES));
  if (f.incident === "1") c.push(eq(O.hasIncident, true));
  if (typeof f.clientId === "string" && f.clientId && s.role !== "CLIENTE") c.push(eq(O.clientId, f.clientId));
  if (f.from instanceof Date) c.push(gte(O.loadDate, f.from));
  if (f.to instanceof Date) c.push(lte(O.loadDate, f.to));
  if (typeof f.q === "string" && f.q.trim()) {
    const q = `%${f.q.trim()}%`;
    c.push(or(like(O.code, q), like(O.originCity, q), like(O.destinationCity, q), like(O.purchaseOrderNumber, q), like(O.remesaNumber, q), like(O.cargoDescription, q), like(O.customerOrderNumber, q),
      inArray(O.vehicleId, db.select({id:schema.vehicles.id}).from(schema.vehicles).where(and(eq(schema.vehicles.tenantId,s.tenantId),like(schema.vehicles.plate,q)))),
      inArray(O.clientId, db.select({id:schema.clients.id}).from(schema.clients).where(and(eq(schema.clients.tenantId,s.tenantId),like(schema.clients.name,q)))))!);
  }
  return and(...c);
}

export function listOrders(s: Session, f: OrderFilters = {}, order: "loadAsc" | "loadDesc" = "loadDesc", page?: number) {
  const O = schema.serviceOrders;
  return db.query.serviceOrders
    .findMany({ where: conditions(s,f), with: orderWith, orderBy: [order === "loadAsc" ? asc(O.loadDate) : desc(O.loadDate), asc(O.id)], limit: page ? 50 : 500, offset: page ? (page-1)*50 : 0 })
    .sync()
    .map((o) => ({ ...o, anomalies: detectAnomalies(toSnapshot(o)) }));
}
export type ListedOrder = ReturnType<typeof listOrders>[number];

export function statusCounts(s: Session, f: OrderFilters = {}) {
  const O = schema.serviceOrders;
  const groups = db.select({ status:O.status, incident:O.hasIncident, n:sql<number>`count(*)` })
    .from(O).where(conditions(s,f)).groupBy(O.status,O.hasIncident).all();
  const counts: Record<string, number> = {ALL:0, INCIDENT:0};
  for (const g of groups) {
    counts.ALL += g.n;
    counts[g.status] = (counts[g.status] || 0) + g.n;
    if (g.incident && ACTIVE_STATUSES.some(st => st === g.status)) counts.INCIDENT += g.n;
  }
  return counts;
}

export function tenantMasters(tenantId: string) {
  return {
    clients: db.select().from(schema.clients).where(eq(schema.clients.tenantId, tenantId)).orderBy(asc(schema.clients.name)).all(),
    vehicles: db.select().from(schema.vehicles).where(eq(schema.vehicles.tenantId, tenantId)).orderBy(asc(schema.vehicles.plate)).all(),
    drivers: db.select().from(schema.drivers).where(eq(schema.drivers.tenantId, tenantId)).orderBy(asc(schema.drivers.name)).all(),
  };
}

export function orderEvents(orderId: string, clientView: boolean) {
  const E = schema.trackingEvents;
  const rows = db.query.trackingEvents.findMany({ where: eq(E.orderId, orderId), orderBy: desc(E.createdAt), with: { createdBy: { columns: { name: true } } } }).sync();
  return clientView ? rows.filter((e) => e.visibleToClient) : rows;
}
