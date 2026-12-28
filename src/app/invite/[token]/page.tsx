import { AuthError } from "next-auth";
import { redirect } from "next/navigation";
import { AuthBrand } from "@/app/auth-brand";
import { AuthNav } from "@/app/auth-nav";
import { PasswordField } from "@/app/password-field";
import { signIn } from "@/lib/auth";
import { acceptInvite, peekInvite } from "@/modules/access/invitations";

export default async function InvitePage({
  params,
  searchParams,
}: {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { token } = await params;
  const query = await searchParams;
  const invite = await peekInvite(token);
  if (!invite) {
    return (
      <div className="auth-page">
        <main className="auth-card">
          <AuthBrand />
          <h1>Invitación</h1>
          <p className="error" role="alert">
            El enlace no es válido.
          </p>
          <AuthNav links={[{ href: "/login", label: "Ir al acceso" }]} />
        </main>
      </div>
    );
  }

  async function accept(formData: FormData) {
    "use server";
    const secret = String(formData.get("token") ?? "");
    const password = String(formData.get("password") ?? "");
    const result = await acceptInvite({
      secret,
      name: String(formData.get("name") ?? ""),
      password,
      confirmation: String(formData.get("confirmation") ?? ""),
    });
    if (!result.ok) redirect(`/invite/${secret}?error=${encodeURIComponent(result.message)}`);
    try {
      await signIn("credentials", { email: result.email, password, redirectTo: "/admin" });
    } catch (error) {
      if (error instanceof AuthError && error.type === "CredentialsSignin") redirect("/login?error=1");
      throw error;
    }
  }

  return (
    <div className="auth-page">
      <main className="auth-card">
        <AuthBrand />
        <h1>Únete al equipo</h1>
        <p className="lede">
          {invite.email} entra como {invite.role}.
        </p>
        {query.error ? (
          <p className="error" role="alert">
            {query.error}
          </p>
        ) : null}
        <form action={accept} className="stack">
          <input type="hidden" name="token" value={token} />
          <label htmlFor="invite-name">
            Nombre
            <input id="invite-name" name="name" required autoComplete="name" />
          </label>
          <PasswordField name="password" label="Contraseña" autoComplete="new-password" minLength={8} />
          <PasswordField name="confirmation" label="Confirmar contraseña" autoComplete="new-password" minLength={8} />
          <button className="full" type="submit">
            Aceptar
          </button>
        </form>
      </main>
    </div>
  );
}
