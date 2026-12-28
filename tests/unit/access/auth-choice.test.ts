import { describe, expect, it } from "vitest";
import { AUTH_CHOICES } from "@/modules/access/auth-choice";

describe("elección de acceso", () => {
  it("solo ofrece Sign in y Sign up", () => {
    expect(AUTH_CHOICES.map((choice) => choice.label)).toEqual(["Sign in", "Sign up"]);
    expect(AUTH_CHOICES.map((choice) => choice.href)).toEqual(["/login", "/signup"]);
  });
});
