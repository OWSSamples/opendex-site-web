import {useEffect} from "react";
import {CorporatePageHero} from "./CorporatePageHero";
import {CorporatePageOverview} from "./CorporatePageOverview";
import {CorporatePageRelated} from "./CorporatePageRelated";
import type {CorporatePage as CorporatePageData} from "./corporate-page.types";

type CorporatePageProps = {
  page: CorporatePageData;
};

export function CorporatePage({page}: CorporatePageProps) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${page.label} | Opendex`;

    return () => {
      document.title = previousTitle;
    };
  }, [page.label]);

  return (
    <main className="bg-[#f7f8f8] text-[#0a123d] [font-family:var(--font-ft-kunst)]">
      <CorporatePageHero page={page} />
      <CorporatePageOverview page={page} />
      <CorporatePageRelated page={page} />
    </main>
  );
}
