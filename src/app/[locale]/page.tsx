import Image from "next/image";
import Link from "next/link";
import {Briefcase, Globe2, Users} from "lucide-react";

const primaryButtonClass =
  "button-orb-fill inline-flex h-8 items-center rounded-[4px] bg-[#001391] px-5 text-[13px] font-semibold text-white hover:text-[#001391] [--button-orb-fill:#ffffff]";

const outlineButtonClass =
  "button-orb-fill inline-flex h-8 items-center rounded-[4px] border border-[#001391] px-5 text-[13px] font-semibold text-[#001391] hover:text-white [--button-orb-fill:#001391]";

const lightOutlineButtonClass =
  "button-orb-fill inline-flex h-8 items-center rounded-[4px] border border-white px-5 text-[13px] font-semibold text-white hover:text-[#111111] [--button-orb-fill:#ffffff]";

const splitSectionClass =
  "relative isolate mx-auto grid max-w-[1100px] gap-16 overflow-hidden border border-[#dfe3e8] bg-[radial-gradient(circle_at_12%_18%,#ffffff_0%,#ffffff_18%,transparent_38%),linear-gradient(135deg,#f7f8f8_0%,#eef4fa_52%,#dce9f7_100%)] px-6 py-12 sm:px-8 lg:px-10 md:grid-cols-2 md:items-center";

const featureCards = [
  {
    title: "Opendex Connected Operations",
    text: "Integrated thinking for organizations that need clarity across movement, teams, planning and execution.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
    action: "Discover connected work",
  },
  {
    title: "AI-driven Insight Reporting",
    text: "Readable reporting frameworks designed to turn scattered information into leadership-ready understanding.",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=80",
    action: "More on insight reporting",
  },
  {
    title: "Sustainability",
    text: "Long-range thinking for smarter resource use, responsible growth and resilient organizational choices.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
    action: "Discover our commitments",
  },
];

const toolCards = [
  {
    label: "Build",
    title: "Open products with clear purpose",
    text: "Reusable foundations for teams that want tools they can inspect, adapt and keep improving.",
  },
  {
    label: "Research",
    title: "Technology signals made practical",
    text: "Structured exploration that turns emerging ideas into decisions, prototypes and useful documentation.",
  },
  {
    label: "Operate",
    title: "Systems people can understand",
    text: "Clear digital layers for coordination, knowledge flow and long-term product thinking.",
  },
];

const updates = [
  "Opendex C-level insights - Are organizations giving up on clear innovation?",
  "Study shows: teams must address knowledge gaps to cut decision drag",
];

const companyLinks = [
  {
    icon: Users,
    title: "About us",
    text: "We care about every customer and help navigate complexity with innovative mobility solutions and clear thinking.",
    action: "Explore who we are",
  },
  {
    icon: Briefcase,
    title: "Career",
    text: "Mobility is evolving and so are we. If you are curious, ambitious and ready to shape how institutions move and grow, we would like to hear from you.",
    action: "Join our team",
  },
  {
    icon: Globe2,
    title: "Our partner search",
    text: "With Opendex, we benefit from a unified international thinking approach tailored to local expectations and operational needs.",
    action: "Discover Opendex partner",
  },
];

const innovationPillars = [
  {
    title: "Open source products",
    text: "Reusable projects shaped for teams that need transparent tools, readable code and room to adapt.",
  },
  {
    title: "Applied technology research",
    text: "Focused exploration of emerging ideas before they become expensive, unclear or difficult to explain.",
  },
  {
    title: "Useful digital foundations",
    text: "Practical systems that help people coordinate work, understand signals and build better products.",
  },
];

const researchModel = [
  {
    label: "Explore",
    text: "Map real needs, weak signals and technical opportunities.",
  },
  {
    label: "Build",
    text: "Turn promising ideas into simple, testable open foundations.",
  },
  {
    label: "Share",
    text: "Document what works so people can reuse and improve it.",
  },
];

const networkPrinciples = [
  {
    title: "Open by default",
    text: "Ideas are shaped so people can inspect, learn from and improve the work.",
  },
  {
    title: "Built with context",
    text: "Research connects technology decisions with real expectations from teams and communities.",
  },
  {
    title: "Shared knowledge",
    text: "Useful findings become reusable notes, product foundations and clearer ways to build.",
  },
];

const collaborationPrinciples = [
  {
    title: "Local problems first",
    text: "We start with the real context people are working in before choosing a technical direction.",
  },
  {
    title: "Open knowledge loops",
    text: "Research, experiments and product decisions become easier to revisit, explain and improve.",
  },
  {
    title: "Portable foundations",
    text: "The goal is technology that can move across teams without becoming locked to one workflow.",
  },
];

