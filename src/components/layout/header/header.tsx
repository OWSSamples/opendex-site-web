import {CloseButton, Popover, PopoverButton, PopoverGroup, PopoverPanel} from "@headlessui/react";
import Image from "@/components/compat/AppImage";
import Link from "@/components/compat/AppLink";
import {headerNavigationItems, languageItems, megaMenuColumns} from "./header-navigation";
import {opendexAssets} from "@/lib/opendex-assets";
import {ArrowRight, ChevronDown, Globe2} from "lucide-react";
import type {PointerEvent} from "react";

function updateGlassHighlight(event: PointerEvent<HTMLDivElement>) {
  const panel = event.currentTarget;
  const bounds = panel.getBoundingClientRect();

  panel.style.setProperty("--glass-x", `${event.clientX - bounds.left}px`);
  panel.style.setProperty("--glass-y", `${event.clientY - bounds.top}px`);
}

export function Header() {
  return (
    <header className="sticky left-0 right-0 top-0 z-50 border-t-2 border-[#0d5f91] bg-[#111111] text-white">
      <div className="opendex-announcement h-[33px]">
        <div className="relative z-10 mx-auto flex h-full max-w-[1054px] items-center justify-between text-[12px] font-semibold text-white">
          <div className="flex min-w-0 items-center gap-7">
            <span className="truncate">Open technology, applied research and digital foundations.</span>
            <Link
              href="/research/applied-research"
              className="group/announcement-link inline-flex shrink-0 items-center gap-1.5 border-b border-white/45 pb-px text-white transition-colors duration-200 hover:border-[#84c3ff] hover:text-[#b9dcff] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#84c3ff]"
            >
              <span>Learn more</span>
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-200 group-hover/announcement-link:translate-x-0.5" />
            </Link>
          </div>

          <div className="ml-8 flex shrink-0 items-center gap-7">
            <Link href="/technology/technology-outputs" className="transition-colors hover:text-white/75">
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
              src={opendexAssets.logoWhite}
              alt=""
              width={26}
              height={26}
              className="h-[26px] w-[26px]"
              priority
            />
          </Link>

          <PopoverGroup as="nav" className="flex min-w-0 flex-1 items-center justify-center gap-[29px]">
            {headerNavigationItems.map((item) => (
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
                    {megaMenuColumns.filter((column) => item.sectionKeys.includes(column.key)).map((column) => (
                      <section key={column.title} className="border-b border-[rgba(255,255,255,0.08)] px-6 pb-6 pt-[14px] sm:border-r xl:border-b-0 last:border-r-0">
                        <div className="text-[14px] font-normal leading-[18px] text-[#9a9390]">{column.title}</div>
                        <div className={column.items.length > 5 ? "mt-[20px] space-y-[17px]" : "mt-[20px] space-y-6"}>
                          {column.items.map((entry) => (
                            <CloseButton
                              key={entry.href}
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
              href="/about/opendex"
              className="button-orb-fill inline-flex h-8 items-center rounded-[4px] border border-white/60 px-5 text-[13px] font-semibold text-white transition-colors duration-300 hover:text-[#111111] focus-visible:text-[#111111]"
            >
              About Opendex
            </Link>
            <Link
              href="/technology/technology-outputs"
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
