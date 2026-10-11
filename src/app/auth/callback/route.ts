
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);

  const code = searchParams.get("code");
  const requestedNext =
    searchParams.get("next") ?? "/mi-cuenta";

  const allowedNext = [
    "/mi-cuenta",
    "/actualizar-contrasena",
  ];

  const next = allowedNext.includes(requestedNext)
    ? requestedNext
    : "/mi-cuenta";

  if (!code) {
    return NextResponse.redirect(
      new URL("/login?error=enlace-invalido", origin)
    );
  }

  const supabase = await createClient();

  const { error } =
    await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    return NextResponse.redirect(
      new URL("/login?error=enlace-invalido", origin)
    );
  }

  return NextResponse.redirect(new URL(next, origin));
}
