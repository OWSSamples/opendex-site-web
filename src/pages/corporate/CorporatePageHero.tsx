import {ArrowLeft, ArrowUpRight} from "lucide-react";
import Image from "@/components/compat/AppImage";
import Link from "@/components/compat/AppLink";
import {opendexAssets} from "@/lib/opendex-assets";
import {Reveal} from "@/pages/home/HomeMotion";
import type {CorporatePage} from "./corporate-page.types";

type CorporatePageHeroProps = {
  page: CorporatePage;
};

const visualAssets = {
  workspace: {
    src: opendexAssets.workspaceCollaboration,
    alt: "Opendex workspace collaboration",
  },
  architecture: {
    src: opendexAssets.architectureReview,
    alt: "Opendex identity architecture review",
  },
} as const;

export function CorporatePageHero({page}: CorporatePageHeroProps) {
  const visual = visualAssets[page.visual];

  return (
    <section className="border-b border-[#dfe4e8] bg-[#fbfcfc]">
      <div className="mx-auto max-w-[1320px] px-6 pb-20 pt-10 sm:px-8 sm:pb-28 sm:pt-14 lg:px-10 lg:pb-36 lg:pt-16">
        <Reveal>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[12px] font-medium uppercase tracking-normal text-[#65717a]"
          >
            <Link
              href="/"
              className="transition-colors hover:text-[#001391] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001391]"
            >
              Opendex
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href={page.sectionHref}
              className="transition-colors hover:text-[#001391] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001391]"
            >
              {page.section}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#9a9390]">{page.label}</span>
          </nav>
        </Reveal>

        <div className="mt-14 grid items-end gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(420px,0.75fr)] lg:gap-24">
          <Reveal>
            <p className="text-[13px] font-semibold uppercase tracking-normal text-[#001391]">
              {page.section}
            </p>
            <h1 className="mt-5 max-w-[760px] text-[44px] font-normal leading-[0.98] tracking-normal text-[#07113f] sm:text-[58px] lg:text-[76px]">
              {page.title}
            </h1>
            <p className="mt-8 max-w-[650px] text-[20px] leading-[1.45] text-[#45515c] sm:text-[23px]">
              {page.summary}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 text-[14px] font-medium">
              <Link
                href={page.sectionHref}
                className="group inline-flex items-center gap-2 text-[#001391] transition-colors hover:text-[#264ee8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001391]"
              >
                <ArrowLeft
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
                />
                Back to {page.section.toLowerCase()}
              </Link>
              <Link
                href="/developers"
                className="group inline-flex items-center gap-2 text-[#65717a] transition-colors hover:text-[#001391] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001391]"
              >
                See our technical work
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <figure className="relative overflow-hidden rounded-[4px] border border-[#cfd8de] bg-[#e5ebee] shadow-[0_22px_60px_rgba(6,18,61,0.12)]">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,19,145,0.11),transparent_45%,rgba(255,255,255,0.22))]"
              />
              <Image
                src={visual.src}
                alt={visual.alt}
                width={900}
                height={620}
                className="relative aspect-[1.25] w-full object-cover"
              />
              <figcaption className="relative border-t border-[#cfd8de] bg-[#f7f9f9] px-5 py-4 text-[13px] leading-[18px] text-[#65717a]">
                {page.visualCaption}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
