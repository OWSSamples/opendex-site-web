import {CloseButton, Popover, PopoverButton, PopoverGroup, PopoverPanel} from "@headlessui/react";
import Image from "@/components/compat/AppImage";
import Link from "@/components/compat/AppLink";
import {ArrowRight, ChevronDown, Globe2} from "lucide-react";
import type {PointerEvent} from "react";

function updateGlassHighlight(event: PointerEvent<HTMLDivElement>) {
  const panel = event.currentTarget;
  const bounds = panel.getBoundingClientRect();

  panel.style.setProperty("--glass-x", `${event.clientX - bounds.left}px`);
  panel.style.setProperty("--glass-y", `${event.clientY - bounds.top}px`);
}

const megaMenuColumns = [
  {
    title: "Company",
    items: [
      {label: "Opendex", description: "Corporate identity and direction", href: "/#about"},
      {label: "Our point of view", description: "How we approach useful technology", href: "/#about"},
      {label: "Opendex and OWS", description: "Identity, research and operational work", href: "/#about"},
      {label: "Our practice", description: "How our work is structured", href: "/#about"},
      {label: "Corporate direction", description: "The principles guiding our work", href: "/#about"},
      {label: "Where we help", description: "Contexts where our work can contribute", href: "/#where-we-help"},
      {label: "Looking ahead", description: "The work we are preparing next", href: "/#looking-ahead"},
    ],
  },
  {
    title: "Research",
    items: [
      {label: "Applied research", description: "Technology explored in real conditions", href: "/#what-we-do"},
      {label: "Open knowledge", description: "Findings prepared for wider use", href: "/#what-we-do"},
      {label: "Shared methods", description: "Decisions and methods made reusable", href: "/#what-we-do"},
      {label: "Technology research", description: "Technical possibilities under study", href: "/#what-we-do"},
      {label: "Public interest", description: "Research connected to shared needs", href: "/#what-we-do"},
      {label: "Research notes", description: "Context preserved alongside findings", href: "/#what-we-do"},
      {label: "Emerging technology", description: "New capabilities assessed with purpose", href: "/#what-we-do"},
    ],
  },
  {
    title: "Foundations",
    items: [
      {label: "Digital foundations", description: "Durable systems and documentation", href: "/#technology"},
      {label: "Open foundations", description: "Technology designed for extension", href: "/#technology"},
      {label: "Research outputs", description: "Knowledge connected to implementation", href: "/#technology"},
      {label: "Shared technology", description: "Foundations others can build upon", href: "/#technology"},
      {label: "Documentation", description: "Context preserved with the work", href: "/#technology"},
    ],
  },
  {
    title: "Deployment",
    items: [
      {label: "Deployment pathways", description: "Clear routes from research into use", href: "/#where-we-help"},
      {label: "Technology decisions", description: "Context for adoption and implementation", href: "/#where-we-help"},
      {label: "Connected work", description: "Continuity across teams and systems", href: "/#where-we-help"},
      {label: "Practical deployment", description: "Work prepared for real environments", href: "/#where-we-help"},
      {label: "Operational continuity", description: "Technology designed to remain useful", href: "/#where-we-help"},
      {label: "Deployment readiness", description: "Foundations prepared before release", href: "/#where-we-help"},
      {label: "Knowledge continuity", description: "Context retained beyond delivery", href: "/#where-we-help"},
    ],
  },
  {
    title: "Technology",
    items: [
      {label: "Open source work", description: "Software for inspection and reuse", href: "/#technology"},
      {label: "Technology outputs", description: "Practical results from our research", href: "/#technology"},
      {label: "Responsible technology", description: "Useful systems built with context", href: "/#technology"},
      {label: "Useful technology", description: "Technical work grounded in purpose", href: "/#technology"},
      {label: "Digital systems", description: "Foundations for long-term work", href: "/#technology"},
    ],
  },
  {
    title: "Looking ahead",
    items: [
      {label: "What we are exploring", description: "Questions and possibilities under study", href: "/#looking-ahead"},
      {label: "Future programmes", description: "Long-term work moving toward use", href: "/#looking-ahead"},
      {label: "Partnerships", description: "Shared pathways for future deployment", href: "/#looking-ahead"},
      {label: "What we are developing", description: "Technology advancing through practice", href: "/#looking-ahead"},
      {label: "What we will deploy", description: "Work being prepared for wider use", href: "/#looking-ahead"},
      {label: "Long-term programmes", description: "Work designed to evolve over time", href: "/#looking-ahead"},
      {label: "Open collaboration", description: "Future work strengthened by participation", href: "/#looking-ahead"},
    ],
  },
];

