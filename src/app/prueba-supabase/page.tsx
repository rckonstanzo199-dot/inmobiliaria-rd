
import { createClient } from "@/lib/supabase/server";

export default async function PruebaSupabase() {
  const supabase = await createClient();

  const { data: provincias, error } = await supabase
    .from("provincias")
    .select("id, nombre")
    .order("nombre", { ascending: true });

  if (error) {
    return (
      <main className="min-h-screen bg-red-50 p-6">
        <h1 className="text-2xl font-bold text-red-700">
          Error de conexión con Supabase
        </h1>

        <p className="mt-4 text-red-600">
          {error.message}
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold text-slate-900">
          Inmobiliaria RD
        </h1>

        <p className="mt-2 text-slate-600">
          Primera conexión con Supabase
        </p>

        <div className="mt-8 rounded-xl border border-green-200 bg-green-50 p-5">
          <h2 className="font-semibold text-green-800">
            Consulta realizada correctamente
          </h2>

          <p className="mt-2 text-green-700">
            Divisiones provinciales encontradas:{" "}
            {provincias?.length ?? 0}
          </p>
        </div>

        <h2 className="mt-8 text-xl font-semibold text-slate-900">
          Provincias de República Dominicana
        </h2>

        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {provincias?.map((provincia) => (
            <li
              key={provincia.id}
              className="rounded-lg border border-slate-200 bg-white p-4 text-slate-800 shadow-sm"
            >
              {provincia.nombre}
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
