import Link from "next/link";

export default function NotFound() {
  return (
    <div className="auth-page">
      <main className="auth-card stack">
        <p className="event-kicker">TempoZero</p>
        <h1>No encontramos esta página</h1>
        <p className="lede">El enlace puede haber cambiado o el evento ya no está publicado.</p>
        <Link className="button" href="/">
          Volver al inicio
        </Link>
      </main>
    </div>
  );
}
