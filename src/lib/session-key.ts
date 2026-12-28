export function sessionKey() {
  const key = process.env.AUTH_SECRET;
  if (!key || key.length < 32) throw new Error("Configura AUTH_SECRET con al menos 32 caracteres aleatorios.");
  return new TextEncoder().encode(key);
}
