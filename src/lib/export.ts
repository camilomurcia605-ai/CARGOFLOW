export function csv(rows: (string | number | null | undefined)[][]) {
  return "\uFEFF" + rows.map(row => row.map(value => {
    const text = String(value ?? "");
    const safe = /^[\s\u0000-\u001f]*[=+@-]/.test(text) ? "'" + text : text;
    return '"' + safe.replaceAll('"', '""') + '"';
  }).join(";")).join("\r\n");
}
