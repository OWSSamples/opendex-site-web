"use client";

import Image from "@/components/compat/AppImage";
import {opendexAssets} from "@/lib/opendex-assets";
import { motion } from "framer-motion";

export function CtaSection() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.6,
        ease: "easeOut",
      },
    }),
  };

  return (
    <section className="relative isolate overflow-hidden bg-white dark:bg-gray-900/50 px-6 py-24 sm:py-32 lg:px-8">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,hsl(var(--primary)/0.1),transparent)] opacity-30" />
      <div className="absolute inset-y-0 right-1/2 -z-10 mr-16 w-[200%] origin-bottom-left skew-x-[-30deg] bg-white dark:bg-gray-900 shadow-xl shadow-primary/10 ring-1 ring-primary/5 sm:mr-28 lg:mr-0 xl:mr-16 xl:origin-center" />
      <div className="mx-auto max-w-2xl lg:max-w-4xl">
        <motion.div
          custom={0}
          initial="hidden"
          whileInView="visible"
          variants={fadeIn}
          viewport={{ once: true }}
        >
          <Image
            alt="Opendex Logo"
            src={opendexAssets.logoBlue}
            width={128}
            height={48}
            className="mx-auto h-12 w-auto"
            style={{ objectFit: 'contain' }}
          />
        </motion.div>
        <motion.figure
          custom={1}
          initial="hidden"
          whileInView="visible"
          variants={fadeIn}
          viewport={{ once: true }}
          className="mt-10"
        >
          <blockquote className="text-center text-xl/8 font-semibold text-gray-900 dark:text-white sm:text-2xl/9">
            <p className="font-ranade">
              “Implementar Opendex transformó nuestra seguridad y experiencia de usuario. La autenticación sin contraseñas y la detección de amenazas con IA nos han dado una tranquilidad que no tiene precio.”
            </p>
          </blockquote>
          <figcaption className="mt-10">
            <Image
              alt="Foto de perfil de Judith Black"
              src="https://images.unsplash.com/photo-1750535135677-ed85c46d8201?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8cGVyc29uJTIwYXZhdGFyfGVufDB8fHx8MTc1MzEzNTcwNHww&ixlib=rb-4.1.0&q=80&w=1080"
              width={40}
              height={40}
              className="mx-auto h-10 w-10 rounded-full"
              data-ai-hint="person avatar"
            />
            <div className="mt-4 flex items-center justify-center space-x-3 text-base">
              <div className="font-semibold text-gray-900 dark:text-white">Judith Black</div>
              <svg width={3} height={3} viewBox="0 0 2 2" aria-hidden="true" className="fill-gray-900 dark:fill-gray-300">
                <circle r={1} cx={1} cy={1} />
              </svg>
              <div className="text-gray-600 dark:text-gray-400">CEO of Innovatech</div>
            </div>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
