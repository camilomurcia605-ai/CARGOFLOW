"use client";
import { useState } from "react";

import { Andes, Brand } from "@/components/Brand";
const demo = process.env.NEXT_PUBLIC_DEMO === "1";
const DEMO = [
  { email: "admin@demo.co", role: "Administrador" },
  { email: "comercial@demo.co", role: "Comercial" },
  { email: "despacho@demo.co", role: "Despacho / Monitoreo" },
  { email: "facturacion@demo.co", role: "Facturación" },
  { email: "cliente@alimentosdelvalle.co", role: "Cliente (portal)" },
];

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e?: React.FormEvent, as?: string) {
    e?.preventDefault();
    setLoading(true);
    setError("");
    if (loading) return;
    try {
    const r = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: as ?? email.trim(), password: as && demo ? "demo1234" : password }) });
    const j = await r.json();

    if (!r.ok) return setError(j.error ?? "Error");
    window.location.href = j.redirect;
    } catch { setError("No se pudo conectar. Intenta de nuevo."); }
    finally { setLoading(false); }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="login-art hidden flex-col justify-between bg-brand-900 p-12 text-white lg:flex">
        <Brand/>
        <div><h1 className="max-w-lg text-5xl font-bold leading-tight">Tu operación de carga, <span className="text-brand-300">de punta a punta.</span></h1>
        <p className="mt-5 max-w-sm text-brand-100">Coordina despachos, sigue cada viaje y reúne los soportes para facturar.</p></div>
        <Andes/>
      </div>
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <div className="mb-8 inline-block rounded-xl bg-brand-900 p-3 text-white lg:hidden"><Brand/></div><h2 className="text-3xl font-bold">Inicia sesión</h2>
          <form onSubmit={submit} className="mt-6 space-y-4">
            <div><label htmlFor="mail" className="label">Correo</label><input className="input" id="mail" autoComplete="username" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></div>
            <div><label htmlFor="pass" className="label">Contraseña</label><input className="input" id="pass" autoComplete="current-password" required type="password" value={password} onChange={(e) => setPassword(e.target.value)} /></div>
            {error && <p role="alert" className="text-sm text-rose-600">{error}</p>}
            <button className="btn-primary w-full" disabled={loading}>{loading ? "Ingresando…" : "Ingresar"}</button>
          </form>
          {demo && <div className="mt-8">
            <p className="label">Explorar demo por perfil</p>
            <div className="mt-2 grid gap-2">
              {DEMO.map((d) => (
                <button disabled={loading} key={d.email} onClick={() => submit(undefined, d.email)} className="flex items-center flex-wrap justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-sm hover:border-brand-400">
                  <span className="font-medium">{d.role}</span><span className="text-xs text-slate-500">{d.email}</span>
                </button>
              ))}
            </div>
          </div>}
        </div>
      </div>
    </div>
  );
}
