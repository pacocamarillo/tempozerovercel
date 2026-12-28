# Informe de implementación del rediseño

- Purpose: registrar qué cambió, qué se validó y qué quedó fuera.
- Scope: UI de producto, descubrimiento público y panel.
- Status: vigente
- Owner: equipo TempoZero
- References: `docs/design/audit.md`, `docs/design/system.md`

## Qué cambió

- Identidad de producto: papel, tinta, verde de pista, naranja de señal, Barlow Condensed + Manrope.
- Sitio de organización: encabezado, pie TempoZero, próximo evento en inicio, listado `/eventos` con búsqueda.
- Ficha de evento: fecha y lugar en lista de datos, competencias en filas, CTA fijo de inscripción.
- Auth: un solo envoltorio; Sign in, Sign up, reset e invitación usan la misma tarjeta. El acceso por enlace de correo se retiró.
- Panel: sidebar de tinta, nav unificada, `aria-current` real, acciones muertas retiradas de la lista de eventos.
- Accesibilidad: skip link, foco visible, `role="alert"` en errores de inscripción, alt en noticias.

## Qué no cambió

- Lógica de inscripción, pagos y esquema. El acceso queda en Sign in y Sign up; reset, invitación y 2FA siguen.
- Contratos API.
- Tailwind acotado a marketing.
- CSS Modules: sigue pendiente el ADR de migración (0007).

## Validación ejecutada

| Gate | Resultado |
| --- | --- |
| `npx tsc --noEmit` | Pasó |
| `npm test` | 30 archivos, 100 pruebas, pasó |
| `npx next build` | Pasó |
| `npm run build` | No ejecutado: el script migra y no hay `DATABASE_URL` en este entorno |
| `npm run test:e2e` | No ejecutado: requiere `DATABASE_URL` |
| ESLint | No hay config en el repo |

## QA visual en este entorno

Sin base de datos, el host local sirve marketing, auth y 404. Se revisaron login, signup, marketing y menú móvil en 320, 375, 390, 430, 768, 1024 y 1440. El sitio de organización, la ficha de evento, la inscripción y el panel requieren `DATABASE_URL` para verse con datos reales.
