"use client";
import { useRef } from "react";
import { Brand } from "./Brand";

export function MobileMenu({ children }: { children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return <div className="md:hidden">
    <button className="btn-ghost" aria-label="Abrir menú" onClick={() => dialog.current?.showModal()}>
      <svg width="23" height="22" stroke="currentColor" strokeWidth="2"><path d="M1 4h21M1 11h21M1 18h21"/></svg>
      <strong>TTM PRO</strong>
    </button>
    <dialog ref={dialog} aria-label="Navegación" className="m-0 h-dvh max-h-none w-72 bg-brand-900 text-white backdrop:bg-black/50"
      onClick={e => { if (e.target === dialog.current || (e.target as Element).closest("a")) dialog.current?.close(); }}>
      <div className="flex min-h-full flex-col">
        <div className="flex items-center justify-between p-5"><Brand/><button aria-label="Cerrar menú" className="p-2 text-xl" onClick={()=>dialog.current?.close()}>×</button></div>
        {children}
      </div>
    </dialog>
  </div>;
}
