"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const infoCards = [
    {
        title: "Descubra la innovación en identidad en la nube",
        description: "Aprenda cómo Opendex ayuda a las organizaciones a mejorar la seguridad y la experiencia del usuario final.",
        link: "#"
    },
    {
        title: "Tres casos de uso probados de la IA generativa",
        description: "Potencie la seguridad, maximice la productividad y logre más con la IA para la detección de amenazas.",
        link: "#"
    },
    {
        title: "Cómo Opendex ayuda a las empresas B2B",
        description: "Descubra cómo Opendex ayuda a las organizaciones del sector B2B a gestionar identidades de socios y clientes.",
        link: "#"
    },
    {
        title: "La hoja de ruta para la autenticación moderna",
        description: "Descubra tres beneficios estratégicos en los que la autenticación moderna puede aportar valor a su organización.",
        link: "#"
    }
];

export function InfoCards() {
    return (
        <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {infoCards.map((card, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="group relative flex flex-col p-6 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:shadow-lg hover:border-primary/50 transition-all duration-300"
                    >
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{card.title}</h3>
                        <p className="mt-2 flex-grow text-gray-600 dark:text-gray-400 font-ranade text-sm">{card.description}</p>
                        <a href={card.link} className="mt-4 flex items-center text-sm font-semibold text-primary">
                            Más información <ArrowRight className="ml-1 h-4 w-4" />
                        </a>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}
