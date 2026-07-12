"use client"

import { BuildingFilled, LockClosedFilled, DocumentCheckmarkFilled, GlobeFilled, FingerprintFilled, ShieldKeyholeFilled } from "@fluentui/react-icons";
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const securityFeatures = [
  {
    title: "Infraestructura Privada",
    description: "Despliega Opendex en tu propia nube o en nuestros centros de datos dedicados.",
    icon: <BuildingFilled className="h-8 w-8" />,
    className: "md:col-span-2",
  },
  {
    title: "Encriptación AES-256",
    description: "Todos los datos en reposo están protegidos con encriptación de grado militar.",
    icon: <LockClosedFilled className="h-8 w-8" />,
    className: "md:col-span-1",
  },
  {
    title: "Cumplimiento GDPR/SOC2",
    description: "Auditado y certificado para cumplir con los más altos estándares.",
    icon: <DocumentCheckmarkFilled className="h-8 w-8" />,
    className: "md:col-span-1",
  },
  {
    title: "Múltiples Regiones",
    description: "Garantiza baja latencia y alta disponibilidad con despliegue multirregional.",
    icon: <GlobeFilled className="h-8 w-8" />,
    className: "md:col-span-2",
  },
  {
    title: "WebAuthn & ZKP",
    description: "Las tecnologías de autenticación más seguras y resistentes al phishing.",
    icon: <FingerprintFilled className="h-8 w-8" />,
    className: "md:col-span-2",
  },
];

export function SecuritySection() {
  return (
    <section className="w-full py-16 sm:py-24 bg-white dark:bg-gray-900">
      <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-base font-semibold leading-7 text-indigo-600 dark:text-indigo-400">Seguridad Empresarial</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl lg:text-[54px] lg:leading-[54px]">
            Protección en cada capa
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300 max-w-3xl mx-auto font-ranade">
            Nuestra arquitectura de seguridad está diseñada para proteger tus activos más críticos, desde la infraestructura hasta el último byte de datos.
          </p>
        </motion.div>

        <div className="mt-20 grid grid-cols-1 gap-8 md:grid-cols-4">
          {securityFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              className={cn("h-full", feature.className)}
            >
              <motion.div
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="h-full"
              >
                <Card 
                  className="relative h-full bg-gray-50/50 dark:bg-gray-800/20 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 overflow-hidden group"
                >
                  <div className="absolute top-0 left-0 h-full w-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <CardHeader className="relative z-10">
                    <div className="mb-4 text-indigo-500 dark:text-indigo-400">
                      {feature.icon}
                    </div>
                    <CardTitle className="font-semibold text-gray-900 dark:text-white">{feature.title}</CardTitle>
                    <CardDescription className="pt-2 text-base text-gray-600 dark:text-gray-300 font-ranade">{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
