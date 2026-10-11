
import type { Metadata } from "next";
import AuthForm from "@/components/auth-form";

export const metadata: Metadata = {
  title: "Iniciar sesión | Inmobiliaria RD",
  description:
    "Accede a tu cuenta de Inmobiliaria RD para gestionar tus propiedades y favoritos.",
};

export default function LoginPage() {
  return <AuthForm mode="login" />;
}
