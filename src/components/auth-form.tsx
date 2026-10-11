
"use client";

import { type FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type AuthMode = "login" | "registro" | "recuperar" | "actualizar";

type AuthFormProps = {
  mode: AuthMode;
};

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100";

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const [supabase] = useState(() => createClient());

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const titles: Record<AuthMode, string> = {
    login: "Bienvenido de nuevo",
    registro: "Crea tu cuenta",
    recuperar: "Recuperar contraseña",
    actualizar: "Nueva contraseña",
  };

  const descriptions: Record<AuthMode, string> = {
    login: "Accede a tu espacio inmobiliario.",
    registro: "Comienza a explorar y guardar propiedades.",
    recuperar: "Te enviaremos un enlace de recuperación.",
    actualizar: "Establece una contraseña segura.",
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      if (mode === "registro") {
        if (nombre.trim().length < 2) {
          throw new Error("Introduce tu nombre completo.");
        }

        if (password.length < 8) {
          throw new Error(
            "La contraseña debe tener al menos 8 caracteres."
          );
        }

        if (password !== confirmPassword) {
          throw new Error("Las contraseñas no coinciden.");
        }

        const { data, error: authError } =
          await supabase.auth.signUp({
            email: email.trim().toLowerCase(),
            password,
            options: {
              data: {
                full_name: nombre.trim(),
              },
              emailRedirectTo:
                `${window.location.origin}/auth/callback`,
            },
          });

        if (authError) throw authError;

        if (data.session) {
          router.push("/mi-cuenta");
          router.refresh();
        } else {
          setSuccess(
            "Revisa tu correo para confirmar tu cuenta. Si ya existe una cuenta, utiliza el inicio de sesión."
          );
        }
      }

      if (mode === "login") {
        const { error: authError } =
          await supabase.auth.signInWithPassword({
            email: email.trim().toLowerCase(),
            password,
          });

        if (authError) throw authError;

        router.push("/mi-cuenta");
        router.refresh();
      }

      if (mode === "recuperar") {
        const { error: authError } =
          await supabase.auth.resetPasswordForEmail(
            email.trim().toLowerCase(),
            {
              redirectTo:
                `${window.location.origin}/auth/callback?next=/actualizar-contrasena`,
            }
          );

        if (authError) throw authError;

        setSuccess(
          "Si existe una cuenta con ese correo, recibirás instrucciones para recuperar tu contraseña."
        );
      }

      if (mode === "actualizar") {
        if (password.length < 8) {
          throw new Error("Utiliza al menos 8 caracteres.");
        }

        if (password !== confirmPassword) {
          throw new Error("Las contraseñas no coinciden.");
        }

        const { data: userData, error: userError } =
          await supabase.auth.getUser();

        if (userError || !userData.user) {
          throw new Error(
            "Tu sesión no es válida. Solicita otro enlace de recuperación."
          );
        }

        const { error: authError } =
          await supabase.auth.updateUser({
            password,
          });

        if (authError) throw authError;

        setPassword("");
        setConfirmPassword("");
        setSuccess("Contraseña actualizada correctamente.");
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Ocurrió un error inesperado."
      );
    } finally {
      setLoading(false);
    }
  }

  const showEmail = mode !== "actualizar";
  const showPassword = mode !== "recuperar";
  const showConfirm =
    mode === "registro" || mode === "actualizar";

  return (
    <main className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-9">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-700 text-xl font-bold text-white">
            RD
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            {titles[mode]}
          </h1>

          <p className="mt-3 text-sm text-slate-500">
            {descriptions[mode]}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {mode === "registro" && (
            <div>
              <label
                htmlFor="nombre"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Nombre completo
              </label>
              <input
                id="nombre"
                type="text"
                autoComplete="name"
                required
                maxLength={100}
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                className={inputClass}
                placeholder="Tu nombre completo"
              />
            </div>
          )}

          {showEmail && (
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Correo electrónico
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
                placeholder="correo@ejemplo.com"
              />
            </div>
          )}

          {showPassword && (
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                {mode === "actualizar"
                  ? "Nueva contraseña"
                  : "Contraseña"}
              </label>
              <input
                id="password"
                type="password"
                autoComplete={
                  mode === "login"
                    ? "current-password"
                    : "new-password"
                }
                required
                minLength={
                  mode === "login" ? undefined : 8
                }
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputClass}
                placeholder="Introduce tu contraseña"
              />
            </div>
          )}

          {showConfirm && (
            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Confirmar contraseña
              </label>
              <input
                id="confirmPassword"
                type="password"
                autoComplete="new-password"
                required
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(e.target.value)
                }
                className={inputClass}
                placeholder="Repite tu contraseña"
              />
            </div>
          )}

          {error && (
            <p
              role="alert"
              className="rounded-xl bg-red-50 p-4 text-sm text-red-700"
            >
              {error}
            </p>
          )}

          {success && (
            <p
              role="status"
              className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800"
            >
              {success}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-emerald-700 px-5 py-3.5 font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading
              ? "Procesando..."
              : mode === "login"
                ? "Iniciar sesión"
                : mode === "registro"
                  ? "Crear cuenta"
                  : mode === "recuperar"
                    ? "Enviar enlace"
                    : "Guardar contraseña"}
          </button>
        </form>

        <div className="mt-7 space-y-3 text-center text-sm">
          {mode === "login" && (
            <>
              <Link
                href="/recuperar-contrasena"
                className="block font-medium text-emerald-700 hover:underline"
              >
                ¿Olvidaste tu contraseña?
              </Link>
              <p className="text-slate-500">
                ¿No tienes cuenta?{" "}
                <Link
                  href="/registro"
                  className="font-semibold text-emerald-700 hover:underline"
                >
                  Regístrate
                </Link>
              </p>
            </>
          )}

          {mode === "registro" && (
            <p className="text-slate-500">
              ¿Ya tienes cuenta?{" "}
              <Link
                href="/login"
                className="font-semibold text-emerald-700 hover:underline"
              >
                Inicia sesión
              </Link>
            </p>
          )}

          {(mode === "recuperar" ||
            mode === "actualizar") && (
            <Link
              href="/login"
              className="font-semibold text-emerald-700 hover:underline"
            >
              Volver al inicio de sesión
            </Link>
          )}
        </div>
      </div>
    </main>
  );
}
