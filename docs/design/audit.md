# Auditoría UX/UI de TempoZero

- Purpose: registrar el estado visual y de uso antes del rediseño.
- Scope: marketing, sitio de organización, autenticación, inscripción y panel.
- Status: vigente
- Owner: equipo TempoZero
- References: `docs/design/direction.md`, `docs/design/system.md`

## Superficies

Hay tres sistemas visuales en un mismo despliegue:

1. Marketing de plataforma (`src/marketing/`, Tailwind acotado).
2. Sitio público de organización, autenticación y panel (`src/app/globals.css`).
3. Ficha de evento con marca propia (`event-theme-*`, `--event-primary`).

## Hallazgos de alto impacto

| Área | Problema |
| --- | --- |
| Descubrimiento | El inicio de organización no lista eventos. No existe `/eventos`. La spec 002 pide próximo evento y listado de próximos/pasados. |
| Navegación pública | El sitio de organización no tiene encabezado. El pie dice “Lambda Score”. |
| Ficha de evento | Datos en una tarjeta con emojis. El CTA global duplica las acciones por competencia. |
| Inscripción | Validación nativa, errores por query string que vacían el formulario, etiquetas sin `htmlFor`. El flujo de equipo no aplica marca ni enlaza al pago. |
| Auth | Login, reset, magic e invitación usan cuatro envoltorios distintos. Magic no está enlazado desde login. |
| Panel | Sidebar genérico, “Menú” visible en escritorio, nav de organizador apunta a redirects y pierde `aria-current`. Tablas operativas sin búsqueda. |
| CSS | Tokens escasos, radios 14–18px, sombras y tarjetas repetidas. Clases duplicadas (`.tabs`, `.sponsor-grid`). |
| Accesibilidad | Sin skip link, foco incompleto en enlaces, `h3` global apagado, imágenes de noticia con `alt=""`. |
| Estados | No hay `loading.tsx`, `error.tsx` ni `not-found.tsx` de producto. |

## Recorridos

- Visitante: llega a una portada sin calendario de carreras.
- Participante: puede inscribirse si conoce la URL del evento.
- Organizador: opera eventos, pero el panel se lee como un dashboard intercambiable.

## Restricciones del rediseño

- Conservar lógica de negocio, contratos API, autenticación y esquema.
- Conservar `globals.css` y tokens en `:root`. CSS Modules sigue pendiente de ADR (0007).
- No añadir Tailwind fuera de marketing.
- No inventar cronometraje, portal de participante ni cobro de plataforma.
