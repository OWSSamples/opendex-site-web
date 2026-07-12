"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import { CookieBanner } from "@/components/cookie-banner";
import { AppScript } from "@/components/compat/AppScript";

type AppProvidersProps = {
  children: ReactNode;
};

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <AppScript src="https://animatedicons.co/scripts/embed-animated-icons.js" strategy="afterInteractive" />
      {children}
      <CookieBanner />
      <Toaster />
    </ThemeProvider>
  );
}
