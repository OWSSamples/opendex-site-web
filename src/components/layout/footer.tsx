import React from 'react';
import Link from '@/components/compat/AppLink';

const footerLinks = {
  novedades: [
    { name: 'Surface Pro', href: '#' },
    { name: 'Surface Laptop', href: '#' },
    { name: 'Microsoft Copilot', href: '#' },
    { name: 'Microsoft 365', href: '#' },
    { name: 'Explora los productos', href: '#' },
    { name: 'Aplicaciones de Windows 11', href: '#' },
  ],
  store: [
    { name: 'Perfil de la cuenta', href: '#' },
    { name: 'Centro de descargas', href: '#' },
    { name: 'Soporte de Opendex Store', href: '#' },
    { name: 'Devoluciones y reembolsos', href: '#' },
    { name: 'Seguimiento de pedidos', href: '#' },
  ],
  educacion: [
    { name: 'Opendex Educación', href: '#' },
    { name: 'Dispositivos para el sector educativo', href: '#' },
    { name: 'Microsoft Teams para Educación', href: '#' },
    { name: 'Microsoft 365 Educación', href: '#' },
    { name: 'Office Educación', href: '#' },
    { name: 'Entrenamiento y desarrollo para educadores', href: '#' },
    { name: 'Ofertas para estudiantes y padres', href: '#' },
    { name: 'Azure para estudiantes', href: '#' },
  ],
  empresa: [
    { name: 'Opendex Cloud', href: '#' },
    { name: 'Seguridad de Opendex', href: '#' },
    { name: 'Azure', href: '#' },
    { name: 'Dynamics 365', href: '#' },
    { name: 'Opendex 365', href: '#' },
    { name: 'Opendex Advertising', href: '#' },
    { name: 'Opendex 365 Copilot', href: '#' },
    { name: 'Opendex Teams', href: '#' },
  ],
  desarrollador: [
    { name: 'Desarrollador de Opendex', href: '#' },
    { name: 'Opendex Learn', href: '#' },
    { name: 'Marketplace de IA', href: '#' },
    { name: 'Comunidad de Opendex Tech', href: '#' },
    { name: 'Marketplace de Azure', href: '#' },
    { name: 'AppSource', href: '#' },
    { name: 'Opendex Power Platform', href: '#' },
    { name: 'Visual Studio', href: '#' },
  ],
  compania: [
    { name: 'Trabajos', href: '#' },
    { name: 'Acerca de Opendex', href: '#' },
    { name: 'Privacidad en Opendex', href: '#' },
    { name: 'Inversionistas', href: '#' },
    { name: 'Sustentabilidad', href: '#' },
  ],
};

const bottomLinks = [
    { name: 'Ponte en contacto con Opendex', href: '#' },
    { name: 'Privacidad', href: '#' },
    { name: 'Aviso legal', href: '#' },
    { name: 'Marcas Registradas', href: '#' },
    { name: 'Sobre nuestra publicidad', href: '#' },
];

const CheckIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14.632 3.255C10.702 1.513 6.012 2.48 3.02 5.955L2 7L6.023 8.234L7.5 12.5L8.5 11.25C9.72 9.531 11.531 8.5 13.5 8.5C14.045 8.5 14.577 8.57 15.088 8.696L16.5 5.5L14.632 3.255Z" fill="#0078D4"/>
        <path d="M21 7L17.978 8.234L16.5 12.5L15.5 11.25C14.28 9.531 12.469 8.5 10.5 8.5C9.955 8.5 9.423 8.57 8.912 8.696L7.5 5.5L10.022 2C13.987 1.902 17.82 3.991 20 7.424V7H21Z" fill="#0078D4"/>
        <path d="M12.28 12.41L11 14L4 17L5.455 18.545L11.5 16.273L16.591 21L19 19.4L12.28 12.41Z" fill="#0078D4"/>
    </svg>
)

const GlobeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
    <circle cx="12" cy="12" r="10"></circle>
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
    <path d="M2 12h20"></path>
  </svg>
)


export function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
      <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          <div className="space-y-4">
            <h4 className="font-semibold text-sm text-gray-800 dark:text-gray-100">Novedades</h4>
            <ul className="space-y-3">
              {footerLinks.novedades.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-xs hover:underline">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-sm text-gray-800 dark:text-gray-100">Opendex Store</h4>
            <ul className="space-y-3">
              {footerLinks.store.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-xs hover:underline">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-sm text-gray-800 dark:text-gray-100">Educación</h4>
            <ul className="space-y-3">
              {footerLinks.educacion.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-xs hover:underline">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-sm text-gray-800 dark:text-gray-100">Empresa</h4>
            <ul className="space-y-3">
              {footerLinks.empresa.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-xs hover:underline">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-sm text-gray-800 dark:text-gray-100">Desarrollador y TI</h4>
            <ul className="space-y-3">
              {footerLinks.desarrollador.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-xs hover:underline">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-sm text-gray-800 dark:text-gray-100">Compañía</h4>
            <ul className="space-y-3">
              {footerLinks.compania.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-xs hover:underline">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-4">
            <Link href="#" className="flex items-center gap-2 hover:underline">
              <GlobeIcon />
              <span>Español (México)</span>
            </Link>
            <Link href="#" className="flex items-center gap-2 hover:underline">
              <CheckIcon />
              <span>Tus opciones de privacidad</span>
            </Link>
          </div>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-4 gap-y-2">
            {bottomLinks.map((link) => (
              <Link key={link.name} href={link.href} className="hover:underline">{link.name}</Link>
            ))}
            <span>&copy; Opendex {new Date().getFullYear()}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
