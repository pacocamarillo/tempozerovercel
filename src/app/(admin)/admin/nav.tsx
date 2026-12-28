"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { OrgRole } from "@/modules/access/rules";

const items: Array<{ href: string; label: string; paid?: boolean; roles: OrgRole[]; match?: string[] }> = [
  { href: "/admin", label: "Panel", roles: ["admin", "organizer"] },
  { href: "/admin/contacts", label: "Contactos", roles: ["admin"] },
  { href: "/admin/import-export", label: "Import / Export", roles: ["admin", "organizer"] },
  { href: "/admin/events", label: "Eventos", roles: ["admin", "organizer"] },
  { href: "/admin/coupons", label: "Cupones", roles: ["admin", "organizer"] },
  { href: "/admin/administracion", label: "Administración", roles: ["admin"] },
  { href: "/admin/communications", label: "Comunicaciones", paid: true, roles: ["admin"] },
  { href: "/admin/analytics", label: "Analítica", paid: true, roles: ["admin", "organizer"] },
  { href: "/admin/billing", label: "Facturación", roles: ["admin"] },
  { href: "/admin/settings", label: "Configuración", roles: ["admin"] },
  { href: "/admin/profile", label: "Perfil", roles: ["admin", "organizer"] },
];

export function AdminNav({ role }: { role: OrgRole }) {
  const pathname = usePathname();
  return (
    <nav>
      {items
        .filter((item) => item.roles.includes(role))
        .map((item) => {
          const current = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href} aria-current={current ? "page" : undefined}>
              <span>{item.label}</span>
              {item.paid ? <span className="badge">De pago</span> : null}
            </Link>
          );
        })}
    </nav>
  );
}
