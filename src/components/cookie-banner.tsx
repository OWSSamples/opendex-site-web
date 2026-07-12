'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useIsMobile } from '@/hooks/use-mobile';
import Link from '@/components/compat/AppLink';
import Image from '@/components/compat/AppImage';
import { cn } from '@/lib/utils';


const COOKIE_CONSENT_KEY = 'cookie_consent_opendex';

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    try {
      const consent = localStorage.getItem(COOKIE_CONSENT_KEY);
      if (!consent) {
        setTimeout(() => setIsVisible(true), 1000);
      }
    } catch {
      setIsVisible(true);
    }
  }, []);

  const handleConsent = (consentType: 'accepted_all' | 'declined' | 'customized') => {
    try {
      localStorage.setItem(COOKIE_CONSENT_KEY, consentType);
    } catch {
      // Browser storage can be unavailable in private or restricted modes.
    }
    setIsVisible(false);
  };
  
  const handleAccept = () => handleConsent('accepted_all');
  const handleReject = () => handleConsent('declined');

  const handleCustomize = () => {
    handleConsent('customized');
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={cn(
          "fixed z-50 bg-background/95 backdrop-blur-md border shadow-2xl",
          isMobile 
            ? "bottom-0 left-0 right-0 rounded-t-3xl border-t border-x-0 border-b-0 p-6"
            : "bottom-6 left-6 right-6 md:left-auto md:right-6 md:max-w-md rounded-2xl border p-6"
        )}
      >
        {isMobile ? (
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="flex items-center space-x-3 mb-2">
              <Image 
                src="/public/assets-for-opendex/logo-for-opendex-blue.png" 
                alt="Opendex Logo" 
                width={32} 
                height={32}
                className="rounded-lg"
              />
              <h3 className="text-lg font-semibold text-foreground">
                Mejoramos con cookies
              </h3>
            </div>
            
            <p className="text-sm text-muted-foreground leading-relaxed">
              Utilizamos cookies para autenticar usuarios, recordar tus preferencias y optimizar el funcionamiento de nuestra plataforma de identidad. Al continuar, aceptas nuestras{' '}
              <Link href="#" className="text-primary hover:underline font-medium">
                Políticas de cookies
              </Link>
              .
            </p>
            
            <div className="flex flex-col w-full space-y-3 pt-2">
              <Button
                onClick={handleReject}
                variant="outline"
                className="w-full border-2 border-purple-600 bg-purple-600 text-white hover:border-purple-700 hover:bg-purple-700"
              >
                Rechazar
              </Button>
              
              <Button
                onClick={handleCustomize}
                variant="outline"
                className="w-full border-2 border-blue-600 bg-blue-600 text-white hover:border-blue-700 hover:bg-blue-700"
              >
                Editar preferencias
              </Button>
              
              <Button
                onClick={handleAccept}
                className="w-full border-2 border-gray-300 bg-white text-black hover:border-gray-400 hover:bg-gray-50"
              >
                Aceptar todo
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
               <Image 
                src="/public/assets-for-opendex/logo-for-opendex-blue.png" 
                alt="Opendex Logo" 
                width={40} 
                height={40}
                className="rounded-lg"
              />
              <h3 className="text-lg font-semibold text-foreground">Mejoramos con cookies</h3>
            </div>
             <p className="text-sm text-muted-foreground">
              Utilizamos cookies para autenticar usuarios, recordar tus preferencias y optimizar el funcionamiento de nuestra plataforma de identidad. Al continuar, aceptas nuestras{' '}
              <Link href="#" className="text-primary hover:underline font-medium">
                Políticas de cookies
              </Link>
              .
            </p>
            <div className="flex gap-3 justify-end">
                <Button onClick={handleReject} variant="ghost" size="sm">Rechazar</Button>
                <Button onClick={handleCustomize} variant="outline" size="sm">Editar preferencias</Button>
                <Button onClick={handleAccept} size="sm">Aceptar todo</Button>
            </div>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
