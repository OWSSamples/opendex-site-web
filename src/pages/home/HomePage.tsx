import Image from "@/components/compat/AppImage";
import Link from "@/components/compat/AppLink";
import {Card, CardContent} from "@/components/ui/card";
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui/tabs";
import {ArrowRight, ArrowUpRight, Blocks, BookOpenText, FlaskConical, Route, ShieldCheck} from "lucide-react";
import {Reveal} from "@/pages/home/HomeMotion";

const primaryAction =
  "group inline-flex h-10 items-center gap-3 whitespace-nowrap bg-[#001391] px-5 text-[13px] font-semibold text-white transition-colors hover:bg-[#1029b8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001391]";

const lightAction =
  "group inline-flex h-10 items-center gap-3 whitespace-nowrap border border-white/60 px-5 text-[13px] font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-[#111111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

const featuredUpdates = [
  {
    label: "Corporate direction",
    title: "A clearer path from applied research to responsible deployment.",
    description: "How Opendex keeps technical reasoning connected from the first question through long-term operation.",
    href: "#what-we-do",
  },
  {
    label: "Research note",
    title: "Why operational context belongs inside the technology.",
    description: "Architecture, safeguards and ownership are stronger when they are designed as one system.",
    href: "#technology",
  },
];

const latestUpdates = [
  {label: "Applied research", title: "Assessing emerging technology against real operating conditions.", href: "#what-we-do"},
  {label: "Digital foundations", title: "Keeping architecture, software and documentation aligned.", href: "#technology"},
  {label: "Deployment", title: "Preparing ownership and continuity before systems reach wider use.", href: "#looking-ahead"},
];

const capabilities = [
  {
    icon: FlaskConical,
    title: "Applied research",
    description: "Investigate technical possibilities against real constraints before committing to implementation.",
    href: "#what-we-do",
  },
  {
    icon: Blocks,
    title: "Digital foundations",
    description: "Create durable architecture, software and documentation that can evolve together.",
    href: "#technology",
  },
  {
    icon: Route,
    title: "Deployment pathways",
    description: "Connect technical work to ownership, safeguards and practical operating conditions.",
    href: "#where-we-help",
  },
  {
    icon: BookOpenText,
    title: "Open knowledge",
    description: "Preserve methods and context so future teams can inspect, reuse and extend the work.",
    href: "#looking-ahead",
  },
];

const topics = [
  {
    value: "research",
    label: "Applied research",
    title: "Research grounded in real conditions",
    description: "We examine context, constraints and consequences before deciding what deserves to become infrastructure.",
    links: ["Technology assessment", "Research methods", "Open knowledge"],
  },
  {
    value: "foundations",
    label: "Digital foundations",
    title: "Systems designed to remain understandable",
    description: "Architecture, software and documentation progress together instead of becoming disconnected deliverables.",
    links: ["Architecture direction", "Shared foundations", "Technical documentation"],
  },
  {
    value: "software",
    label: "Open software",
    title: "Technology prepared for inspection and reuse",
    description: "Open technical work creates clearer paths for collaboration, extension and long-term maintenance.",
    links: ["Developer work", "Reusable components", "Open foundations"],
  },
  {
    value: "deployment",
    label: "Deployment",
    title: "Responsibility prepared before release",
    description: "Ownership, safeguards and operational continuity are treated as part of the technical system.",
    links: ["Deployment readiness", "Operational continuity", "Responsible release"],
  },
  {
    value: "governance",
    label: "Governance",
    title: "Technical decisions with visible accountability",
    description: "The reasoning behind a system remains available to the people responsible for its use and evolution.",
    links: ["Decision records", "Responsible technology", "Knowledge continuity"],
  },
];

