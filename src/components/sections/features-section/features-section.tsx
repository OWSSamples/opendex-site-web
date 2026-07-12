"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Fingerprint, ShieldCheck, BrainCircuit, KeyRound, Settings, BarChart3, LucideIcon } from 'lucide-react';
import { cn } from "@/lib/utils";

const features = [
  {
    name: "WebAuthn (sin contraseñas)",
    description: "Autenticación biométrica y segura que elimina la necesidad de contraseñas, ofreciendo una experiencia de usuario sin fricciones y a prueba de phishing.",
    icon: Fingerprint,
    longDescription: "Implementa el estándar de oro en autenticación. Permite a tus usuarios iniciar sesión con su huella digital, reconocimiento facial o llaves de seguridad físicas, aumentando la seguridad y la conveniencia."
  },
  {
    name: "Políticas Adaptativas (OPA)",
    description: "Define políticas de acceso granulares que se adaptan dinámicamente al contexto del usuario, como su ubicación, dispositivo o comportamiento.",
    icon: ShieldCheck,
    longDescription: "Utiliza el poder de Open Policy Agent para crear reglas de autorización sofisticadas. Adapta el acceso en tiempo real según el nivel de riesgo, garantizando que solo los usuarios correctos tengan acceso a los recursos adecuados."
  },
  {
    name: "IA de Detección de Amenazas",
    description: "Nuestra IA analiza patrones de acceso en tiempo real para detectar y bloquear actividades sospechosas antes de que se conviertan en una amenaza.",
    icon: BrainCircuit,
    longDescription: "Adelántate a los atacantes con nuestro motor de IA. Detecta inicios de sesión imposibles, secuestros de sesión y ataques de fuerza bruta, protegiendo proactivamente las cuentas de tus usuarios."
  },
  {
    name: "Autenticación ZKP",
    description: "Implementa pruebas de conocimiento cero para una validación de identidad que preserva la privacidad y ofrece seguridad matemática.",
    icon: KeyRound,
    longDescription: "Sitúate en la vanguardia de la seguridad de identidad. Con ZKP, los usuarios pueden probar su identidad sin revelar ninguna información sensible, garantizando la máxima privacidad y confianza."
  },
  {
    name: "Integración OAuth2/OIDC",
    description: "Conéctate fácilmente con cualquier proveedor de identidad existente, ya sea social o empresarial, para unificar tu ecosistema de autenticación.",
    icon: Settings,
    longDescription: "No importa dónde se encuentren tus usuarios, Opendex se integra a la perfección. Ofrece inicio de sesión con Google, Microsoft, GitHub o cualquier otro proveedor OIDC/OAuth2 con solo unos clics."
  },
  {
    name: "Panel de Métricas",
    description: "Visualiza el comportamiento de tus usuarios y la salud de tu sistema de identidad con un dashboard intuitivo y personalizable.",
    icon: BarChart3,
    longDescription: "Toma decisiones informadas con datos en tiempo real. Monitorea registros de usuarios, inicios de sesión, eventos de seguridad y más, todo desde un panel centralizado y fácil de usar."
  },
];

type Feature = {
  name: string;
  description: string;
  icon: LucideIcon;
  longDescription: string;
}

export function FeaturesSection() {
  const [activeFeature, setActiveFeature] = useState(features[0]);

  return (
    <section className="w-full py-16 sm:py-20 bg-black">
      <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-base font-semibold leading-7 text-indigo-400">Todo lo que necesitas</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[54px] lg:leading-[54px]">
            La plataforma de identidad más avanzada
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-300 max-w-3xl mx-auto font-ranade">
            Desde autenticación sin contraseña hasta defensas proactivas contra amenazas, Opendex proporciona las herramientas para construir experiencias de usuario seguras y fluidas.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12"
        >
          <div className="col-span-1 md:col-span-4">
            <div className="relative flex flex-col gap-2">
              {features.map((feature) => (
                <div
                  key={feature.name}
                  className="relative"
                >
                  {activeFeature.name === feature.name && (
                    <motion.div
                      layoutId="active-feature-highlight"
                      className="absolute inset-0 rounded-lg bg-gray-800"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <button
                    onClick={() => setActiveFeature(feature)}
                    className={cn(
                      "relative w-full text-left p-4 rounded-lg transition-colors",
                      activeFeature.name === feature.name
                        ? "text-white"
                        : "text-gray-400 hover:text-white"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <feature.icon className="h-6 w-6 shrink-0" />
                      <div>
                        <p className="font-semibold">{feature.name}</p>
                        <p className="text-sm font-ranade">{feature.description}</p>
                      </div>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>
          <div className="col-span-1 md:col-span-8">
            <div className="relative w-full h-full min-h-[300px] md:min-h-full rounded-xl bg-gray-900 border border-gray-800 p-8 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFeature.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="h-full flex flex-col justify-center"
                  >
                    <div className="mb-6 bg-gray-800 w-16 h-16 flex items-center justify-center rounded-2xl shadow-md border border-gray-700">
                        <activeFeature.icon className="h-8 w-8 text-indigo-500" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">{activeFeature.name}</h3>
                    <p className="text-gray-300 text-lg leading-relaxed font-ranade">
                      {activeFeature.longDescription}
                    </p>
                  </motion.div>
                </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
