
import type { Metadata } from "next";
import AuthForm from "@/components/auth-form";

export const metadata: Metadata = {
  title: "Crear cuenta | Inmobiliaria RD",
  description:
    "Regístrate en Inmobiliaria RD para encontrar y guardar propiedades en República Dominicana.",
};

export default function RegistroPage() {
  return <AuthForm mode="registro" />;
}