const navItems = [
  {
    label: "About",
    columnIndexes: [0, 5],
    panelWidthClass: "max-w-[700px]",
    gridClass: "sm:grid-cols-2",
    cta: {label: "About Opendex", href: "/#about"},
    footerLinks: [
      {label: "Our practice", href: "/#about"},
      {label: "Corporate direction", href: "/#about"},
      {label: "Looking ahead", href: "/#looking-ahead"},
    ],
  },
  {
    label: "What we do",
    columnIndexes: [1, 2, 4],
    panelWidthClass: "max-w-[1000px]",
    gridClass: "sm:grid-cols-2 xl:grid-cols-3",
    cta: {label: "Explore our work", href: "/#what-we-do"},
    footerLinks: [
      {label: "Applied research", href: "/#what-we-do"},
      {label: "Open foundations", href: "/#technology"},
      {label: "Technology outputs", href: "/#technology"},
    ],
  },
  {
    label: "Where we help",
    columnIndexes: [3],
    panelWidthClass: "max-w-[460px]",
    gridClass: "grid-cols-1",
    cta: {label: "See where we help", href: "/#where-we-help"},
    footerLinks: [
      {label: "Technology decisions", href: "/#where-we-help"},
      {label: "Deployment readiness", href: "/#where-we-help"},
    ],
  },
  {
    label: "Technology",
    columnIndexes: [2, 4],
    panelWidthClass: "max-w-[700px]",
    gridClass: "sm:grid-cols-2",
    cta: {label: "Explore technology", href: "/#technology"},
    footerLinks: [
      {label: "Digital foundations", href: "/#technology"},
      {label: "Open source work", href: "/#technology"},
      {label: "Documentation", href: "/#technology"},
    ],
  },
  {
    label: "Future",
    columnIndexes: [5],
    panelWidthClass: "max-w-[460px]",
    gridClass: "grid-cols-1",
    cta: {label: "See what comes next", href: "/#looking-ahead"},
    footerLinks: [
      {label: "Future programmes", href: "/#looking-ahead"},
      {label: "Open collaboration", href: "/#looking-ahead"},
    ],
  },
];

const languageItems = [
  {label: "English", href: "/en"},
  {label: "Español", href: "/es"},
];

