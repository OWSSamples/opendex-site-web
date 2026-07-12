import Image from "@/components/compat/AppImage";
import Link from "@/components/compat/AppLink";
import {ArrowRight, ArrowUpRight} from "lucide-react";

const primaryButtonClass =
  "inline-flex h-11 items-center gap-2 rounded-[4px] bg-[#001391] px-5 text-[13px] font-semibold text-white transition-colors hover:bg-[#1326aa] active:translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001391]";

const outlineButtonClass =
  "inline-flex h-11 items-center gap-2 rounded-[4px] border border-[#001391]/35 px-5 text-[13px] font-semibold text-[#001391] transition-colors hover:border-[#001391] hover:bg-[#001391]/[0.05] active:translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001391]";

const practices = [
  {
    title: "Research with purpose",
    text: "We study emerging technology through the real conditions in which people, organisations and communities work.",
    href: "#where-we-help",
  },
  {
    title: "Build useful foundations",
    text: "We turn promising ideas into open products, practical tools and digital systems that can be understood and extended.",
    href: "#technology",
  },
  {
    title: "Share what holds up",
    text: "We document methods, decisions and technology so useful work can travel further than a single project.",
    href: "#looking-ahead",
  },
];

const challenges = [
  {
    title: "Make decisions clearer",
    text: "Technology moves quickly. We help teams understand what is worth adopting, adapting or leaving behind.",
  },
  {
    title: "Keep good work moving",
    text: "Research and software create more value when their reasoning, methods and limits remain visible.",
  },
  {
    title: "Prepare for real use",
    text: "A prototype is only the beginning. Useful technology needs continuity, care and a path into practice.",
  },
];

const outputs = [
  {title: "Open source work", text: "Software designed for inspection, reuse and improvement."},
  {title: "Applied research", text: "Technical knowledge connected to real conditions."},
  {title: "Digital foundations", text: "Systems and documentation prepared for durable use."},
  {title: "Methods and documentation", text: "The context that lets useful work travel further."},
];

const horizon = [
  {title: "Explore", text: "Questions, public needs and technical possibilities worth testing carefully."},
  {title: "Develop", text: "Products, systems and shared knowledge made stronger through practical use."},
  {title: "Deploy", text: "Technology prepared for the places and partnerships where it can matter."},
];

