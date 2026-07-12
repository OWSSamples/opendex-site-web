
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Github, Slack } from "lucide-react";
import Image from "@/components/compat/AppImage";

const GoogleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15.545 6.545a9 9 0 1 1-12.09 7.91" />
        <path d="M17 8h4v4" />
        <path d="M12 12L21 3" />
    </svg>
)

export function FinalCTA() {
  return (
    <section className="w-full bg-[#0c0c0d] text-white py-20 sm:py-28">
      <div className="container mx-auto max-w-7xl px-6">
        <div>
          <p className="text-sm text-gray-400">RECURSOS</p>
          <div className="mt-2 border-t border-gray-800"></div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Tarjeta Izquierda (Principal) */}
          <div className="bg-gradient-to-br from-[#3a1c71] via-[#d76d77] to-[#ffaf7b] rounded-xl p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-indigo-300">BLOG</p>
              <h3 className="mt-2 text-3xl font-bold">Auth0 anuncia Auth for GenAI →</h3>
              <p className="mt-2 text-gray-200 font-ranade">
                Conozca la forma como Auth for GenAI ayuda a asegurar sus aplicaciones GenAI.
              </p>
            </div>
            <div className="mt-8 bg-gray-900/50 backdrop-blur-sm p-4 rounded-lg border border-white/10">
                <div className="flex justify-between items-center">
                    <p className="text-sm">Log in</p>
                    <div className="flex items-center gap-2">
                        <Github className="w-4 h-4 text-gray-400"/>
                        <GoogleIcon />
                        <Slack className="w-4 h-4 text-gray-400"/>
                    </div>
                </div>
                <div className="mt-4 h-12 bg-gray-800/70 rounded-md flex items-center px-3">
                    <p className="text-gray-500 font-mono text-sm">Start typing...</p>
                </div>
            </div>
          </div>

          {/* Tarjetas Derechas */}
          <div className="flex flex-col gap-6">
            <div className="bg-gradient-to-r from-gray-900 to-black rounded-xl p-8 border border-gray-800">
              <p className="text-xs font-semibold text-indigo-300">BLOG</p>
              <h4 className="mt-2 text-xl font-semibold">¿Por qué Auth0? →</h4>
              <p className="mt-2 text-gray-400 font-ranade">
                Cómo evaluar una solución de Identidad y Autenticación de Clientes.
              </p>
            </div>
            <div className="bg-gradient-to-r from-gray-900 to-black rounded-xl p-8 border border-gray-800">
              <p className="text-xs font-semibold text-indigo-300">INFORME TÉCNICO</p>
              <h4 className="mt-2 text-xl font-semibold">Construir frente a Comprar: Guía para evaluar la gestión de identidades →</h4>
              <p className="mt-2 text-gray-400 font-ranade">
                6 señales de que necesita pasar de un enfoque “Hágalo usted mismo” a una solución de gestión de identidades.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20 text-center">
          <h2 className="text-3xl sm:text-4xl font-semibold">Empezar a construir gratuitamente</h2>
          <form className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
            <Input 
                type="email" 
                placeholder="Email de trabajo"
                className="bg-gray-900 border-gray-700 focus:ring-indigo-500 focus:border-indigo-500 rounded-xl px-4 py-6 w-full text-base"
            />
            <Button type="submit" size="lg" className="w-full bg-indigo-600 hover:bg-indigo-700 sm:w-auto">
              Comenzar <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
