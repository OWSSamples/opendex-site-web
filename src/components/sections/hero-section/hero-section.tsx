"use client";

import { motion } from "framer-motion";

const titleContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const wordVariants = {
  hidden: { y: "100%", opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export function HeroSection() {
  const title = "La plataforma de identidad para la nueva generación de aplicaciones.";
  const announcement = "Anunciamos nuestra próxima ronda de financiación.";
  const readMore = "Leer más";
  const subtitle = "Ofrece a tus usuarios la máxima seguridad con una experiencia de inicio de sesión perfecta. Potenciado por IA y las últimas innovaciones en criptografía.";
  const getStarted = "Comenzar";
  const learnMore = "Aprende más";


  return (
    <div
      className="relative isolate px-6 pt-14 lg:px-8 overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://cdn.bucket.opendex.dev/Opendex%20Identity%20Platform/Backgrounds/image/10.%20Angle%20Gradient%20texture%20Background.webp')",
      }}
    >
      {/* Capa oscura encima del fondo */}
      <div className="absolute inset-0 bg-black/30" />

      <div className="relative mx-auto max-w-[1440px] py-32 sm:py-48 lg:py-56">
        {/* Notificación superior opcional */}
        <div className="hidden sm:mb-8 sm:flex sm:justify-start">
          <div className="relative rounded-full px-3 py-1 text-sm leading-6 text-gray-200 ring-1 ring-white/20 hover:ring-white/30">
            {announcement}{" "}
            <a href="#" className="text-indigo-400">
              <span aria-hidden="true" className="absolute inset-0" />
              {readMore} <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>

        {/* Título animado */}
        <div className="text-left">
          <motion.h1
            className="text-4xl tracking-tight text-white sm:text-6xl lg:text-[80px] lg:leading-[80px] font-neue-haas-grotesk-display whitespace-normal break-words"
            variants={titleContainerVariants}
            initial="hidden"
            animate="visible"
          >
            {title.split(" ").map((word, index) => (
              <motion.span
                key={index}
                className="inline"
                variants={wordVariants}
              >
                {word + "\u00A0" /* Espacio no separable */}
              </motion.span>
            ))}
          </motion.h1>

          {/* Subtítulo */}
          <p className="mt-6 text-lg leading-8 text-gray-300 max-w-2xl">
            {subtitle}
          </p>

          {/* Botones */}
          <div className="mt-10 flex items-center justify-start gap-x-6">
            <a
              href="#"
              className="button-orb-fill inline-flex h-8 items-center rounded-[4px] bg-indigo-600 px-5 text-[13px] font-semibold text-white shadow-sm hover:text-[#111111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 [--button-orb-fill:#ffffff]"
            >
              {getStarted}
            </a>
            <a href="#" className="text-sm font-semibold leading-6 text-white">
              {learnMore} <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
