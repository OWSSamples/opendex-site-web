import Image from "@/components/compat/AppImage";
import Link from "@/components/compat/AppLink";
import {opendexAssets} from "@/lib/opendex-assets";

const primarySections = [
  {
    title: "Getting started",
    links: [
      {label: "About Opendex", href: "/#about"},
      {label: "What we do", href: "/#what-we-do"},
      {label: "Where we help", href: "/#where-we-help"},
      {label: "Technology", href: "/#technology"},
      {label: "Looking ahead", href: "/#looking-ahead"},
      {label: "Opendex and OWS", href: "/#about"},
      {label: "Corporate direction", href: "/#about"},
    ],
  },
  {
    title: "Research",
    links: [
      {label: "Applied research", href: "/#what-we-do"},
      {label: "Open knowledge", href: "/#what-we-do"},
      {label: "Shared methods", href: "/#what-we-do"},
      {label: "Technology outputs", href: "/#technology"},
      {label: "Public interest", href: "/#where-we-help"},
    ],
  },
  {
    title: "Resources",
    links: [
      {label: "Digital foundations", href: "/#technology"},
      {label: "Deployment pathways", href: "/#where-we-help"},
      {label: "Future programmes", href: "/#looking-ahead"},
      {label: "Corporate direction", href: "/#about"},
      {label: "Research notes", href: "/#what-we-do"},
      {label: "Open products", href: "/#technology"},
    ],
  },
  {
    title: "Focus",
    links: [
      {label: "Useful technology", href: "/#about"},
      {label: "Long-term digital work", href: "/#what-we-do"},
      {label: "Practical deployment", href: "/#where-we-help"},
      {label: "Open foundations", href: "/#technology"},
      {label: "Shared technology", href: "/#technology"},
      {label: "Long-term programmes", href: "/#looking-ahead"},
    ],
  },
];

const secondarySections = [
  {
    title: "Company",
    links: [
      {label: "Corporate home", href: "/#about"},
      {label: "Our practice", href: "/#what-we-do"},
      {label: "Technology direction", href: "/#technology"},
      {label: "Future", href: "/#looking-ahead"},
      {label: "Partnerships", href: "/#where-we-help"},
      {label: "Newsroom", href: "/#looking-ahead"},
    ],
  },
  {
    title: "Governance",
    links: [
      {label: "Privacy and data policy"},
      {label: "Terms of use"},
      {label: "Accessibility"},
      {label: "Security reporting"},
      {label: "Responsible technology"},
      {label: "Transparency"},
    ],
  },
  {
    title: "OWS",
    links: [
      {label: "Corporate identity", href: "/#about"},
      {label: "Research and technology", href: "/#technology"},
      {label: "Service and product offering"},
      {label: "Operational work"},
      {label: "Product delivery"},
    ],
  },
];

const legalLinks = ["Privacy policy", "Report issues", "Terms of use", "Trademark", "Accessibility", "Privacy choices"];

function FooterLinks({links}: {links: Array<{label: string; href?: string}>}) {
  return (
    <ul className="mt-[18px] space-y-[10px]">
      {links.map((link) => (
        <li key={link.label}>
          {link.href ? (
            <Link
              href={link.href}
              className="text-[14px] leading-[18px] text-[#e8e1df] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {link.label}
            </Link>
          ) : (
            <span className="text-[14px] leading-[18px] text-[#9a9390]">{link.label}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  return (
    <footer className="overflow-hidden bg-[#141313] text-white [font-family:var(--font-ft-kunst)]">
      <div className="mx-auto grid w-full max-w-[1290px] gap-12 px-6 pb-[34px] pt-7 sm:px-8 lg:min-h-[592px] lg:grid-cols-[242px_1fr] lg:gap-[68px] lg:px-0">
        <div>
          <Link href="/#about" className="inline-flex focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
            <Image
              src={opendexAssets.logoBlue}
              alt="Opendex"
              width={128}
              height={32}
              className="h-8 w-8"
            />
          </Link>
        </div>

        <div className="pt-[58px] lg:pt-[60px]">
          <div className="grid gap-x-12 gap-y-11 sm:grid-cols-2 lg:grid-cols-4">
            {primarySections.map((section) => (
              <nav key={section.title} aria-label={section.title} className="min-w-0">
                <div className="text-[12px] font-semibold leading-4 text-[#f0e3deb3]">{section.title}</div>
                <FooterLinks links={section.links} />
              </nav>
            ))}
          </div>

          <div className="mt-[34px] grid gap-x-12 gap-y-11 border-t border-[#3a3634] pt-[34px] sm:grid-cols-2 lg:grid-cols-3">
            {secondarySections.map((section) => (
              <nav key={section.title} aria-label={section.title} className="min-w-0">
                <div className="text-[12px] font-semibold leading-4 text-[#f0e3deb3]">{section.title}</div>
                <FooterLinks links={section.links} />
              </nav>
            ))}
            <div aria-hidden="true" className="hidden lg:block" />
          </div>
        </div>
      </div>

      <div className="border-t border-dashed border-[#3a3634]">
        <div className="mx-auto flex min-h-[43px] w-full max-w-[1290px] flex-col gap-2 px-6 py-[10px] text-[12px] font-normal leading-[16px] text-[#9a9390] sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-0">
          <span className="max-w-full">© 2026, Opendex o sus empresas afiliadas. Todos los derechos reservados.</span>
          <div className="flex flex-wrap items-center gap-y-1 sm:justify-end">
            {legalLinks.map((item, index) => (
              <span key={item} className={`${index === 0 ? "font-medium text-[#f0e3deb3]" : "text-[#9a9390]"} inline-flex items-center whitespace-nowrap`}>
                {index > 0 ? <span aria-hidden="true" className="mx-[8px] text-[#625c59]">|</span> : null}
                {item === "Privacy choices" ? (
                  <svg className="mr-[5px] shrink-0" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 14" xmlSpace="preserve" height="14" width="30">
                    <title>Your Privacy Choices Opt-Out Icon</title>
                    <path d="M7.4 12.8h6.8l3.1-11.6H7.4C4.2 1.2 1.6 3.8 1.6 7s2.6 5.8 5.8 5.8z" fillRule="evenodd" clipRule="evenodd" fill="#fff" />
                    <path d="M22.6 0H7.4c-3.9 0-7 3.1-7 7s3.1 7 7 7h15.2c3.9 0 7-3.1 7-7s-3.2-7-7-7zm-21 7c0-3.2 2.6-5.8 5.8-5.8h9.9l-3.1 11.6H7.4c-3.2 0-5.8-2.6-5.8-5.8z" fillRule="evenodd" clipRule="evenodd" fill="#06f" />
                    <path d="M24.6 4c.2.2.2.6 0 .8L22.5 7l2.2 2.2c.2.2.2.6 0 .8-.2.2-.6.2-.8 0l-2.2-2.2-2.2 2.2c-.2.2-.6.2-.8 0-.2-.2-.2-.6 0-.8L20.8 7l-2.2-2.2c-.2-.2-.2-.6 0-.8.2-.2.6-.2.8 0l2.2 2.2L23.8 4c.2-.2.6-.2.8 0z" fill="#fff" />
                    <path d="M12.7 4.1c.2.2.3.6.1.8L8.6 9.8c-.1.1-.2.2-.3.2-.2.1-.5.1-.7-.1L5.4 7.7c-.2-.2-.2-.6 0-.8.2-.2.6-.2.8 0L8 8.6l3.8-4.5c.2-.2.6-.2.9 0z" fill="#06f" />
                  </svg>
                ) : null}
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
