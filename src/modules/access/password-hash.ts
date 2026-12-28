import { compare, hash } from "bcryptjs";

const BCRYPT_HASH = /^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/;
const BCRYPT_ROUNDS = 10;

export async function hashPassword(password: string): Promise<string> {
  return hash(password, BCRYPT_ROUNDS);
}

export function passwordHashNeedsRehash(passwordHash: string): boolean {
  return passwordHash.startsWith("$argon2");
}

export async function verifyPassword(passwordHash: string, password: string): Promise<boolean> {
  if (BCRYPT_HASH.test(passwordHash)) {
    return compare(password, passwordHash).catch(() => false);
  }
  if (!passwordHashNeedsRehash(passwordHash)) return false;
  try {
    const { verify } = await import("@node-rs/argon2");
    return await verify(passwordHash, password);
  } catch {
    return false;
  }
}
