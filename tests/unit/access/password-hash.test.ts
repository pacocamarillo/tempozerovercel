import { hash } from "@node-rs/argon2";
import { hashSync } from "bcryptjs";
import { describe, expect, it } from "vitest";
import {
  hashPassword,
  passwordHashNeedsRehash,
  verifyPassword,
} from "@/modules/access/password-hash";

describe("password hashes", () => {
  it("guarda las contraseñas nuevas con bcrypt", async () => {
    const passwordHash = await hashPassword("nueva-clave");
    expect(passwordHash.startsWith("$2")).toBe(true);
    expect(passwordHashNeedsRehash(passwordHash)).toBe(false);
    await expect(verifyPassword(passwordHash, "nueva-clave")).resolves.toBe(true);
    await expect(verifyPassword(passwordHash, "otra")).resolves.toBe(false);
  });

  it("acepta un hash bcrypt $2a$ como el de las cuentas en Supabase", async () => {
    const passwordHash = hashSync("legacy-pass", 10).replace("$2b$", "$2a$");
    await expect(verifyPassword(passwordHash, "legacy-pass")).resolves.toBe(true);
    await expect(verifyPassword(passwordHash, "otra")).resolves.toBe(false);
    expect(passwordHashNeedsRehash(passwordHash)).toBe(false);
  });

  it("acepta un hash Argon2id restante y pide rehash a bcrypt", async () => {
    const passwordHash = await hash("argon-pass");
    await expect(verifyPassword(passwordHash, "argon-pass")).resolves.toBe(true);
    await expect(verifyPassword(passwordHash, "otra")).resolves.toBe(false);
    expect(passwordHashNeedsRehash(passwordHash)).toBe(true);
  });
});
