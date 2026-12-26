// Prueba contra un servidor local aislado con datos de demostración.
import assert from "node:assert/strict";
const base = "http://127.0.0.1:" + (process.env.PORT || 3100);
async function login(email) {
  const res = await fetch(base + "/api/auth/login", {
    method:"POST", headers:{"Content-Type":"application/json"},
    body:JSON.stringify({email,password:"demo1234"})
  });
  assert.equal(res.status,200);
  const cookie = res.headers.get("set-cookie").split(";")[0];
  return (path, method="GET", data) => fetch(base+path, {
    method, headers:{cookie,"Content-Type":"application/json"},
    body:data && JSON.stringify(data), redirect:"manual"
  });
}
assert.equal((await fetch(base+"/api/orders")).status,401);
const admin = await login("admin@demo.co");
const customer = await login("cliente@alimentosdelvalle.co");
const all = await (await admin("/api/orders")).json();
const mine = await (await customer("/api/orders")).json();
assert.ok(mine.length && mine.length < all.length);
assert.ok(mine.every(o=>!('rate' in o) && !('webhookUrl' in o.client)));
const other = all.find(o => !mine.some(m=>m.id===o.id));
assert.equal((await customer("/api/orders/"+other.id)).status,404);
assert.equal((await customer("/api/clients")).status,403);
const incidents = await (await admin("/api/orders?incident=1")).json();
assert.equal(incidents.length,(await (await admin("/api/kpis")).json()).incidents);
const plate = all.find(o=>o.vehicle)?.vehicle.plate;
assert.ok(plate);
const found = await (await admin("/api/orders?q="+encodeURIComponent(plate))).json();
assert.ok(found.length && found.every(o=>o.vehicle?.plate===plate));
for (const [role,path] of [["comercial","/actividad"],["despacho","/facturacion"],["facturacion","/ordenes/nueva"]]) {
  const user = await login(role+"@demo.co");
  assert.equal((await user("/dashboard")).status,200);
  assert.equal((await user(path)).status,307);
}
const invalid = {clientId:all[0].clientId,originCity:"Bogotá",destinationCity:"Cali",loadDate:"2026-12-20",deliveryDate:"2026-12-18"};
assert.equal((await admin("/api/orders","POST",invalid)).status,422);
assert.equal((await admin("/api/orders","POST",{...invalid,deliveryDate:"2026-12-21",weightKg:-1})).status,422);
console.log("OK · 5 perfiles, aislamiento de clientes, búsqueda por placa, novedades y validación de órdenes");
