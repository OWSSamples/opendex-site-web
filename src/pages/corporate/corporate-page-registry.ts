import {companyPageContent} from "./content/company-pages";
import {deploymentPageContent} from "./content/deployment-pages";
import {foundationsPageContent} from "./content/foundations-pages";
import {futurePageContent} from "./content/future-pages";
import {researchPageContent} from "./content/research-pages";
import {technologyPageContent} from "./content/technology-pages";
import {
  corporateNavigationSections,
  getCorporatePageMetadata,
  type CorporatePagePath,
} from "./corporate-page-manifest";
import type {CorporatePage, CorporatePageCopy} from "./corporate-page.types";

const corporatePageContent = {
  ...companyPageContent,
  ...researchPageContent,
  ...foundationsPageContent,
  ...deploymentPageContent,
  ...technologyPageContent,
  ...futurePageContent,
} satisfies Record<CorporatePagePath, CorporatePageCopy>;

const corporatePagesByPath = new Map<string, CorporatePage>();

for (const section of corporateNavigationSections) {
  for (const item of section.items) {
    const metadata = getCorporatePageMetadata(item.path);

    if (!metadata) {
      continue;
    }

    corporatePagesByPath.set(item.path, {
      ...metadata,
      ...corporatePageContent[item.path],
    });
  }
}

export function getCorporatePageByPath(pathname: string) {
  return corporatePagesByPath.get(pathname);
}
