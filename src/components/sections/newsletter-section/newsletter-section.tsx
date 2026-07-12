"use client"

import { Logo } from '@/components/layout/logo/logo';
import {
  InputButton,
  InputButtonAction,
  InputButtonProvider,
  InputButtonSubmit,
  InputButtonInput,
} from '@/components/animate-ui/buttons/input';

const sponsors = ['transistor', 'tuple', 'statickit', 'mirage', 'laravel', 'statamic'];
const topRowSponsors = sponsors.slice(0, 3);
const bottomRowSponsors = sponsors.slice(3, 6);

export function NewsletterSection() {
  return (
    <section className="w-full py-16 sm:py-24 bg-white dark:bg-gray-900">
      <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Con la confianza de los innovadores
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600 dark:text-gray-300 font-ranade">
            Empresas líderes utilizan Opendex para asegurar sus aplicaciones y proteger a sus usuarios.
          </p>
          
          <div className="relative mt-12 w-full max-w-4xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
            <div className="flex w-max animate-scroll-right space-x-12">
              {[...topRowSponsors, ...topRowSponsors].map((name, index) => (
                <div key={index} className="flex-shrink-0">
                  <Logo name={name} />
                </div>
              ))}
            </div>
            <div className="flex w-max animate-scroll-left space-x-12 mt-8">
               {[...bottomRowSponsors, ...bottomRowSponsors].map((name, index) => (
                <div key={index} className="flex-shrink-0">
                  <Logo name={name} />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative mt-24 rounded-2xl p-px shadow-lg bg-gradient-to-b from-gray-200 to-transparent dark:from-gray-700">
            <div className="relative rounded-[15px] bg-white p-8 dark:bg-gray-900 sm:p-12 h-auto sm:h-[318px] flex flex-col justify-center overflow-hidden">
                <div className="absolute inset-0 -z-10">
                     <div
                        aria-hidden="true"
                        className="absolute inset-x-0 -top-40 transform-gpu overflow-hidden blur-3xl"
                    >
                        <div
                        style={{
                            clipPath:
                            'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
                        }}
                        className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#a0e9ff] to-[#a162e8] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
                    <div>
                        <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">Mantente actualizado</h3>
                        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 font-ranade">
                        Recibe actualizaciones sobre nuestra plataforma y sé el primero en enterarte de las nuevas funciones.
                        </p>
                    </div>
                    <form className="flex flex-col gap-4 w-full">
                        <InputButtonProvider>
                            <InputButton>
                                <InputButtonAction>Suscríbete</InputButtonAction>
                                <InputButtonSubmit>Enviar</InputButtonSubmit>
                            </InputButton>
                            <InputButtonInput type="email" placeholder="Correo electrónico" />
                        </InputButtonProvider>
                    </form>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}
