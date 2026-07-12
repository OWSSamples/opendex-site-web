"use client"

import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";

const pricingTiers = [
  {
    name: "Gratis",
    price: "$0",
    description: "Para individuos y proyectos pequeños que están empezando.",
    features: [
      "Hasta 1,000 MAUs",
      "Autenticación con redes sociales (2)",
      "Autenticación con Email y Contraseña",
      "Widgets de inicio de sesión personalizables",
      "Verificación de correo electrónico",
      "Alojamiento en nube compartida",
      "Soporte comunitario",
    ],
    buttonText: "Empieza Gratis",
    popular: false,
  },
  {
    name: "Pro",
    price: "$25",
    description: "Para startups y empresas en crecimiento que necesitan más potencia.",
    features: [
      "Hasta 20,000 MAUs",
      "WebAuthn y Passkeys",
      "Políticas de seguridad adaptativas",
      "Control de Acceso Basado en Roles (RBAC)",
      "Multi-Factor Authentication (MFA)",
      "IA de detección de amenazas básica",
      "Integración con proveedores de identidad (OIDC/SAML)",
      "Registros de auditoría (90 días)",
      "Dominios personalizados",
      "Soporte por correo electrónico",
    ],
    buttonText: "Elige Pro",
    popular: true,
  },
  {
    name: "Empresarial",
    price: "Custom",
    description: "Para grandes organizaciones con requisitos complejos.",
    features: [
      "MAUs ilimitados",
      "Despliegue en nube privada o on-premise",
      "Soporte 24/7 dedicado con canal de Slack",
      "SLA garantizado del 99.99%",
      "IA de detección de amenazas avanzada",
      "Autenticación ZKP",
      "Gestión avanzada de usuarios y grupos",
      "Breach Password Detection",
      "Soporte para múltiples regiones",
      "Asistencia en la migración",
    ],
    buttonText: "Contacta con Ventas",
    popular: false,
  },
];

const WavyBackgroundLines = () => (
    <svg
      className="absolute inset-0 w-full h-full opacity-10"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      <path
        d="M0,50 Q25,25 50,50 T100,50"
        stroke="white"
        strokeWidth="0.5"
        fill="none"
      />
      <path
        d="M0,55 Q25,30 50,55 T100,55"
        stroke="white"
        strokeWidth="0.5"
        fill="none"
      />
       <path
        d="M0,60 Q25,35 50,60 T100,60"
        stroke="white"
        strokeWidth="0.5"
        fill="none"
      />
       <path
        d="M0,65 Q25,40 50,65 T100,65"
        stroke="white"
        strokeWidth="0.5"
        fill="none"
      />
    </svg>
  );

export function PricingSection() {
  return (
    <section id="pricing" className="w-full py-16 sm:py-24 bg-white dark:bg-gray-900">
      <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl SpaceGrotesk tracking-tight text-gray-850 dark:text-white sm:text-4xl lg:text-[74px] lg:leading-[74px]">
          Planes comerciales adaptados a tu Escala
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600 dark:text-gray-300 font-ranade">
            Elige el plan que mejor se adapte a tus necesidades. Empieza gratis, escala sin límites.
          </p>
        </motion.div>

        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 text-white"
        >
            <div className="relative rounded-xl p-8 bg-gradient-to-br from-cyan-400 to-teal-500 overflow-hidden">
                <WavyBackgroundLines />
                <div className="relative z-10">
                    <h3 className="text-2xl font-bold">Plan gratuito</h3>
                    <p className="mt-4 text-white/80 font-ranade">
                        Obtenga Opendex gratis con hasta 7,500 usuarios activos e inicios de sesión ilimitados. No se necesita tarjeta de crédito.
                    </p>
                    <Button variant="outline" className="mt-6 bg-white text-black hover:bg-gray-100">
                        Empezar a construir con Opendex <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </div>
            </div>
            <div className="relative rounded-xl p-8 bg-gradient-to-br from-blue-500 to-indigo-600 overflow-hidden">
                <WavyBackgroundLines />
                <div className="relative z-10">
                    <h3 className="text-2xl font-bold">¿Tiene un caso de uso complejo?</h3>
                    <p className="mt-4 text-white/80 font-ranade">
                        Nos aseguraremos de que su empresa esté preparada para el éxito desde el primer día.
                    </p>
                    <Button variant="outline" className="mt-6 bg-white text-black hover:bg-gray-100">
                        Hable con un experto <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </div>
            </div>
        </motion.div>

        <div className="mt-20 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative flex flex-col rounded-2xl border ${tier.popular ? "border-primary shadow-2xl" : "border-gray-200 dark:border-gray-700"}`}
            >
              {tier.popular && (
                <div className="absolute top-0 -translate-y-1/2 w-full flex justify-center">
                  <div className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                    Más Popular
                  </div>
                </div>
              )}
              <Card className="flex flex-col flex-grow bg-transparent border-0 shadow-none">
                <CardHeader className="pt-10">
                  <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">{tier.name}</CardTitle>
                  <CardDescription className="pt-2 font-ranade">{tier.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <div className="my-6">
                    <span className="text-5xl font-bold text-gray-900 dark:text-white">{tier.price}</span>
                    {tier.name !== 'Empresarial' && <span className="text-gray-500 dark:text-gray-400">/mes</span>}
                  </div>
                  <ul className="space-y-4">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <Check className="h-5 w-5 text-primary" />
                        <span className="text-gray-700 dark:text-gray-300 font-ranade">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    className="w-full"
                    variant={tier.popular ? "default" : "outline"}
                    size="lg"
                  >
                    {tier.buttonText}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
