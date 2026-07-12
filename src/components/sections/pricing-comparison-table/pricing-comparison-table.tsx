"use client"

import { Check, X } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";

const comparisonData = [
  { feature: "Usuarios activos mensuales (MAU)", free: "Hasta 1,000", pro: "Hasta 50,000", enterprise: "Ilimitados" },
  { feature: "Aplicaciones registradas", free: "1 app", pro: "5 apps", enterprise: "Ilimitadas" },
  { feature: "Login con Email y Contraseña", free: true, pro: true, enterprise: true },
  { feature: "WebAuthn / Passkeys", free: true, pro: true, enterprise: true },
  { feature: "Autenticación 2FA (TOTP)", free: false, pro: true, enterprise: true },
  { feature: "Pruebas de Conocimiento Cero (ZKP)", free: false, pro: false, enterprise: true },
  { feature: "OAuth2 + OpenID Connect", free: true, pro: true, enterprise: true },
  { feature: "Autenticación Federada (SAML, Entra ID, etc.)", free: false, pro: false, enterprise: true },
  { feature: "Autorización Adaptativa con OPA (Rego)", free: false, pro: true, enterprise: true },
  { feature: "Detección de amenazas con IA", free: false, pro: "Básico", enterprise: "Completo" },
  { feature: "Dashboard de métricas", free: "Básico", pro: "Avanzado", enterprise: "Avanzado + exportación" },
  { feature: "Branding Personalizado (Logo/Colores)", free: false, pro: "Parcial", enterprise: "Completo" },
  { feature: "Gestión de sesiones y auditoría", free: false, pro: true, enterprise: "✅ + exportación" },
  { feature: "API Logs + Webhooks", free: false, pro: true, enterprise: true },
  { feature: "Soporte técnico", free: "Solo email", pro: "Chat prioritario", enterprise: "Dedicado con SLA" },
  { feature: "Acceso a SDKs y documentación completa", free: true, pro: true, enterprise: true },
];

const CheckIcon = () => <Check className="h-6 w-6 text-green-500" />;
const CrossIcon = () => <X className="h-6 w-6 text-red-400" />;

const renderValue = (value: string | boolean) => {
  if (typeof value === 'boolean') {
    return value ? <CheckIcon /> : <CrossIcon />;
  }
  if (value.startsWith('✅')) {
    return <div className="flex items-center gap-2"><CheckIcon /> <span>{value.substring(2)}</span></div>
  }
  return value;
}

export function PricingComparisonTable() {
  return (
    <section className="w-full py-20 sm:py-32 bg-gray-50 dark:bg-gray-900/50">
      <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl lg:text-[54px] lg:leading-[54px]">
            Comparación detallada de planes
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600 dark:text-gray-300 font-ranade">
            Encuentra la funcionalidad exacta que necesitas para tu proyecto.
          </p>
        </div>

        <div className="mt-12 overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/20 shadow-sm">
          <Table className="min-w-full">
            <TableHeader>
              <TableRow className="bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                <TableHead className="w-[300px] py-4 px-4 text-left text-base font-semibold text-gray-800 dark:text-gray-100">Característica / Plan</TableHead>
                <TableHead className="py-4 px-4 text-center text-base font-semibold text-gray-800 dark:text-gray-100">🟢 Free</TableHead>
                <TableHead className="py-4 px-4 text-center text-base font-semibold text-gray-800 dark:text-gray-100">🔵 Pro <span className="text-sm font-normal">($49/mes)</span></TableHead>
                <TableHead className="py-4 px-4 text-center text-base font-semibold text-gray-800 dark:text-gray-100">🟣 Enterprise <span className="text-sm font-normal">(desde $499/mes)</span></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {comparisonData.map((item) => (
                <TableRow key={item.feature} className="dark:border-gray-700">
                  <TableCell className="py-4 px-4 text-sm font-medium text-gray-700 dark:text-gray-200">{item.feature}</TableCell>
                  <TableCell className="py-4 px-4 text-center text-sm">
                    <div className="flex justify-center items-center">{renderValue(item.free)}</div>
                  </TableCell>
                  <TableCell className="py-4 px-4 text-center text-sm">
                    <div className="flex justify-center items-center">{renderValue(item.pro)}</div>
                  </TableCell>
                  <TableCell className="py-4 px-4 text-center text-sm">
                    <div className="flex justify-center items-center">{renderValue(item.enterprise)}</div>
                  </TableCell>
                </TableRow>
              ))}
               <TableRow className="bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                  <TableCell className="py-5 px-4"></TableCell>
                  <TableCell className="py-5 px-4 text-center">
                    <Button variant="outline">Comenzar</Button>
                  </TableCell>
                  <TableCell className="py-5 px-4 text-center">
                    <Button>Elegir Pro</Button>
                  </TableCell>
                  <TableCell className="py-5 px-4 text-center">
                    <Button variant="ghost">Contactar a Ventas</Button>
                  </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </div>
    </section>
  );
}
