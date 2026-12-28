import { redirect } from "next/navigation";
import { AuthBrand } from "@/app/auth-brand";
import { AuthNav } from "@/app/auth-nav";
import { requestPasswordReset } from "@/modules/access/reset-password";

export default async function ResetRequestPage({ searchParams }: { searchParams: Promise<{ sent?: string }> }) {
  const params = await searchParams;
  async function requestReset(formData: FormData) {
    "use server";
    await requestPasswordReset(String(formData.get("email") ?? ""));
    redirect("/reset?sent=1");
  }

  return (
    <main className="auth-card">
      <AuthBrand />
      <h1>Restablecer contraseña</h1>
      {params.sent ? (
        <p className="notice">Si el correo está registrado, enviamos un enlace para restablecer la contraseña.</p>
      ) : (
        <p className="lede">Indica el correo de tu cuenta. Si existe, te enviaremos un enlace.</p>
      )}
      <form action={requestReset} className="stack">
        <label htmlFor="reset-email">
          Correo
          <input id="reset-email" name="email" type="email" autoComplete="email" required />
        </label>
        <button className="full" type="submit">
          Enviar enlace
        </button>
      </form>
      <AuthNav links={[{ href: "/login", label: "Volver al acceso" }]} />
    </main>
  );
}
