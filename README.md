# TTM PRO — TMS de carga terrestre con IA

Plataforma SaaS (multi-empresa) para transportadoras de carga: **órdenes de servicio con asistente IA → consecución y despacho → monitoreo en ruta → cumplidos y evidencias → facturación sin glosas → portal del cliente en tiempo real**.

> MVP funcional: la API, las reglas de negocio y las pantallas están conectadas de punta a punta, con datos demo realistas para reuniones de validación.

## Arranque rápido (5 minutos)

Usa Node.js 22 o 24. Para una demo local, empieza en una carpeta nueva sin .env ni bases de datos previas.

```bash
npm ci
npm run setup                 # crea la base SQLite (data/) y carga datos demo
npm run dev                   # http://localhost:3000
```

Cuentas demo (clave `demo1234`; en el login hay botones de acceso rápido):

| Rol | Correo | Qué ve |
|---|---|---|
| Administrador | admin@demo.co | Todo |
| Comercial | comercial@demo.co | Órdenes, clientes, creación con IA |
| Despacho / monitoreo | despacho@demo.co | Tablero, calendario, asignación, eventos, cumplidos |
| Facturación | facturacion@demo.co | Bandeja de facturación, cartera |
| Cliente (portal) | cliente@alimentosdelvalle.co | Solo sus envíos, evidencias, facturas; solicita servicios con IA |

La preparación crea una clave local aleatoria y habilita la demo solo si falta .env. Si ya hay empresas, la carga de ejemplo conserva los datos. No ejecutes setup contra una base de producción.

### Activar la IA completa (Claude)
Sin API key, el asistente funciona con un **extractor local** (texto libre, correos, WhatsApp y listados CSV). Para leer **PDF e imágenes** (órdenes de compra escaneadas, fotos de listados) y la **auditoría documental**, agrega en `.env`:

```
ANTHROPIC_API_KEY="sk-ant-..."
ANTHROPIC_MODEL="claude-sonnet-5-5"
```

### Notificaciones reales
Por defecto los envíos a clientes quedan registrados como `SIMULADO` en *Notificaciones y envíos*. Para enviarlos de verdad: `RESEND_API_KEY` (correo), `WHATSAPP_TOKEN` + `WHATSAPP_PHONE_NUMBER_ID` (WhatsApp Cloud API) y, por cliente, una `webhookUrl` (POST firmado con HMAC en `X-CargaFlow-Signature`).

## Guion de demo sugerido (10 min)
1. **Cliente** → *Solicitar servicio (IA)* → “Ejemplo: Mensaje de WhatsApp” → *Analizar* → revisar borrador → *Confirmar*.
2. **Despacho** → campana de notificaciones → abrir la orden → *Asignación* (prueba un TURBO: el sistema bloquea por sobrepeso) → asignar tractomula.
3. *Confirmar salida de origen* sin remesa → bloqueo del checklist. Registrar remesa, subir foto de cargue, salir. Registrar *Novedad* y *Llegada*.
4. Intentar cerrar sin cumplido → bloqueo. Subir cumplido y remesa → *Cerrar servicio como cumplido*.
5. **Facturación** → *Facturación* → registrar factura con una OC distinta → bloqueo por inconsistencia OC vs. factura; corregir → facturada.
6. **Cliente** → ve la línea de tiempo, las fotos, el cumplido y descarga la factura.

## Scripts
| Script | Uso |
|---|---|
| `npm run dev` / `build` / `start` | Desarrollo / compilación / producción |
| `npm run setup` | Crea esquema + datos demo |
| `npm run db:push` | Compara y aplica el esquema. Revisa antes de aceptar cambios |
| `npm run db:generate` | Genera migraciones SQL (drizzle-kit) |
| `npm test` | Pruebas de reglas de negocio y extractor IA |
| `npm run typecheck` | Verificación de tipos |

## Uso operativo

- La tabla muestra 50 órdenes por página. La descarga CSV respeta el filtro y la página visibles. El tablero excluye facturadas y canceladas. La búsqueda admite placa, cliente, remesa y referencia de compra.
- Monitoreo agrupa novedades, entregas vencidas, viajes sin reporte y llegadas. Usa Actualizar para consultar cambios.
- El portal aplica los filtros a los envíos del cliente autenticado. El listado del portal está limitado a 500 órdenes.
- Para probar el servidor local de demostración usa `npm run dev`. Para comprobar la compilación ejecuta `npm test`, `npm run typecheck` y `npm run build`.

Para validar los cinco perfiles en una demo local, inicia el servidor con `npm run dev -- -H 127.0.0.1 -p 3100` y ejecuta `node scripts/smoke.mjs` en otra terminal.

## Antes de desplegar

Usa una base independiente, sin cuentas demo. Crea .env a partir de .env.example, configura AUTH_SECRET con un valor aleatorio de al menos 32 caracteres y mantén NEXT_PUBLIC_DEMO=0 antes de compilar. Usa HTTPS. Configura los secretos propios de cada integración que habilites. El nombre técnico de la base y la cabecera de firma se conservan para mantener la compatibilidad.

En una copia de la base, revisa el cambio de unicidad del código de orden por empresa. Haz respaldo de la base y los soportes antes de migrar. Para instalar desde cero sin datos de muestra, crea data/, ejecuta npm run db:push y aprovisiona la empresa y sus usuarios por separado. El contenedor requiere los volúmenes data y storage previamente preparados. No ejecuta migraciones ni crea usuarios al arrancar.

La versión se validó con datos simulados. Quedan por comprobar las integraciones externas y la migración sobre datos reales.

[Arquitectura](docs/ARCHITECTURE.md) · [Capturas de la versión anterior](docs/original)
