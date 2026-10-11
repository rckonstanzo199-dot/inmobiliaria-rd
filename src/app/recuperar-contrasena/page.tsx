
import type { Metadata } from "next";
import AuthForm from "@/components/auth-form";

export const metadata: Metadata = {
  title: "Recuperar contraseña | Inmobiliaria RD",
  description:
    "Recupera el acceso a tu cuenta de Inmobiliaria RD de forma segura.",
};

export default function RecuperarContrasenaPage() {
  return <AuthForm mode="recuperar" />;
}
