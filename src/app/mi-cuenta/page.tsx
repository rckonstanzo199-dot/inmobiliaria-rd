
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Mi cuenta | Inmobiliaria RD",
  description: "Administra tu cuenta inmobiliaria.",
};

export default async function MiCuentaPage() {
  const supabase = await createClient();

  // Comprobar la identidad autenticada.
  const { data, error: authError } =
    await supabase.auth.getClaims();

  if (authError || !data?.claims?.sub) {
    redirect("/login");
  }

  const userId = data.claims.sub;

  // Consultar el perfil asociado al usuario.
  const { data: perfil, error: perfilError } =
    await supabase
      .from("perfiles")
      .select("nombre, tipo, telefono, whatsapp")
      .eq("id", userId)
      .single();

  const nombre = perfil?.nombre?.trim() || "Usuario";

  const email =
    typeof data.claims.email === "string"
      ? data.claims.email
      : "Correo no disponible";

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10">
          <span className="inline-flex rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-800">
            Cuenta personal
          </span>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            ¡Hola, {nombre}!
          </h1>

          <p className="mt-3 text-slate-600">
            Bienvenido a tu espacio personal en
            Inmobiliaria RD.
          </p>
        </div>

        {perfilError && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800"
          >
            No pudimos cargar todos los datos de tu perfil.
            Inténtalo nuevamente más tarde.
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold text-slate-900">
              Información personal
            </h2>

            <dl className="mt-7 space-y-5">
              <div>
                <dt className="text-sm text-slate-500">
                  Nombre completo
                </dt>
                <dd className="mt-1 font-medium text-slate-900">
                  {nombre}
                </dd>
              </div>

              <div>
                <dt className="text-sm text-slate-500">
                  Correo electrónico
                </dt>
                <dd className="mt-1 break-all font-medium text-slate-900">
                  {email}
                </dd>
              </div>

              <div>
                <dt className="text-sm text-slate-500">
                  Tipo de cuenta
                </dt>
                <dd className="mt-1 font-medium capitalize text-slate-900">
                  {perfil?.tipo ?? "particular"}
                </dd>
              </div>

              <div>
                <dt className="text-sm text-slate-500">
                  Teléfono
                </dt>
                <dd className="mt-1 font-medium text-slate-900">
                  {perfil?.telefono || "No registrado"}
                </dd>
              </div>

              <div>
                <dt className="text-sm text-slate-500">
                  WhatsApp
                </dt>
                <dd className="mt-1 font-medium text-slate-900">
                  {perfil?.whatsapp || "No registrado"}
                </dd>
              </div>
            </dl>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold text-slate-900">
              Mi actividad inmobiliaria
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              Próximamente podrás administrar tus anuncios,
              publicar propiedades, consultar tus favoritos y
              gestionar tu información de contacto desde aquí.
            </p>

            <div className="mt-7 rounded-xl border border-emerald-100 bg-emerald-50 p-5">
              <p className="font-semibold text-emerald-800">
                Espacio personal habilitado
              </p>

              <p className="mt-2 text-sm leading-6 text-emerald-700">
                Tu cuenta está conectada con Supabase Auth.
              </p>
            </div>
          </section>
        </div>

        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex rounded-xl bg-emerald-700 px-6 py-3 font-semibold text-white transition hover:bg-emerald-800"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </main>
  );
}
