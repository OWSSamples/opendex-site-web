"use client";

import { Button } from "@/components/ui/button";
import Image from "@/components/compat/AppImage";
import { ArrowRight, Download } from "lucide-react";
import { motion } from "framer-motion";

export function EbookSection() {
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="w-full py-16 sm:py-24">
      <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="relative rounded-2xl bg-gray-100 dark:bg-gray-800/50 p-8 sm:p-12 lg:p-16 overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <motion.h2
                variants={itemVariants}
                className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl"
              >
                Desarrollar o comprar: Guía para la evaluación de la gestión de identidades
              </motion.h2>
              <motion.p
                variants={itemVariants}
                className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300 font-ranade"
              >
                ¿Qué es la gestión de identidades y cuándo debe desarrollarla o comprarla? Descargue este completo libro electrónico gratuito de 22 páginas.
              </motion.p>
              <motion.div variants={itemVariants} className="mt-10">
                <Button size="lg" className="bg-gray-900 text-white hover:bg-gray-700 dark:bg-white dark:text-black dark:hover:bg-gray-200">
                  Descargar el informe oficial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </motion.div>
            </div>
            <motion.div
              variants={itemVariants}
              className="relative flex items-center justify-center h-80 lg:h-96"
            >
              <div className="relative w-64 h-80">
                <div className="absolute top-4 left-4 w-full h-full rounded-lg bg-white/50 dark:bg-gray-600/50 transform rotate-6 shadow-lg"></div>
                <div className="absolute top-2 left-2 w-full h-full rounded-lg bg-white/80 dark:bg-gray-700/80 transform rotate-3 shadow-lg"></div>
                <div className="absolute w-full h-full rounded-lg bg-white dark:bg-gray-800 shadow-xl overflow-hidden p-4 flex flex-col justify-between">
                    <div>
                        <div className="flex items-center gap-2">
                            <div className="h-4 w-4 rounded-full bg-primary/20"></div>
                            <p className="font-semibold text-sm">Opendex</p>
                        </div>
                        <p className="mt-4 text-lg font-bold">Build vs Buy</p>
                        <p className="text-xs text-gray-500 font-ranade">Guide to Identity Management</p>
                    </div>
                    <div className="w-full h-32">
                        <Image
                            src="https://images.unsplash.com/photo-1575823857138-d80155581d8c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxlYm9vayUyMGNvdmVyJTIwYWJzdHJhY3R8ZW58MHx8fHwxNzUzMTQwMzc3fDA&ixlib=rb-4.1.0&q=80&w=1080"
                            alt="Ebook cover abstract"
                            width={400}
                            height={200}
                            data-ai-hint="ebook cover abstract"
                            className="w-full h-full object-cover rounded-md"
                        />
                    </div>
                     <div className="flex justify-between items-center text-xs text-gray-400">
                        <span>WHITEPAPER</span>
                        <span>opendex.com</span>
                    </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