export function Header() {
  return (
    <header className="sticky left-0 right-0 top-0 z-50 border-t-2 border-[#0d5f91] bg-[#111111] text-white">
      <div className="opendex-announcement h-[33px]">
        <div className="relative z-10 mx-auto flex h-full max-w-[1054px] items-center justify-between text-[12px] font-semibold text-white">
          <div className="flex min-w-0 items-center gap-7">
            <span className="truncate">Open technology, applied research and digital foundations.</span>
            <Link
              href="/#what-we-do"
              className="group/announcement-link inline-flex shrink-0 items-center gap-1.5 border-b border-white/45 pb-px text-white transition-colors duration-200 hover:border-[#84c3ff] hover:text-[#b9dcff] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#84c3ff]"
            >
              <span>Learn more</span>
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-200 group-hover/announcement-link:translate-x-0.5" />
            </Link>
          </div>

          <div className="ml-8 flex shrink-0 items-center gap-7">
            <Link href="/#technology" className="transition-colors hover:text-white/75">
              Our work
            </Link>
            <div className="group relative">
              <button
                type="button"
                aria-haspopup="menu"
                className="inline-flex items-center gap-2 transition-colors hover:text-white/75 focus-visible:outline-none"
              >
                <Globe2 className="h-4 w-4" />
                English
                <ChevronDown className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" />
              </button>

              <div
                role="menu"
                className="invisible absolute right-0 top-full z-50 mt-3 w-44 translate-y-1 rounded-[4px] border border-white/10 bg-[#101010] p-1 opacity-0 shadow-2xl shadow-black/30 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100"
              >
                {languageItems.map((language) => (
                  <Link
                    key={language.href}
                    href={language.href}
                    role="menuitem"
                    className="flex h-8 items-center rounded-[4px] px-3 text-[12px] font-semibold text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:bg-white/10 focus-visible:text-white focus-visible:outline-none"
                  >
                    {language.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-b border-[rgba(255,255,255,0.12)] bg-[rgba(22,21,21,0.88)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_8px_24px_rgba(0,0,0,0.20)] backdrop-blur-xl backdrop-saturate-125">
        <div className="mx-auto flex h-[52px] max-w-[1054px] items-center justify-between gap-8">
          <Link href="/" className="inline-flex shrink-0 items-center gap-2" aria-label="Opendex home">
            <Image
              src="/public/assets-for-opendex/lgoo-opendex-white.svg"
              alt=""
              width={26}
              height={26}
              className="h-[26px] w-[26px]"
              priority
            />
          </Link>

          <PopoverGroup as="nav" className="flex min-w-0 flex-1 items-center justify-center gap-[29px]">
            {navItems.map((item) => (
              <Popover key={item.label} className="relative">
                <PopoverButton className="group inline-flex shrink-0 items-center gap-1 text-[13px] font-semibold text-white transition-colors hover:text-white/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-4 focus-visible:ring-offset-[#161515]">
                  {item.label}
                  <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-data-[open]:rotate-180" />
                </PopoverButton>

                <PopoverPanel
                  transition
                  onPointerMove={updateGlassHighlight}
                  className={`group/glass fixed left-1/2 top-[96px] z-50 flex h-[655px] max-h-[calc(100vh-104px)] w-[calc(100vw-52px)] ${item.panelWidthClass} -translate-x-1/2 flex-col overflow-hidden rounded-[24px] border border-[rgba(255,255,255,0.24)] bg-[rgba(27,26,25,0.78)] shadow-[0_28px_80px_rgba(0,0,0,0.48),inset_0_1px_0_rgba(255,255,255,0.28),inset_1px_0_0_rgba(255,255,255,0.08),inset_-1px_0_0_rgba(255,255,255,0.08),inset_0_-1px_0_rgba(255,255,255,0.06)] backdrop-blur-[28px] backdrop-saturate-[1.35] backdrop-contrast-125 transition duration-150 ease-out data-[closed]:translate-y-1 data-[closed]:opacity-0 focus:outline-none [--glass-x:50%] [--glass-y:0px] [font-family:var(--font-ft-kunst)]`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-0 rounded-[inherit] opacity-45 mix-blend-screen transition-opacity duration-300 group-hover/glass:opacity-100"
                    style={{
                      background:
                        "radial-gradient(360px circle at var(--glass-x) var(--glass-y), rgba(255,255,255,0.30), rgba(130,190,255,0.10) 28%, transparent 68%)",
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-px z-0 rounded-[23px]"
                    style={{
                      boxShadow:
                        "inset 0 1px 0 rgba(255,255,255,0.32), inset 0 -1px 0 rgba(255,255,255,0.08), inset 1px 0 0 rgba(255,255,255,0.10), inset -1px 0 0 rgba(255,255,255,0.10)",
                    }}
                  />

                  <div className={`relative z-10 m-2 grid min-h-0 flex-1 overflow-hidden rounded-[16px] border border-[rgba(255,255,255,0.14)] bg-[rgba(22,21,21,0.84)] shadow-[inset_0_1px_0_rgba(255,255,255,0.10),inset_0_-1px_0_rgba(0,0,0,0.25)] ${item.gridClass}`}>
                    {megaMenuColumns.filter((_, columnIndex) => item.columnIndexes.includes(columnIndex)).map((column) => (
                      <section key={column.title} className="border-b border-[rgba(255,255,255,0.08)] px-6 pb-6 pt-[14px] sm:border-r xl:border-b-0 last:border-r-0">
                        <div className="text-[14px] font-normal leading-[18px] text-[#9a9390]">{column.title}</div>
                        <div className="mt-[20px] space-y-6">
                          {column.items.slice(0, 5).map((entry) => (
                            <CloseButton
                              key={entry.label}
                              as="a"
                              href={entry.href}
                              className="group/link block rounded-[3px] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-white/70"
                            >
                              <span className="block text-[14px] font-medium leading-[18px] text-[#f0e3de] transition-colors duration-150 group-hover/link:text-white">
                                {entry.label}
                              </span>
                              <span className="mt-[3px] block max-w-[180px] text-[14px] font-normal leading-[18px] text-[#9a9390] transition-colors duration-150 group-hover/link:text-[#b8b0ac]">
                                {entry.description}
                              </span>
                            </CloseButton>
                          ))}
                        </div>
                      </section>
                    ))}
                  </div>

                  <div className="relative z-10 mx-5 mb-2 flex min-h-8 shrink-0 flex-col gap-2 text-[14px] leading-[18px] sm:flex-row sm:items-center sm:justify-between">
                    <CloseButton
                      as="a"
                      href={item.cta.href}
                      className="inline-flex items-center font-medium text-[#f6821f] transition-colors hover:text-[#ff9b52] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#f6821f]"
                    >
                      {item.cta.label} <span aria-hidden="true" className="ml-1.5">→</span>
                    </CloseButton>
                    <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-[#9a9390]">
                      {item.footerLinks.map((link) => (
                        <CloseButton
                          key={link.label}
                          as="a"
                          href={link.href}
                          className="transition-colors hover:text-[#f0e3de] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-white/70"
                        >
                          {link.label}
                        </CloseButton>
                      ))}
                    </div>
                  </div>
                </PopoverPanel>
              </Popover>
            ))}
          </PopoverGroup>

          <div className="flex shrink-0 items-center gap-3">
            <Link
              href="/#about"
              className="button-orb-fill inline-flex h-8 items-center rounded-[4px] border border-white/60 px-5 text-[13px] font-semibold text-white transition-colors duration-300 hover:text-[#111111] focus-visible:text-[#111111]"
            >
              About Opendex
            </Link>
            <Link
              href="/#technology"
              className="button-orb-fill inline-flex h-8 items-center rounded-[4px] bg-white px-5 text-[13px] font-semibold text-[#111111] shadow-[inset_0_-10px_20px_rgba(0,0,0,0.08)] transition-colors duration-300 hover:text-white focus-visible:text-white [--button-orb-fill:#111111]"
            >
              Explore our work
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
