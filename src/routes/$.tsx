import { ArrowLeft, Compass } from "lucide-react";
import { AppLink } from "@/components/compat/AppLink";

export default function NotFoundPage() {
  return (
    <main className="min-h-screen bg-[#f6f9fc] px-4 py-10 text-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-4xl flex-col items-center justify-center text-center">
        <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-700 text-white shadow-xl shadow-blue-700/20">
          <Compass className="h-8 w-8" />
        </div>

        <p className="text-sm font-semibold text-blue-700">404</p>
        <h1 className="mt-4 text-balance text-4xl font-semibold tracking-[-0.025em] text-slate-950 sm:text-6xl">
          No encontramos esta pagina.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
          La ruta puede haber cambiado o no estar disponible. Vuelve al inicio para continuar navegando en Opendex.
        </p>

        <AppLink
          href="/es"
          className="button-orb-fill mt-9 inline-flex h-8 items-center justify-center gap-2 rounded-[4px] bg-blue-700 px-5 text-[13px] font-semibold text-white shadow-lg shadow-blue-700/20 transition duration-200 hover:-translate-y-0.5 hover:text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 active:translate-y-0 [--button-orb-fill:#ffffff]"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al inicio
        </AppLink>
      </div>
    </main>
  );
}
