import test from "node:test";
import assert from "node:assert/strict";
import { csv } from "../src/lib/export";
test("CSV conserva tildes, comillas y delimitadores", () => {
  assert.equal(csv([['Bogotá; "Norte"', null], [0, "Cali"]]), '\uFEFF"Bogotá; ""Norte""";""\r\n"0";"Cali"');
});
test("CSV bloquea fórmulas incluso tras espacios", () => {
  for (const text of ["=A1", " +2", "\t@dato", "-3"]) assert.ok(csv([[text]]).includes("'" + text));
});
