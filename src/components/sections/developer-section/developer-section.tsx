"use client";

import { motion } from "framer-motion";
import { Terminal, TypingAnimation, AnimatedSpan } from "@/components/magicui/terminal/terminal";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const codeSnippet = `
// Instala el SDK de Opendex
bun add @opendex/identity-sdk

// Configura el cliente de Opendex
import { OpendexClient } from '@opendex/identity-sdk';

const opendex = new OpendexClient({
  clientId: 'YOUR_CLIENT_ID',
  domain: 'YOUR_OPENDEX_DOMAIN',
});

// Implementa WebAuthn (Passkeys) en tu app
async function loginWithPasskey() {
  try {
    const session = await opendex.loginWithPasskey();
    redirectToApp(session);
  } catch (error) {
    showSafeError(error);
  }
}
`;

export function DeveloperSection() {
  return (
    <section className="relative w-full py-20 sm:py-28 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900/50 dark:to-gray-900 overflow-hidden">
        <div
            aria-hidden="true"
            className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
        >
            <div
            style={{
                clipPath:
                'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
            }}
            className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
            />
        </div>
      <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center lg:text-left"
          >
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl lg:text-6xl">
              Construido por desarrolladores, para desarrolladores
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300 font-ranade">
              Nuestra plataforma ofrece una experiencia de desarrollo de primera clase con SDKs intuitivos, documentación exhaustiva y APIs potentes para que integres la identidad de forma rápida y segura.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Button size="lg">
                Explorar Documentación
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline">
                Ver Guías de Inicio Rápido
              </Button>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <Terminal>
                <TypingAnimation text={codeSnippet} delay={100} />
            </Terminal>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
