# Sistema de diseño TempoZero

- Purpose: documentar tokens, tipografía y componentes reutilizables.
- Scope: UI de producto en `src/app/globals.css`.
- Status: vigente
- Owner: equipo TempoZero
- References: `docs/decisions/0007-css-current-stack.md`

## Tokens

Definidos en `:root` de `src/app/globals.css`.

| Token | Uso |
| --- | --- |
| `--bg` | Fondo de papel |
| `--ink` | Texto principal |
| `--muted` | Texto de apoyo |
| `--brand` / `--brand-hover` | Acción principal; la organización puede sobrescribirlos |
| `--accent` | Señal, fechas, énfasis |
| `--ok` / `--danger` / `--warn` | Estados |
| `--line` | Separadores |
| `--font-display` | Barlow Condensed: nombres de evento, fechas, dorsales |
| `--font-sans` | Manrope: interfaz y lectura |
| `--space-*` | Escala 4–64px |
| `--radius-sm` | 4px, geometría de pista |

## Tipografía

- Display: `clamp()` con mínimo en `rem` para respetar zoom y escala del sistema.
- Cuerpo: 1rem / 1.5.
- Datos: `font-variant-numeric: tabular-nums` y familia display.

## Layout

- Público: encabezado compacto, contenido `min(72rem, 100% - 2rem)`.
- Inscripción: columna de formulario, dos campos desde 720px.
- Panel: sidebar de tinta en escritorio; cajón en ≤900px.
- Breakpoints de trabajo: 320, 375, 390, 430, 768, 1024, 1440.

## Componentes

Botones, campos, búsqueda, filtros, navegación, pestañas, diálogos, avisos, insignias, listado editorial de eventos, tablas, vacíos y carga viven como clases globales existentes (`.button`, `.card`, `.tabs`, `.event-row`, `.public-header`, etc.).

## Accesibilidad

Skip link, `:focus-visible` en controles y enlaces, `prefers-reduced-motion`, contraste de texto principal sobre papel, y objetivos táctiles de 44px en navegación y formularios públicos.
