
'use client';

import { useState, useEffect } from 'react';
import Link from '@/components/compat/AppLink';
import Image from '@/components/compat/AppImage';
import { opendexAssets } from '@/lib/opendex-assets';
import { AnimatePresence, motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

export function JoinUsSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1000); 

    return () => clearTimeout(timer);
  }, []);

  const handleAccept = () => {
    setIsVisible(false);
  };

  const handleDecline = () => {
    setIsVisible(false);
  };

  const handlePreferences = () => {
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/30 z-40"
          />
          <motion.div
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed bottom-4 left-4 right-4 sm:bottom-6 sm:left-auto sm:right-6 z-50 w-auto max-w-2xl"
          >
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-6">
              <div className="space-y-4">
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.3 }}
                  className="flex items-center gap-3"
                >
                  <div className="flex-shrink-0">
                    <Image
                      src={opendexAssets.logoBlue}
                      alt="Opendex Logo"
                      width={40}
                      height={40}
                      className="rounded-lg"
                    />
                  </div>
                  <div className="bg-gray-100 dark:bg-gray-700 text-sm font-semibold px-3 py-1 rounded-full">
                    Mejoramos con cookies
                  </div>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.4 }}
                  className="text-sm text-gray-600 dark:text-gray-300"
                >
                  Utilizamos cookies para mejorar su experiencia. Al continuar, usted acepta nuestras{' '}
                  <Link href="/politicas-de-privacidad" className="underline hover:text-blue-500">
                    Políticas de Privacidad
                  </Link>.
                </motion.p>

                <div className="flex flex-col sm:flex-row gap-3 w-full sm:justify-end">
                  <Button
                    variant="ghost"
                    onClick={handleDecline}
                    className="w-full sm:w-auto bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 hover:bg-purple-200"
                  >
                    Rechazar
                  </Button>
                  <Button
                    onClick={handlePreferences}
                    className="w-full sm:w-auto"
                  >
                    Editar preferencias
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleAccept}
                    className="w-full sm:w-auto"
                  >
                    Aceptar todo
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
