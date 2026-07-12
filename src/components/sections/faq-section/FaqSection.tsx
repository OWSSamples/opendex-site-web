'use client';

import Link from '@/components/compat/AppLink';
import { motion } from 'framer-motion';

const faqs = [
  {
    title: '¿Cómo protege Cursor mi código?',
    content:
      'Todo el código se cifra con TLS 1.2 en tránsito y AES 256 en reposo, con el Modo de Privacidad activado por defecto para usuarios Business y Enterprise, garantizando cero retención de datos de código. Contamos con la certificación SOC2 Tipo II. Obtenga más información en ',
    link: { href: 'https://trust.cursor.com', label: 'trust.cursor.com' },
  },
  {
    title: '¿Ofrecen soporte on-premise o en VPC?',
    content:
      'Aunque operamos exclusivamente en AWS con medidas de seguridad de nivel empresarial y cumplimiento SOC2 Tipo II, nuestra arquitectura en la nube está diseñada para igualar o superar los beneficios de rendimiento y seguridad que esperaría de las soluciones on-premise.',
  },
  {
    title: '¿Existen descuentos por volumen?',
    content: 'Actualmente no ofrecemos precios ni descuentos por volumen.',
  },
  {
    title: '¿Ofrecen soporte para SSO?',
    content:
      'Sí, las empresas tienen acceso a la integración de SSO SAML 2.0 con soporte de autenticación Just-in-Time.',
  },
  {
    title: '¿Debería usar el plan Enterprise o Business?',
    content:
      'Si está interesado en una compra de al menos 250 licencias de Cursor para su organización, el plan Enterprise ofrece soporte y opciones de facturación adicionales. De lo contrario, nuestro plan Business ofrece exactamente la misma funcionalidad de producto, pero le permite empezar hoy mismo.',
  },
  {
    title: '¿Cómo se desempeña Cursor en mi base de código?',
    content:
      'Cursor maneja eficientemente bases de código masivas con cientos de miles de archivos a través de una indexación inteligente.',
  },
  {
    title: '¿Pueden proporcionar documentación de seguridad?',
    content: 'Sí, la documentación de seguridad completa está disponible en nuestro ',
    link: {
      href: '#',
      label: 'Centro de Confianza',
    },
    link2: {
      href: '#',
      label: 'FAQ de seguridad',
    },
  },
  {
    title: "¿Cómo puedo ver y gestionar el uso de Cursor en mi organización?",
    content:
      'Los administradores pueden acceder a la información de uso y a las métricas clave a través del ',
    link: {
      href: '#',
      label: 'Panel de Administración',
    },
  },
];

// Variants para animación de fade + slide
const containerVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      when: 'beforeChildren',
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function FaqSection() {
  return (
    <motion.section
      className="bg-black text-white py-16 px-4 sm:px-8"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
    >
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-3xl font-bold mb-10"
          variants={cardVariants}
        >
          Preguntas frecuentes
        </motion.h2>

        <motion.div
          className="grid gap-6 md:grid-cols-3"
          variants={containerVariants}
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="bg-neutral-900 rounded-xl p-6 border border-neutral-800"
            >
              <h3 className="text-lg font-semibold mb-2">{faq.title}</h3>
              <p className="text-sm text-neutral-300">
                {faq.content}
                {faq.link && (
                  <Link
                    href={faq.link.href}
                    className="text-blue-400 underline ml-1 hover:text-blue-300"
                  >
                    {faq.link.label}
                  </Link>
                )}
                {faq.link2 && (
                  <>
                    {' y '}
                    <Link
                      href={faq.link2.href}
                      className="text-blue-400 underline hover:text-blue-300"
                    >
                      {faq.link2.label}
                    </Link>
                    .
                  </>
                )}
              </p>
            </motion.div>
          ))}

          {/* Card de contacto */}
          <motion.div
            variants={cardVariants}
            className="bg-neutral-900 rounded-xl p-6 border border-neutral-800 md:col-span-1"
            whileHover={{ scale: 1.02 }}
          >
            <h3 className="text-lg font-semibold mb-2">
              ¿Dónde puedo hacer más preguntas?
            </h3>
            <p className="text-sm text-neutral-300 mb-4">
              Si tiene más preguntas, no dude en enviarnos un correo electrónico directamente a{' '}
              <a
                href="mailto:enterprise@cursor.com"
                className="text-red-400 underline"
              >
                enterprise@cursor.com
              </a>
              .
            </p>
            <motion.div
              className="flex gap-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <button className="button-orb-fill h-8 rounded-[4px] bg-white px-5 text-[13px] font-semibold text-black transition hover:text-white [--button-orb-fill:#111111]">
                Contactar a Ventas
              </button>
              <button className="button-orb-fill h-8 rounded-[4px] border border-white bg-neutral-800 px-5 text-[13px] font-semibold text-white transition hover:text-black [--button-orb-fill:#ffffff]">
                Centro de Confianza
              </button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
