type CorporateNavigationItem = {
  path: `/${string}`;
  label: string;
  menuDescription: string;
};

type CorporateNavigationSection = {
  key: "company" | "research" | "foundations" | "deployment" | "technology" | "future";
  title: string;
  homeHref: `/${string}`;
  items: readonly CorporateNavigationItem[];
};

export const corporateNavigationSections = [
  {
    key: "company",
    title: "Company",
    homeHref: "/#about",
    items: [
      {path: "/about/opendex", label: "Opendex", menuDescription: "Corporate identity and direction"},
      {path: "/about/our-point-of-view", label: "Our point of view", menuDescription: "How we approach useful technology"},
      {path: "/about/opendex-and-ows", label: "Opendex and OWS", menuDescription: "Identity, research and operational work"},
      {path: "/about/our-practice", label: "Our practice", menuDescription: "How our work is structured"},
      {path: "/about/corporate-direction", label: "Corporate direction", menuDescription: "The principles guiding our work"},
      {path: "/about/where-we-help", label: "Where we help", menuDescription: "Contexts where our work can contribute"},
      {path: "/about/looking-ahead", label: "Looking ahead", menuDescription: "The work we are preparing next"},
    ],
  },
  {
    key: "research",
    title: "Research",
    homeHref: "/#what-we-do",
    items: [
      {path: "/research/applied-research", label: "Applied research", menuDescription: "Technology explored in real conditions"},
      {path: "/research/open-knowledge", label: "Open knowledge", menuDescription: "Findings prepared for wider use"},
      {path: "/research/shared-methods", label: "Shared methods", menuDescription: "Decisions and methods made reusable"},
      {path: "/research/technology-research", label: "Technology research", menuDescription: "Technical possibilities under study"},
      {path: "/research/public-interest", label: "Public interest", menuDescription: "Research connected to shared needs"},
      {path: "/research/research-notes", label: "Research notes", menuDescription: "Context preserved alongside findings"},
      {path: "/research/emerging-technology", label: "Emerging technology", menuDescription: "New capabilities assessed with purpose"},
    ],
  },
  {
    key: "foundations",
    title: "Foundations",
    homeHref: "/#technology",
    items: [
      {path: "/technology/digital-foundations", label: "Digital foundations", menuDescription: "Durable systems and documentation"},
      {path: "/technology/open-foundations", label: "Open foundations", menuDescription: "Technology designed for extension"},
      {path: "/technology/research-outputs", label: "Research outputs", menuDescription: "Knowledge connected to implementation"},
      {path: "/technology/shared-technology", label: "Shared technology", menuDescription: "Foundations others can build upon"},
      {path: "/technology/documentation", label: "Documentation", menuDescription: "Context preserved with the work"},
    ],
  },
  {
    key: "deployment",
    title: "Deployment",
    homeHref: "/#where-we-help",
    items: [
      {path: "/deployment/deployment-pathways", label: "Deployment pathways", menuDescription: "Clear routes from research into use"},
      {path: "/deployment/technology-decisions", label: "Technology decisions", menuDescription: "Context for adoption and implementation"},
      {path: "/deployment/connected-work", label: "Connected work", menuDescription: "Continuity across teams and systems"},
      {path: "/deployment/practical-deployment", label: "Practical deployment", menuDescription: "Work prepared for real environments"},
      {path: "/deployment/operational-continuity", label: "Operational continuity", menuDescription: "Technology designed to remain useful"},
      {path: "/deployment/deployment-readiness", label: "Deployment readiness", menuDescription: "Foundations prepared before release"},
      {path: "/deployment/knowledge-continuity", label: "Knowledge continuity", menuDescription: "Context retained beyond delivery"},
    ],
  },
  {
    key: "technology",
    title: "Technology",
    homeHref: "/#technology",
    items: [
      {path: "/technology/open-source-work", label: "Open source work", menuDescription: "Software for inspection and reuse"},
      {path: "/technology/technology-outputs", label: "Technology outputs", menuDescription: "Practical results from our research"},
      {path: "/technology/responsible-technology", label: "Responsible technology", menuDescription: "Useful systems built with context"},
      {path: "/technology/useful-technology", label: "Useful technology", menuDescription: "Technical work grounded in purpose"},
      {path: "/technology/digital-systems", label: "Digital systems", menuDescription: "Foundations for long-term work"},
    ],
  },
  {
    key: "future",
    title: "Looking ahead",
    homeHref: "/#looking-ahead",
    items: [
      {path: "/future/what-we-are-exploring", label: "What we are exploring", menuDescription: "Questions and possibilities under study"},
      {path: "/future/future-programmes", label: "Future programmes", menuDescription: "Long-term work moving toward use"},
      {path: "/future/partnerships", label: "Partnerships", menuDescription: "Shared pathways for future deployment"},
      {path: "/future/what-we-are-developing", label: "What we are developing", menuDescription: "Technology advancing through practice"},
      {path: "/future/what-we-will-deploy", label: "What we will deploy", menuDescription: "Work being prepared for wider use"},
      {path: "/future/long-term-programmes", label: "Long-term programmes", menuDescription: "Work designed to evolve over time"},
      {path: "/future/open-collaboration", label: "Open collaboration", menuDescription: "Future work strengthened by participation"},
    ],
  },
] as const satisfies readonly CorporateNavigationSection[];

export type CorporatePagePath = (typeof corporateNavigationSections)[number]["items"][number]["path"];
export type CorporateSectionKey = (typeof corporateNavigationSections)[number]["key"];

export type CorporatePageMetadata = {
  path: CorporatePagePath;
  section: string;
  sectionHref: string;
  label: string;
};

const corporatePageMetadata = new Map<string, CorporatePageMetadata>();

for (const section of corporateNavigationSections) {
  for (const item of section.items) {
    corporatePageMetadata.set(item.path, {
      path: item.path,
      section: section.title,
      sectionHref: section.homeHref,
      label: item.label,
    });
  }
}

export function getCorporatePageMetadata(pathname: string) {
  return corporatePageMetadata.get(pathname);
}

export function isCorporatePagePath(pathname: string): pathname is CorporatePagePath {
  return corporatePageMetadata.has(pathname);
}
