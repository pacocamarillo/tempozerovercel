export const AUTH_CHOICES = [
  { href: "/login", label: "Sign in" },
  { href: "/signup", label: "Sign up" },
] as const;

export type AuthChoiceHref = (typeof AUTH_CHOICES)[number]["href"];
