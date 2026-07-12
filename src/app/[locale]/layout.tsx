import type { Metadata, Viewport } from "next";
import "../globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import { cn } from "@/lib/utils";
import { CookieBanner } from "@/components/cookie-banner";
import Script from 'next/script';
import {NextIntlClientProvider} from 'next-intl';
import {getMessages} from 'next-intl/server';
import { Header } from "@/components/layout/header/header";
import { Footer } from "@/components/layout/footer/footer";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Opendex Identity Platform",
  description: "Unlock New Opportunities",
  icons: {
    icon: '/favicon.ico',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

const locales = ['en', 'es'];

export default async function RootLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const { locale } = await params;

  if (!locales.includes(locale)) {
    notFound();
  }
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
       <head>
        <link rel="stylesheet" href="https://use.typekit.net/emw3wdy.css" />
        {/* Meta tags para protección adicional */}
        <meta httpEquiv="X-Frame-Options" content="DENY" />
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
        <meta httpEquiv="Referrer-Policy" content="no-referrer" />
      </head>
      <body 
        className={cn(
          "min-h-screen bg-background font-sans antialiased"
        )}
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <Script src="https://animatedicons.co/scripts/embed-animated-icons.js" strategy="afterInteractive" />
            <Header />
            {children}
            <Footer />
            <CookieBanner />
            <Toaster />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
