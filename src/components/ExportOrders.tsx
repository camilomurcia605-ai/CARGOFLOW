"use client";
import { csv } from "@/lib/export";

export function ExportOrders({ rows }: { rows: string[][] }) {
  function download() {
    const url = URL.createObjectURL(new Blob([csv(rows)], { type:"text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "TTM-PRO-ordenes.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return <button className="btn-secondary" onClick={download}>↓ Exportar CSV ({rows.length-1})</button>;
}
