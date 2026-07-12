import {
  corporateNavigationSections,
  type CorporateSectionKey,
} from "@/pages/corporate/corporate-page-manifest";

type HeaderNavigationLink = {
  label: string;
  href: string;
};

type HeaderNavigationItem = {
  label: string;
  sectionKeys: readonly CorporateSectionKey[];
  panelWidthClass: string;
  gridClass: string;
  cta: HeaderNavigationLink;
  footerLinks: readonly HeaderNavigationLink[];
};

export const megaMenuColumns = corporateNavigationSections.map((section) => ({
  key: section.key,
  title: section.title,
  items: section.items.map((item) => ({
    label: item.label,
    description: item.menuDescription,
    href: item.path,
  })),
}));

export const headerNavigationItems: readonly HeaderNavigationItem[] = [
  {
    label: "About",
    sectionKeys: ["company", "future"],
    panelWidthClass: "max-w-[700px]",
    gridClass: "sm:grid-cols-2",
    cta: {label: "About Opendex", href: "/about/opendex"},
    footerLinks: [
      {label: "Our practice", href: "/about/our-practice"},
      {label: "Corporate direction", href: "/about/corporate-direction"},
      {label: "Looking ahead", href: "/about/looking-ahead"},
    ],
  },
  {
    label: "What we do",
    sectionKeys: ["research", "foundations", "technology"],
    panelWidthClass: "max-w-[1000px]",
    gridClass: "sm:grid-cols-2 xl:grid-cols-3",
    cta: {label: "Explore our work", href: "/research/applied-research"},
    footerLinks: [
      {label: "Applied research", href: "/research/applied-research"},
      {label: "Open foundations", href: "/technology/open-foundations"},
      {label: "Technology outputs", href: "/technology/technology-outputs"},
    ],
  },
  {
    label: "Where we help",
    sectionKeys: ["deployment"],
    panelWidthClass: "max-w-[460px]",
    gridClass: "grid-cols-1",
    cta: {label: "See where we help", href: "/about/where-we-help"},
    footerLinks: [
      {label: "Technology decisions", href: "/deployment/technology-decisions"},
      {label: "Deployment readiness", href: "/deployment/deployment-readiness"},
    ],
  },
  {
    label: "Technology",
    sectionKeys: ["foundations", "technology"],
    panelWidthClass: "max-w-[700px]",
    gridClass: "sm:grid-cols-2",
    cta: {label: "Explore technology", href: "/technology/technology-outputs"},
    footerLinks: [
      {label: "Digital foundations", href: "/technology/digital-foundations"},
      {label: "Open source work", href: "/technology/open-source-work"},
      {label: "Documentation", href: "/technology/documentation"},
    ],
  },
  {
    label: "Future",
    sectionKeys: ["future"],
    panelWidthClass: "max-w-[460px]",
    gridClass: "grid-cols-1",
    cta: {label: "See what comes next", href: "/future/future-programmes"},
    footerLinks: [
      {label: "Future programmes", href: "/future/future-programmes"},
      {label: "Open collaboration", href: "/future/open-collaboration"},
    ],
  },
];

export const languageItems = [
  {label: "English", href: "/en"},
  {label: "Español", href: "/es"},
] as const;
