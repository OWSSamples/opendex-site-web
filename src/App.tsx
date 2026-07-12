import RootLayout from "@/routes/layout";
import HomePage from "@/pages/home/HomePage";
import DevelopersPage from "@/routes/developers/page";
import PricingPage from "@/routes/pricing/page";
import NotFoundPage from "@/routes/$";

function getCurrentPath() {
  const pathname = window.location.pathname.replace(/\/+$/, "") || "/";
  return pathname.toLowerCase();
}

function resolvePage(pathname: string) {
  if (pathname === "/" || pathname === "/es" || pathname === "/en") {
    return <HomePage />;
  }

  if (pathname === "/developers") {
    return <DevelopersPage />;
  }

  if (pathname === "/pricing") {
    return <PricingPage />;
  }

  return <NotFoundPage />;
}

export default function App() {
  return <RootLayout>{resolvePage(getCurrentPath())}</RootLayout>;
}
