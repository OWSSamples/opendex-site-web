export type CorporateVisual = "workspace" | "architecture";

export type CorporateWorkstream = {
  title: string;
  text: string;
};

export type CorporateRelatedLink = {
  label: string;
  href: string;
};

export type CorporatePageCopy = {
  title: string;
  summary: string;
  body: string;
  visual: CorporateVisual;
  visualCaption: string;
  workstreams: CorporateWorkstream[];
  related: CorporateRelatedLink[];
};

export type CorporatePage = CorporatePageCopy & {
  path: string;
  section: string;
  sectionHref: string;
  label: string;
};
