import {lazy, Suspense} from "react";
import RootLayout from "@/routes/layout";
import HomePage from "@/pages/home/HomePage";
import {isCorporatePagePath} from "@/pages/corporate/corporate-page-manifest";
import DevelopersPage from "@/routes/developers/page";
import PricingPage from "@/routes/pricing/page";
import NotFoundPage from "@/routes/$";

const CorporatePageRoute = lazy(() =>
  import("@/pages/corporate/CorporatePageRoute").then((module) => ({
    default: module.CorporatePageRoute,
  })),
);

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

  if (isCorporatePagePath(pathname)) {
    return (
      <Suspense
        fallback={
          <main
            role="status"
            aria-live="polite"
            aria-busy="true"
            className="min-h-[70vh] bg-[#f7f8f8]"
          >
            <span className="sr-only">Loading page</span>
          </main>
        }
      >
        <CorporatePageRoute pathname={pathname} />
      </Suspense>
    );
  }

  return <NotFoundPage />;
}

export default function App() {
  return <RootLayout>{resolvePage(getCurrentPath())}</RootLayout>;
}
