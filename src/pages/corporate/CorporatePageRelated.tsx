import {ArrowRight, ArrowUpRight} from "lucide-react";
import Link from "@/components/compat/AppLink";
import {Reveal} from "@/pages/home/HomeMotion";
import type {CorporatePage} from "./corporate-page.types";

type CorporatePageRelatedProps = {
  page: CorporatePage;
};

export function CorporatePageRelated({page}: CorporatePageRelatedProps) {
  return (
    <section className="border-y border-[#dfe4e8] bg-[#eef3f4]">
      <div className="mx-auto max-w-[1320px] px-6 py-16 sm:px-8 sm:py-20 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-normal text-[#001391]">
                Continue exploring
              </p>
              <h2 className="mt-4 text-[32px] font-normal leading-[1.08] tracking-normal text-[#07113f]">
                Related work from Opendex.
              </h2>
            </div>
            <Link
              href="/"
              className="group inline-flex shrink-0 items-center gap-2 text-[14px] font-medium text-[#001391] transition-colors hover:text-[#264ee8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001391]"
            >
              Return to the home page
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid border-l border-t border-[#cbd5db] sm:grid-cols-3">
          {page.related.map((related, index) => (
            <Reveal key={related.href} delay={index * 0.06}>
              <Link
                href={related.href}
                className="group flex min-h-[132px] flex-col justify-between border-b border-r border-[#cbd5db] bg-[#f5f8f8] p-5 transition-colors duration-200 hover:bg-white focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#001391] sm:p-6"
              >
                <span className="max-w-[220px] text-[18px] leading-[1.2] text-[#07113f]">
                  {related.label}
                </span>
                <span className="inline-flex items-center gap-2 text-[13px] font-medium text-[#65717a] transition-colors group-hover:text-[#001391]">
                  Read page
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
