# ADR 0005: Auth.js y sesión en base

- Purpose: fijar autenticación.
- Status: aceptado
- Date: 2026-12-23
- Amended: 2026-12-28
- References: `src/lib/auth.ts`, `src/db/schema/access.ts`, `src/modules/access/password-hash.ts`

## Decisión

Auth.js con proveedor de credenciales, sesión persistida en PostgreSQL y TOTP opcional.

Las contraseñas se guardan con bcrypt (`bcryptjs`, costo 10). El mismo hash tiene que poder verificarse en Vercel y en Cloudflare Workers: Argon2id nativo supera el tiempo de CPU de Workers. Un hash Argon2id que aún exista se acepta y, tras un acceso correcto, se reescribe a bcrypt.

## Consecuencias

`AUTH_SECRET` es obligatorio en runtime. La membresía activa viaja en la sesión. `@node-rs/argon2` queda solo para verificar hashes Argon2id restantes; no se usa al crear hashes nuevos.