export default function Home() {
  return (
    <div className="bg-white text-[#5f5f66]">
      <section className="relative overflow-hidden border-b border-[#dfe3e8] bg-[#f7f8f8] px-6 py-20 lg:py-24">
        <Image
          src="/public/assets-for-opendex/opendex-hero-background.svg"
          alt=""
          fill
          priority
          aria-hidden="true"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#f7f8f8] via-[#f7f8f8]/88 to-[#f7f8f8]/18" />
        <div className="relative mx-auto max-w-[1320px]">
          <div className="max-w-[780px]">
            <p className="text-[13px] font-semibold text-[#001391]">Opendex Web Services</p>
            <h1 className="mt-6 max-w-[780px] text-[#070e46]">
              Open technology for people building what comes next.
            </h1>
            <p className="mt-6 max-w-[640px] text-[17px] leading-8 text-[#34405f]">
              Opendex researches emerging ideas, creates open source foundations and turns practical technology into systems people can understand, reuse and improve.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/es" className={primaryButtonClass}>
                Get to know us
              </Link>
              <Link href="/es" className={outlineButtonClass}>
                Explore ideas
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-6 pb-20 pt-20">
        <div className="grid gap-7 md:grid-cols-3">
          {featureCards.map((card) => (
            <article key={card.title}>
              <div className="relative h-[205px] overflow-hidden rounded-md">
                <Image src={card.image} alt={card.title} fill className="object-cover" />
              </div>
              <h2 className="mt-5 font-serif text-[23px] leading-7 text-[#55555f]">{card.title}</h2>
              <p className="mt-3 text-[13px] leading-5 text-[#74747f]">{card.text}</p>
              <Link href="/es" className={`mt-4 ${outlineButtonClass}`}>
                {card.action}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-[1180px] overflow-hidden border border-[#dfe3e8] bg-white">
          <div className="grid lg:grid-cols-[0.94fr_1.06fr]">
            <div className="p-7 sm:p-10 lg:p-12">
              <p className="text-[13px] font-semibold text-[#001391]">Innovation areas</p>
              <h2 className="mt-5 max-w-[620px] text-[#070e46]">
                Research, open tools and practical systems in one operating model.
              </h2>
              <p className="mt-6 max-w-[560px] text-[16px] leading-7 text-[#34405f]">
                Opendex studies what people expect from technology, creates open source products and turns useful ideas into digital foundations that can keep improving.
              </p>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                <div className="border-l border-[#001391] pl-4">
                  <p className="text-[12px] font-semibold text-[#6d7692]">Direction</p>
                  <p className="mt-2 text-[15px] font-semibold text-[#070e46]">Ideas with clear use</p>
                </div>
                <div className="border-l border-[#001391] pl-4">
                  <p className="text-[12px] font-semibold text-[#6d7692]">Output</p>
                  <p className="mt-2 text-[15px] font-semibold text-[#070e46]">Open foundations</p>
                </div>
                <div className="border-l border-[#001391] pl-4">
                  <p className="text-[12px] font-semibold text-[#6d7692]">Standard</p>
                  <p className="mt-2 text-[15px] font-semibold text-[#070e46]">Built to evolve</p>
                </div>
              </div>
            </div>

            <div className="border-t border-[#dfe3e8] bg-[#f7f8f8] p-5 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
              <div className="h-full bg-[#070e46] p-7 text-white sm:p-9">
                <p className="text-[13px] font-semibold text-white/65">Opendex lab</p>
                <h3 className="mt-4 max-w-[420px] text-[27px] leading-[1.12] text-white">
                  From signal to usable technology.
                </h3>
                <div className="mt-8 space-y-4">
                  {researchModel.map((item) => (
                    <article key={item.label} className="border border-white/14 bg-white/[0.04] p-5">
                      <p className="text-[15px] font-semibold text-white">{item.label}</p>
                      <p className="mt-2 text-[14px] leading-6 text-white/70">{item.text}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid border-t border-[#dfe3e8] bg-[#f7f8f8] md:grid-cols-3">
            {innovationPillars.map((item) => (
              <article key={item.title} className="border-t border-[#dfe3e8] bg-white p-7 first:border-t-0 md:border-l md:border-t-0 md:first:border-l-0">
                <h3 className="text-[21px] leading-7 text-[#070e46]">{item.title}</h3>
                <p className="mt-4 text-[14px] leading-6 text-[#34405f]">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={splitSectionClass}>
        <div>
          <p className="text-[12px] text-[#9a9aa2]">Consulting Areas</p>
          <h3 className="mt-3 font-serif text-[34px] leading-[1.1] text-[#66656d]">Expert consultation for your fleet</h3>
          <p className="mt-5 text-[13px] leading-6 text-[#777782]">
            Get expert advice tailored to your fleet, business goals, and industry. We help you optimize costs, reduce emissions, and navigate complex topics like electrification and digitalization.
          </p>
          <Link href="/es" className={`mt-5 ${outlineButtonClass}`}>
            Consulting overview
          </Link>
        </div>
        <div className="relative h-[360px] overflow-hidden rounded-md">
          <Image src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80" alt="Consulting session" fill className="object-cover" />
        </div>
      </section>

      <section className={splitSectionClass}>
        <div className="relative h-[360px] overflow-hidden rounded-md">
          <Image src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=80" alt="Team reviewing operational plans" fill className="object-cover" />
        </div>
        <div>
          <p className="text-[12px] text-[#9a9aa2]">Our approach</p>
          <h3 className="mt-3 font-serif text-[34px] leading-[1.1] text-[#66656d]">Complete operational coverage</h3>
          <p className="mt-5 text-[13px] leading-6 text-[#777782]">
            To meet the management, smart tool and charging consultation needs of organizations, Opendex offers comprehensive support from strategy to execution.
          </p>
          <Link href="/es" className={`mt-5 ${outlineButtonClass}`}>
            Consulting overview
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] overflow-hidden px-6 py-20">
        <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <article className="bg-[#070e46] p-7 text-white sm:p-10 lg:min-h-[520px] lg:p-12">
            <p className="text-[13px] font-semibold text-white/60">Digital tools and open foundations</p>
            <h2 className="mt-6 max-w-[680px] text-white">
              Technology people can inspect, reuse and trust.
            </h2>
            <p className="mt-6 max-w-[620px] text-[16px] leading-7 text-white/70">
              Opendex creates practical open source products, research notes and digital systems for people who want technology to be understandable, adaptable and useful.
            </p>

            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              <div className="border border-white/15 bg-white/[0.04] p-5">
                <p className="text-[12px] font-semibold text-white/60">Focus</p>
                <p className="mt-3 text-[18px] leading-6 text-white">Open technology</p>
              </div>
              <div className="border border-white/15 bg-white/[0.04] p-5">
                <p className="text-[12px] font-semibold text-white/60">Method</p>
                <p className="mt-3 text-[18px] leading-6 text-white">Research to product</p>
              </div>
              <div className="border border-white/15 bg-white/[0.04] p-5">
                <p className="text-[12px] font-semibold text-white/60">Outcome</p>
                <p className="mt-3 text-[18px] leading-6 text-white">Reusable systems</p>
              </div>
            </div>

            <Link href="/es" className={`mt-10 ${lightOutlineButtonClass}`}>
              Explore
            </Link>
          </article>

          <div className="grid gap-5">
            {toolCards.map((card) => (
              <article key={card.title} className="border border-[#dfe3e8] bg-[#f7f8f8] p-7 transition-colors hover:border-[#001391] sm:p-8">
                <p className="text-[13px] font-semibold text-[#001391]">{card.label}</p>
                <h3 className="mt-5 max-w-[440px] text-[25px] leading-[1.12] text-[#070e46]">{card.title}</h3>
                <p className="mt-4 max-w-[470px] text-[14px] leading-6 text-[#34405f]">{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-[1180px] border-y border-[#dfe3e8] py-14">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <div>
              <p className="text-[13px] font-semibold text-[#001391]">Open network</p>
              <h2 className="mt-5 max-w-[620px] text-[#070e46]">
                Technology thinking that can travel without losing clarity.
              </h2>
            </div>
            <div className="max-w-[560px] lg:justify-self-end">
              <p className="text-[16px] leading-7 text-[#34405f]">
                Opendex connects research, open source work and product thinking so useful ideas can move from one context to another without becoming vague.
              </p>
              <Link href="/es" className={`mt-6 ${outlineButtonClass}`}>
                Discover our approach
              </Link>
            </div>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {networkPrinciples.map((item) => (
              <article key={item.title} className="border border-[#dfe3e8] bg-[#f7f8f8] p-6 transition-colors hover:border-[#001391]">
                <h3 className="text-[21px] leading-7 text-[#070e46]">{item.title}</h3>
                <p className="mt-4 text-[14px] leading-6 text-[#34405f]">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-[1320px] overflow-hidden border border-[#dfe3e8] bg-[#f7f8f8] lg:grid-cols-[1.1fr_0.9fr]">
          <div className="bg-white p-7 sm:p-10 lg:p-14">
            <p className="text-[13px] font-semibold text-[#001391]">Shared work, local context</p>
            <h2 className="mt-5 max-w-[720px] text-[#070e46]">
              Useful technology should be open enough to travel and clear enough to adapt.
            </h2>
            <p className="mt-6 max-w-[620px] text-[16px] leading-7 text-[#34405f]">
              Opendex focuses on ideas that can be documented, reused and improved by people working in different contexts. The work is not about sounding global. It is about making technology understandable wherever it is used.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="border border-[#dfe3e8] bg-[#f7f8f8] p-6">
                <p className="text-[12px] font-semibold text-[#6d7692]">Principle</p>
                <p className="mt-3 text-[20px] leading-7 text-[#070e46]">Open work needs clear language.</p>
              </div>
              <div className="border border-[#dfe3e8] bg-[#f7f8f8] p-6">
                <p className="text-[12px] font-semibold text-[#6d7692]">Standard</p>
                <p className="mt-3 text-[20px] leading-7 text-[#070e46]">Good systems survive new contexts.</p>
              </div>
            </div>

            <Link href="/es" className={`mt-8 ${outlineButtonClass}`}>
              Discover our approach
            </Link>
          </div>

          <div className="opendex-panel-gradient relative overflow-hidden border-t border-[#dfe3e8] p-5 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
            <Image
              src="/public/assets-for-opendex/opendex-context-panel-background.svg"
              alt=""
              fill
              aria-hidden="true"
              className="object-cover opacity-45 mix-blend-overlay"
            />
            <div className="absolute inset-0 bg-white/20" />
            <div className="relative grid h-full content-between gap-5">
              {collaborationPrinciples.map((item) => (
                <article key={item.title} className="border border-white/75 bg-white/88 p-6 shadow-[0_16px_44px_rgba(7,14,70,0.1)] backdrop-blur-sm transition-colors hover:border-[#001391]">
                  <h3 className="text-[22px] leading-7 text-[#070e46]">{item.title}</h3>
                  <p className="mt-4 text-[14px] leading-6 text-[#34405f]">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-24">
        <div className="mx-auto grid max-w-[1320px] gap-12 border-y border-[#dfe3e8] py-16 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#001391]">What's new</p>
            <h2 className="mt-5 max-w-[360px] text-[#070e46]">Latest thinking from Opendex.</h2>
            <p className="mt-6 max-w-[420px] text-[#34405f]">
              Notes on open innovation, technology research and practical ideas moving from exploration into real-world use.
            </p>
          </div>

          <div className="divide-y divide-[#dfe3e8]">
            {updates.map((update, index) => (
              <article key={update} className="grid gap-6 py-7 first:pt-0 last:pb-0 md:grid-cols-[72px_1fr_auto] md:items-start">
                <span className="text-[13px] font-semibold text-[#001391]">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#6d7692]">Research note</p>
                  <h3 className="mt-3 text-[#070e46]">{update}</h3>
                </div>
                <Link href="/es" className={`${outlineButtonClass} md:mt-8`}>
                  Show news
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f8f8] px-6 pb-28 pt-10">
        <div className="mx-auto grid max-w-[1320px] gap-14 border-t border-[#dfe3e8] pt-16 lg:grid-cols-[0.9fr_1.6fr]">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#001391]">Inside Opendex</p>
            <h2 className="mt-5 max-w-[420px] text-[#070e46]">Ideas, research and open technology built for real use.</h2>
            <p className="mt-6 max-w-[500px] text-[#34405f]">
              Opendex studies emerging technology, creates open source products and turns useful ideas into practical digital foundations for people, teams and communities.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {companyLinks.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="group border border-[#dfe3e8] bg-white p-6 transition-colors hover:border-[#001391]">
                  <div className="flex h-10 w-10 items-center justify-center rounded-[4px] bg-[#f0f3ff] text-[#001391]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-8 text-[#070e46]">{item.title}</h3>
                  <p className="mt-4 text-[14px] leading-6 text-[#34405f]">{item.text}</p>
                  <Link href="/es" className={`mt-7 ${outlineButtonClass}`}>
                    {item.action}
                  </Link>
                </article>
              );
            })}
          </div>
        </div>

        <div className="mx-auto mt-16 flex max-w-[1320px] flex-col gap-6 border border-[#dfe3e8] bg-white p-7 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#001391]">Start a conversation</p>
            <h2 className="mt-3 text-[#070e46]">How can we help you?</h2>
          </div>
          <Link href="/es" className={primaryButtonClass}>
            Contact us
          </Link>
        </div>
      </section>
    </div>
  );
}
