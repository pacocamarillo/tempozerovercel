"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/eventos", label: "Eventos" },
  { href: "/noticias", label: "Noticias" },
  { href: "/login", label: "Acceso" },
] as const;

export function PublicHeader({ organizationName }: { organizationName: string }) {
  const pathname = usePathname();
  return (
    <header className="public-header">
      <div className="public-header-inner">
        <Link className="public-brand" href="/">
          {organizationName}
        </Link>
        <nav className="public-nav" aria-label="Sitio">
          {links.map((link) => {
            const current =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link key={link.href} href={link.href} aria-current={current ? "page" : undefined}>
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
