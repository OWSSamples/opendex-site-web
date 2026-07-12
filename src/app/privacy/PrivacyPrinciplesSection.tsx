import { motion } from "framer-motion";

export default function PrivacyPrinciples() {
  const principles = [
    {
      title: "No vendemos tu información personal a nadie.",
      description:
        "Usamos tus datos para ofrecer productos más útiles y seguros. Nunca vendemos tu información personal, ni siquiera con fines publicitarios.",
    },
    {
      title:
        "Somos transparentes respecto de los datos que recopilamos y los motivos por los que lo hacemos.",
      description:
        "Queremos que sepas qué datos recopilamos, cómo los usamos y por qué. La transparencia es clave para que tomes decisiones informadas.",
    },
    {
      title: "Te facilitamos el control de tu información personal.",
      description:
        "Puedes revisar, gestionar y eliminar tu información personal en cualquier momento desde la configuración de tu cuenta.",
    },
    {
      title: "Reducimos los datos que usamos para proteger aún más tu privacidad.",
      description:
        "Establecemos límites de retención y minimización de datos, eliminando periódicamente la información que ya no es necesaria.",
    },
    {
      title:
        "Desarrollamos productos que son seguros de forma predeterminada para protegerte.",
      description:
        "Nuestras tecnologías incorporan seguridad de forma predeterminada para que siempre estés protegido, sin importar tu nivel técnico.",
    },
    {
      title:
        "Desarrollamos tecnologías avanzadas de privacidad y las compartimos con otras personas.",
      description:
        "Innovamos en tecnologías de privacidad y colaboramos con socios, comunidades y organizaciones para elevar los estándares de seguridad en la web.",
    },
  ];

  return (
    <section className="bg-white px-4 sm:px-6 lg:px-12 py-20 font-sans">
      <div className="max-w-4xl mx-auto text-center">
        <motion.img
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          src="/shield-logo.svg"
          alt="Opendex Privacy"
          className="w-12 h-12 mx-auto mb-4"
        />
        <motion.p
          className="text-lg font-medium text-gray-700 mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Nuestros principios de privacidad
        </motion.p>
        <motion.h2
          className="text-4xl sm:text-5xl font-bold leading-tight"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Creamos productos que
          <br />
          <span className="text-blue-600">
            protegen la privacidad de nuestros usuarios
          </span>
        </motion.h2>
        <motion.p
          className="mt-6 text-lg text-gray-700 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Creamos productos que protegen la privacidad y que se adaptan a todas las necesidades. Eso significa que pensamos cuidadosamente en los datos que usamos y cómo los protegemos. Nos basamos en estos principios para crear procesos, productos y experiencias que mantienen la seguridad como eje principal.
        </motion.p>
      </div>

      <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {principles.map((item, index) => (
          <motion.div
            key={index}
            className="rounded-xl border border-gray-200 shadow-sm p-8 bg-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
          >
            <h3 className="text-xl font-semibold leading-snug text-gray-900 mb-3">
              <span className="text-blue-600 mr-1">{index + 1}.</span>
              {item.title}
            </h3>
            <p className="text-gray-700 text-base leading-relaxed">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
