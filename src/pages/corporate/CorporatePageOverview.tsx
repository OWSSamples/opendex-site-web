import {Reveal} from "@/pages/home/HomeMotion";
import type {CorporatePage} from "./corporate-page.types";

type CorporatePageOverviewProps = {
  page: CorporatePage;
};

export function CorporatePageOverview({page}: CorporatePageOverviewProps) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1320px] px-6 py-20 sm:px-8 sm:py-28 lg:px-10 lg:py-36">
        <div className="grid gap-14 lg:grid-cols-[0.82fr_1.18fr] lg:gap-24">
          <Reveal>
            <p className="text-[13px] font-semibold uppercase tracking-normal text-[#001391]">
              Why it matters
            </p>
            <h2 className="mt-5 max-w-[470px] text-[32px] font-normal leading-[1.04] tracking-normal text-[#07113f] sm:text-[40px] lg:text-[50px]">
              Keep the work clear enough to use, question, and continue.
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="max-w-[700px] text-[19px] leading-[1.55] text-[#45515c] sm:text-[21px]">
              {page.body}
            </p>
            <div className="mt-12 border-t border-[#d9e0e4]">
              {page.workstreams.map((workstream) => (
                <div
                  key={workstream.title}
                  className="grid gap-2 border-b border-[#d9e0e4] py-6 sm:grid-cols-[170px_1fr] sm:gap-8"
                >
                  <h3 className="text-[15px] font-semibold text-[#07113f]">{workstream.title}</h3>
                  <p className="max-w-[560px] text-[16px] leading-[1.45] text-[#65717a]">
                    {workstream.text}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
