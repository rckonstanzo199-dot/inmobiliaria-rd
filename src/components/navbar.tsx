
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { cerrarSesion } from "@/app/actions";

export default async function Navbar() {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.getClaims();

  const loggedIn = !error && Boolean(data?.claims?.sub);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-700 font-bold text-white">
            RD
          </span>

          <span className="text-lg font-bold tracking-tight text-slate-900">
            Inmobiliaria RD
          </span>
        </Link>

        <div className="flex w-full flex-wrap items-center justify-end gap-3 sm:w-auto">
          {loggedIn ? (
            <>
              <Link
                href="/mi-cuenta"
                className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100"
              >
                Mi cuenta
              </Link>

              <form action={cerrarSesion}>
                <button
                  type="submit"
                  className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  Cerrar sesión
                </button>
              </form>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Iniciar sesión
              </Link>

              <Link
                href="/registro"
                className="rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
              >
                Registrarse
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