export default function HomePage() {
  return (
    <main className="bg-[#f5f7f8] text-[#34405f] [font-family:var(--font-ft-kunst)]">
      <section id="about" className="border-b border-[#d9e0e5] px-6 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:px-10 lg:pb-24 lg:pt-20">
        <div className="mx-auto grid max-w-[1320px] items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="max-w-[600px]">
            <div className="mb-6 text-[13px] font-semibold text-[#001391]">Opendex / Corporate home</div>
            <h1 className="max-w-[590px] text-[46px] font-medium leading-[1.02] text-[#070e46] sm:text-[62px] lg:text-[72px]">
              Useful technology, made to last.
            </h1>
            <p className="mt-6 max-w-[520px] text-[17px] leading-8 text-[#536078]">
              Opendex connects research, technical craft and open collaboration to create work people can understand, reuse and deploy.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#what-we-do" className={primaryButtonClass}>
                Explore our work <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link href="#technology" className={outlineButtonClass}>
                See technology
              </Link>
            </div>
          </div>

          <figure className="relative aspect-[16/11] overflow-hidden rounded-[10px] bg-[#dfe6eb]">
            <Image
              src="/public/assets-for-opendex/identity-workspace-collaboration.webp"
              alt="Opendex team working together in a technical review session"
              fill
              priority
              className="object-cover object-center"
            />
            <figcaption className="absolute bottom-4 left-4 right-4 flex items-center justify-between border border-white/30 bg-[#07111b]/75 px-4 py-3 text-[11px] text-white backdrop-blur-sm">
              <span>Research / Practice / Direction</span>
              <span className="text-[#b9d8f7]">Open by design</span>
            </figcaption>
          </figure>
        </div>

        <nav aria-label="Home sections" className="mx-auto mt-16 grid max-w-[1320px] border-y border-[#d9e0e5] sm:grid-cols-4">
          {[
            ["What we do", "#what-we-do"],
            ["Where we help", "#where-we-help"],
            ["Technology", "#technology"],
            ["Looking ahead", "#looking-ahead"],
          ].map(([label, href], index) => (
            <Link key={label} href={href} className={`group flex items-center justify-between px-4 py-4 text-[13px] font-medium text-[#34405f] transition-colors hover:text-[#001391] ${index > 0 ? "border-t border-[#d9e0e5] sm:border-l sm:border-t-0" : ""}`}>
              {label}
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-[#001391] opacity-40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
            </Link>
          ))}
        </nav>
      </section>

      <section id="what-we-do" className="border-b border-[#d9e0e5] bg-white px-6 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-[1320px]">
          <div className="max-w-[760px]">
            <h2 className="text-[36px] font-medium leading-[1.08] text-[#070e46] sm:text-[52px]">From a difficult question to something useful.</h2>
            <p className="mt-5 max-w-[640px] text-[16px] leading-7 text-[#536078]">
              We keep the research, system and deployment decisions visible so the work can be understood by more than its original team.
            </p>
          </div>

          <div className="mt-14 grid border-t border-[#cfd8df] lg:grid-cols-[0.72fr_1.28fr]">
            <div className="border-b border-[#cfd8df] py-9 pr-8 lg:border-b-0 lg:border-r lg:py-11 lg:pr-12">
              <div className="max-w-[320px] text-[26px] leading-[1.18] text-[#070e46]">A disciplined way to make technology clearer, more durable and more useful.</div>
            </div>
            <div className="lg:pl-12">
              {practices.map((practice) => (
                <article key={practice.title} className="grid gap-4 border-b border-[#d9e0e5] py-7 last:border-b-0 sm:grid-cols-[190px_1fr] sm:gap-8 lg:py-9">
                  <h3 className="text-[18px] font-medium leading-6 text-[#070e46]">{practice.title}</h3>
                  <div>
                    <p className="max-w-[500px] text-[15px] leading-6 text-[#536078]">{practice.text}</p>
                    <Link href={practice.href} className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-medium text-[#001391] transition-transform hover:translate-x-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001391]">
                      Read the practice <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-16 border-y border-[#cfd8df] sm:grid sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Research", "Questions grounded in real conditions."],
              ["Foundations", "Systems made clear and reusable."],
              ["Deployment", "Technology prepared for practical use."],
            ].map(([title, text], index) => (
              <div key={title} className={`min-h-[132px] px-5 py-6 ${index > 0 ? "border-t border-[#d9e0e5] sm:border-l sm:border-t-0" : ""}`}>
                <div className="text-[16px] font-medium text-[#070e46]">{title}</div>
                <div className="mt-3 max-w-[230px] text-[14px] leading-6 text-[#536078]">{text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="where-we-help" className="border-b border-[#cbd6e0] bg-[#e9f1f8] px-6 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-[1320px]">
          <div className="max-w-[720px]">
            <h2 className="text-[36px] font-medium leading-[1.08] text-[#070e46] sm:text-[52px]">Better systems begin with better context.</h2>
          </div>

          <div className="mt-14 grid border-t border-[#c0cfdb] md:grid-cols-3">
            {challenges.map((challenge, index) => (
              <article key={challenge.title} className={`px-5 py-8 lg:px-8 lg:py-10 ${index > 0 ? "border-t border-[#c0cfdb] md:border-l md:border-t-0" : ""}`}>
                <div className="mb-8 h-px w-10 bg-[#001391]" />
                <h3 className="text-[25px] font-medium leading-7 text-[#070e46]">{challenge.title}</h3>
                <p className="mt-4 max-w-[300px] text-[15px] leading-6 text-[#536078]">{challenge.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[#d9e0e5] bg-white px-6 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto grid max-w-[1320px] items-center gap-12 lg:grid-cols-[0.94fr_1.06fr] lg:gap-16">
          <figure className="relative aspect-[16/10] overflow-hidden rounded-[10px] bg-[#dfe6eb]">
            <Image
              src="/public/assets-for-opendex/identity-workspace-collaboration.webp"
              alt="Opendex team working together in a technical review session"
              fill
              className="object-cover object-center"
            />
          </figure>
          <div>
            <h2 className="max-w-[620px] text-[36px] font-medium leading-[1.08] text-[#070e46] sm:text-[52px]">The work is designed to be examined.</h2>
            <p className="mt-5 max-w-[540px] text-[16px] leading-7 text-[#536078]">
              Open decisions, practical documentation and clear system boundaries make it easier for other people to understand what was built and why.
            </p>
            <Link href="#what-we-do" className="mt-7 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#001391] transition-transform hover:translate-x-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001391]">
              Understand the practice <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section id="technology" className="border-b border-[#d9e0e5] bg-[#f5f7f8] px-6 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-[1320px]">
          <div className="grid items-start gap-12 lg:grid-cols-[1.06fr_0.94fr] lg:gap-16">
            <figure className="relative aspect-[16/10] overflow-hidden rounded-[10px] bg-[#dfe6eb]">
              <Image
                src="/public/assets-for-opendex/identity-architecture-review.webp"
                alt="Hands reviewing a technical system diagram beside a laptop"
                fill
                className="object-cover object-center"
              />
            </figure>
            <div className="lg:pt-6">
              <h2 className="max-w-[560px] text-[36px] font-medium leading-[1.08] text-[#070e46] sm:text-[52px]">Work made to remain useful beyond a single moment.</h2>
              <p className="mt-5 max-w-[520px] text-[16px] leading-7 text-[#536078]">
                We produce practical technology and the knowledge needed to understand where it fits, how it works and how it can keep improving.
              </p>
              <div className="mt-9 border-t border-[#cfd8df]">
                {outputs.map((output) => (
                  <div key={output.title} className="grid gap-2 border-b border-[#d9e0e5] py-5 sm:grid-cols-[190px_1fr] sm:gap-8">
                    <div className="text-[15px] font-medium text-[#070e46]">{output.title}</div>
                    <div className="text-[14px] leading-6 text-[#536078]">{output.text}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="looking-ahead" className="border-b border-[#132d46] bg-[#07111b] px-6 py-20 text-white sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-[1320px]">
          <div className="max-w-[760px]">
            <h2 className="text-[36px] font-medium leading-[1.08] sm:text-[52px]">A growing body of technology, prepared for deployment.</h2>
            <p className="mt-5 max-w-[630px] text-[16px] leading-7 text-white/70">
              Opendex is building toward future programmes, products and partnerships that can bring useful technology into wider use.
            </p>
          </div>

          <div className="mt-14 grid border-t border-white/20 md:grid-cols-3">
            {horizon.map((item, index) => (
              <article key={item.title} className={`px-5 py-8 lg:px-8 lg:py-10 ${index > 0 ? "border-t border-white/20 md:border-l md:border-t-0" : ""}`}>
                <div className="mb-8 h-px w-10 bg-[#78b8f6]" />
                <h3 className="text-[27px] font-medium leading-7">{item.title}</h3>
                <p className="mt-4 max-w-[300px] text-[15px] leading-6 text-white/70">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#78b8f6] px-6 py-16 text-[#07111b] sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto grid max-w-[1320px] items-center gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <h2 className="max-w-[720px] text-[36px] font-medium leading-[1.04] sm:text-[52px]">Build work that lasts beyond the prototype.</h2>
            <p className="mt-4 max-w-[580px] text-[15px] leading-6 text-[#1a4c75]">Follow the work, the thinking and the technology Opendex is shaping over time.</p>
          </div>
          <Link href="#about" className="inline-flex h-11 items-center gap-2 rounded-[4px] bg-[#07111b] px-5 text-[13px] font-semibold text-white transition-transform hover:-translate-y-px hover:bg-[#152635] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#07111b]">
            Return to Opendex <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
