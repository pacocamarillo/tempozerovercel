import { PublicFooter } from "./footer";
import { PublicHeader } from "./header";

export function PublicChrome({
  organizationName,
  children,
}: {
  organizationName: string;
  children: React.ReactNode;
}) {
  return (
    <div className="public-shell">
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <PublicHeader organizationName={organizationName} />
      <main id="contenido">{children}</main>
      <PublicFooter organizationName={organizationName} />
    </div>
  );
}