export default function HomePage() {
  return (
    <main className="opx-corporate-page bg-white text-[#151515] [font-family:var(--font-ft-kunst)]">
      <section id="about" className="relative min-h-[620px] overflow-hidden bg-[#090909] text-white">
        <Image
          src="/public/assets-for-opendex/identity-workspace-collaboration.webp"
          alt="A multidisciplinary team reviewing a connected technology architecture"
          fill
          priority
          className="object-cover object-center lg:object-right"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,0.97)_0%,rgba(5,5,5,0.88)_40%,rgba(5,5,5,0.26)_76%,rgba(5,5,5,0.08)_100%)]" aria-hidden="true" />
        <div className="relative mx-auto flex min-h-[620px] max-w-[1180px] items-center px-6 py-20 sm:px-8 lg:px-10">
          <Reveal className="max-w-[590px]">
            <p className="text-[15px] font-medium text-[#9fc7ff]">Opendex</p>
            <h1 className="mt-5 text-balance text-[46px] font-medium leading-[1.02] text-white sm:text-[58px] lg:text-[64px]">
              Technology with its context intact.
            </h1>
            <p className="mt-6 max-w-[535px] text-[18px] leading-7 text-white/78">
              Applied research, digital foundations and responsible deployment developed as one continuous practice.
            </p>
            <Link href="#what-we-do" className={`${primaryAction} mt-8 bg-[#0d5bd1] hover:bg-[#2472e2]`}>
              Explore our work
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.8} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="featured-title" className="bg-[#ededed] px-6 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-[1180px]">
          <Reveal>
            <h2 id="featured-title" className="text-[18px] font-medium text-[#282828]">Featured</h2>
          </Reveal>

          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            {featuredUpdates.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <Card className="h-full rounded-[2px] border-[#c6c6c6] bg-[#f7f7f7] shadow-none transition-colors hover:border-[#8e8e8e]">
                  <CardContent className="flex h-full min-h-[230px] flex-col justify-between p-7 sm:p-8">
                    <div>
                      <p className="text-[12px] font-medium text-[#606060]">{item.label}</p>
                      <h3 className="mt-4 max-w-[470px] text-[26px] font-medium leading-[1.12] text-[#171717]">{item.title}</h3>
                      <p className="mt-4 max-w-[500px] text-[15px] leading-6 text-[#555555]">{item.description}</p>
                    </div>
                    <Link href={item.href} className="group mt-7 inline-flex w-fit items-center gap-2 text-[13px] font-semibold text-[#005eb8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#005eb8]">
                      Read the direction
                      <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.8} />
                    </Link>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {latestUpdates.map((item, index) => (
              <Reveal key={item.title} delay={0.08 + index * 0.04}>
                <Card className="h-full rounded-[2px] border-[#d1d1d1] bg-white shadow-none transition-colors hover:border-[#8e8e8e]">
                  <CardContent className="flex min-h-[190px] h-full flex-col justify-between p-6">
                    <div>
                      <p className="text-[11px] font-medium text-[#6b6b6b]">{item.label}</p>
                      <h3 className="mt-4 text-[18px] font-medium leading-[1.25] text-[#202020]">{item.title}</h3>
                    </div>
                    <Link href={item.href} aria-label={`Read ${item.title}`} className="group mt-6 inline-flex w-fit text-[#0066cc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0066cc]">
                      <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.8} />
                    </Link>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:items-center lg:gap-20">
          <Reveal>
            <h2 className="max-w-[720px] text-[36px] font-medium leading-[1.08] text-[#202020] sm:text-[44px]">
              Opendex develops research and technology for systems that need to remain useful over time.
            </h2>
            <p className="mt-6 max-w-[700px] text-[16px] leading-7 text-[#555555]">
              Our work connects evidence, architecture, software and operational knowledge so teams can move from uncertainty to responsible deployment without losing context.
            </p>
          </Reveal>
          <Reveal className="border-l-4 border-[#001391] pl-7" delay={0.06}>
            <p className="text-[15px] font-medium text-[#242424]">One body of work</p>
            <p className="mt-3 text-[15px] leading-6 text-[#5f5f5f]">
              Research informs foundations. Foundations support deployment. Deployment produces knowledge for what comes next.
            </p>
            <Link href="#where-we-help" className="group mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-[#005eb8]">
              Where we contribute
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.8} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section id="what-we-do" className="bg-[#120f20] px-6 py-20 text-white sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1180px]">
          <Reveal className="mx-auto max-w-[760px] text-center">
            <p className="text-[14px] font-medium text-[#b9b2cc]">Build on a reliable foundation</p>
            <h2 className="mt-4 text-balance text-[38px] font-medium leading-[1.06] text-white sm:text-[50px]">
              Research, technology and deployment that stay connected.
            </h2>
          </Reveal>

          <Reveal className="mt-12 border border-white/20 bg-[#17151b] p-7 sm:p-9" delay={0.05}>
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-[12px] font-medium text-white/55">Featured practice</p>
                <h3 className="mt-4 text-[30px] font-medium text-white">One continuous technical direction</h3>
                <p className="mt-4 max-w-[650px] text-[15px] leading-6 text-white/65">
                  Decisions, implementation and operational context remain connected instead of becoming separate deliverables.
                </p>
              </div>
              <Image src="/public/assets-for-opendex/lgoo-opendex-white.svg" alt="" width={78} height={78} className="h-[64px] w-[64px] opacity-90" />
            </div>
          </Reveal>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {capabilities.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={0.07 + index * 0.04}>
                  <Card className="h-full rounded-none border-white/20 bg-[#171717] text-white shadow-none transition-colors hover:border-white/45">
                    <CardContent className="flex min-h-[270px] h-full flex-col justify-between p-7 sm:p-8">
                      <div>
                        <Icon aria-hidden="true" className="h-8 w-8 text-[#8bbcff]" strokeWidth={1.5} />
                        <h3 className="mt-6 text-[24px] font-medium text-white">{item.title}</h3>
                        <p className="mt-4 max-w-[430px] text-[15px] leading-6 text-white/62">{item.description}</p>
                      </div>
                      <Link href={item.href} className={lightAction}>
                        Explore this work
                        <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.8} />
                      </Link>
                    </CardContent>
                  </Card>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mt-8 flex justify-center" delay={0.08}>
            <Link href="#technology" className="group inline-flex h-10 items-center gap-3 bg-[#0066cc] px-5 text-[13px] font-semibold text-white transition-colors hover:bg-[#1e7bd7]">
              Explore technology
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.8} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section id="where-we-help" className="px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-[1180px] items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <p className="text-[14px] font-medium text-[#001391]">Where we help</p>
            <h2 className="mt-4 text-balance text-[36px] font-medium leading-[1.08] text-[#202020] sm:text-[44px]">
              Enterprise-ready foundations for difficult technical decisions.
            </h2>
            <p className="mt-6 max-w-[520px] text-[16px] leading-7 text-[#555555]">
              Opendex contributes when teams need clearer direction, shared understanding, long-term continuity and visible responsibility.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {["Technical direction", "Shared understanding", "Operational continuity", "Responsible deployment"].map((item) => (
                <div key={item} className="flex items-center gap-3 border-t border-[#d7d7d7] py-4 text-[14px] font-medium text-[#303030]">
                  <ShieldCheck aria-hidden="true" className="h-4 w-4 shrink-0 text-[#001391]" strokeWidth={1.7} />
                  {item}
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal className="relative min-h-[430px] overflow-hidden border border-[#d0d0d0] sm:min-h-[540px]" delay={0.06}>
            <Image
              src="/public/assets-for-opendex/identity-architecture-review.webp"
              alt="A technology architecture being reviewed before implementation"
              fill
              className="object-cover object-center"
            />
          </Reveal>
        </div>
      </section>

      <section id="technology" className="border-y border-[#d8d8d8] bg-[#fafafa] px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1180px]">
          <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[14px] font-medium text-[#001391]">Technology topics</p>
              <h2 className="mt-4 text-[36px] font-medium leading-[1.08] text-[#202020] sm:text-[44px]">Explore the work by discipline.</h2>
            </div>
            <Link href="/developers" className="group inline-flex h-10 w-fit items-center gap-3 border border-[#555555] px-5 text-[13px] font-semibold text-[#202020] transition-colors hover:bg-[#202020] hover:text-white">
              See developer work
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.8} />
            </Link>
          </Reveal>

          <Reveal className="mt-10" delay={0.05}>
            <Tabs defaultValue="research" orientation="vertical" className="grid gap-8 lg:grid-cols-[240px_1fr] lg:gap-0">
              <TabsList className="flex h-auto w-full flex-col items-stretch justify-start rounded-none border-l border-[#cfcfcf] bg-transparent p-0 text-left">
                {topics.map((topic) => (
                  <TabsTrigger
                    key={topic.value}
                    value={topic.value}
                    className="min-h-11 justify-start rounded-none border-l-2 border-transparent px-5 py-3 text-left text-[13px] font-medium text-[#5f5f5f] shadow-none data-[state=active]:border-[#001391] data-[state=active]:bg-white data-[state=active]:text-[#001391] data-[state=active]:shadow-none"
                  >
                    {topic.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              <div className="min-h-[390px] border border-[#d3d3d3] bg-white p-7 sm:p-10 lg:border-l-0">
                {topics.map((topic) => (
                  <TabsContent key={topic.value} value={topic.value} className="m-0 focus-visible:ring-[#001391]">
                    <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
                      <div>
                        <p className="text-[12px] font-medium text-[#6b6b6b]">{topic.label}</p>
                        <h3 className="mt-4 max-w-[600px] text-[30px] font-medium leading-[1.12] text-[#202020] sm:text-[36px]">{topic.title}</h3>
                        <p className="mt-5 max-w-[620px] text-[15px] leading-7 text-[#555555]">{topic.description}</p>
                        <Link href="#what-we-do" className="group mt-7 inline-flex items-center gap-2 text-[13px] font-semibold text-[#005eb8]">
                          Read more
                          <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.8} />
                        </Link>
                      </div>
                      <div>
                        <p className="text-[12px] font-medium text-[#6b6b6b]">Related work</p>
                        <ul className="mt-4 border-t border-[#dedede]">
                          {topic.links.map((link) => (
                            <li key={link} className="border-b border-[#dedede]">
                              <Link href="#what-we-do" className="group flex min-h-12 items-center justify-between gap-4 text-[14px] font-medium text-[#005eb8]">
                                {link}
                                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" strokeWidth={1.8} />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </TabsContent>
                ))}
              </div>
            </Tabs>
          </Reveal>
        </div>
      </section>

      <section id="looking-ahead" className="bg-[#ededed] px-6 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1180px]">
          <Reveal className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-[14px] font-medium text-[#001391]">Looking ahead</p>
              <h2 className="mt-4 max-w-[720px] text-[36px] font-medium leading-[1.08] text-[#202020] sm:text-[44px]">
                Future programmes built on open foundations and shared technical direction.
              </h2>
              <p className="mt-5 max-w-[680px] text-[15px] leading-7 text-[#555555]">
                Opendex is preparing technology and partnerships that can carry this work into wider practical use.
              </p>
            </div>
            <Link href="/developers" className={primaryAction}>
              See what we are building
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.8} />
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
