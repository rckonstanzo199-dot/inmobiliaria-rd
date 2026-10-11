
import type { Metadata } from "next";
import AuthForm from "@/components/auth-form";

export const metadata: Metadata = {
  title: "Nueva contraseña | Inmobiliaria RD",
  description:
    "Actualiza de forma segura la contraseña de tu cuenta en Inmobiliaria RD.",
};

export default function ActualizarContrasenaPage() {
  return <AuthForm mode="actualizar" />;
}
