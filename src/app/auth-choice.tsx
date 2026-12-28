import Link from "next/link";
import { AUTH_CHOICES, type AuthChoiceHref } from "@/modules/access/auth-choice";

export function AuthChoice({ current }: { current: AuthChoiceHref }) {
  return (
    <nav className="auth-choice" aria-label="Acceso">
      {AUTH_CHOICES.map((choice) => (
        <Link
          key={choice.href}
          href={choice.href}
          lang="en"
          aria-current={choice.href === current ? "page" : undefined}
        >
          {choice.label}
        </Link>
      ))}
    </nav>
  );
}
