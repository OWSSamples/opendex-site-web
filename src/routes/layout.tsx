import type { ReactNode } from "react";
import "@/styles/globals.css";
import { Header } from "@/components/layout/header/header";
import { Footer } from "@/components/layout/footer/footer";
import { AppProviders } from "@/components/providers/AppProviders";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <AppProviders>
      <Header />
      {children}
      <Footer />
    </AppProviders>
  );
}
