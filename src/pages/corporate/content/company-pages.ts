import type {CorporatePagePath} from "../corporate-page-manifest";
import type {CorporatePageCopy} from "../corporate-page.types";

export const companyPageContent = {
  "/about/opendex": {
    title: "A clear identity for useful technology.",
    summary: "Opendex brings together the point of view, research, and direction behind the work we put into the world.",
    body: "We are building a company around the practical value of technology. That means keeping the identity clear, the work considered, and the relationship between research and delivery visible.",
    visual: "workspace",
    visualCaption: "A connected view of the people, questions, and systems behind the work.",
    workstreams: [
      {title: "Identity", text: "A consistent point of view across our company, work, and public presence."},
      {title: "Practice", text: "A disciplined way to move from difficult questions toward useful outcomes."},
      {title: "Direction", text: "A long-term frame for choosing what to study, build, and deploy."},
    ],
    related: [
      {label: "Our point of view", href: "/about/our-point-of-view"},
      {label: "Our practice", href: "/about/our-practice"},
      {label: "Corporate direction", href: "/about/corporate-direction"},
    ],
  },
  "/about/our-point-of-view": {
    title: "Technology should stay useful after the launch.",
    summary: "Our point of view starts with context: understand the need, make the trade-offs visible, and build for the people who will carry the work forward.",
    body: "We value technology that can be understood, adapted, and operated in real conditions. A strong result is not only elegant in a demo; it remains legible and useful when the original team is no longer in the room.",
    visual: "architecture",
    visualCaption: "Decisions become stronger when the context around them remains visible.",
    workstreams: [
      {title: "Useful by design", text: "Start with a real need and let the outcome shape the technology."},
      {title: "Open enough to learn", text: "Keep important assumptions and methods available for inspection."},
      {title: "Built to continue", text: "Prefer foundations that another team can understand and extend."},
    ],
    related: [
      {label: "Applied research", href: "/research/applied-research"},
      {label: "Responsible technology", href: "/technology/responsible-technology"},
      {label: "Operational continuity", href: "/deployment/operational-continuity"},
    ],
  },
  "/about/opendex-and-ows": {
    title: "One connected identity for research, technology, and operations.",
    summary: "Opendex and OWS describe connected parts of the same direction: learn carefully, build deliberately, and keep the operational reality in view.",
    body: "The relationship between identity, research, and operational work matters. It keeps the company honest about how ideas travel from a question to a system that people can rely on.",
    visual: "workspace",
    visualCaption: "Research and operations are stronger when they share context and responsibility.",
    workstreams: [
      {title: "Shared context", text: "The reasoning behind a decision travels with the work instead of disappearing."},
      {title: "Connected practice", text: "Research, design, and delivery inform each other throughout the process."},
      {title: "Operational ownership", text: "The work accounts for what happens after a system is released."},
    ],
    related: [
      {label: "Our practice", href: "/about/our-practice"},
      {label: "Research and technology", href: "/technology/technology-outputs"},
      {label: "Operational continuity", href: "/deployment/operational-continuity"},
    ],
  },
  "/about/our-practice": {
    title: "A deliberate way to move from questions to working systems.",
    summary: "Our practice joins inquiry, design, engineering, and delivery without treating them as separate hand-offs.",
    body: "The structure of the work is part of the result. We create room to frame a problem, test an approach, document the decisions, and prepare the outcome for the environment where it will be used.",
    visual: "architecture",
    visualCaption: "A practice is visible in the decisions it makes and the context it leaves behind.",
    workstreams: [
      {title: "Frame", text: "Name the need, constraints, and people affected before selecting a solution."},
      {title: "Explore", text: "Use research and prototypes to make uncertainty concrete and discussable."},
      {title: "Deliver", text: "Turn the strongest direction into a maintainable, documented result."},
    ],
    related: [
      {label: "Shared methods", href: "/research/shared-methods"},
      {label: "Deployment pathways", href: "/deployment/deployment-pathways"},
      {label: "Documentation", href: "/technology/documentation"},
    ],
  },
  "/about/corporate-direction": {
    title: "A long-range direction for work that earns its place.",
    summary: "Corporate direction gives Opendex a steady way to decide what deserves attention, investment, and a path toward use.",
    body: "We want the company to compound understanding over time. Our direction keeps the portfolio focused on useful technology, responsible decisions, and foundations that can support the next stage of work.",
    visual: "workspace",
    visualCaption: "Direction creates a shared frame for making better choices over time.",
    workstreams: [
      {title: "Focus", text: "Prioritize work where a clear contribution can be made and sustained."},
      {title: "Coherence", text: "Connect individual initiatives to a broader technical and corporate direction."},
      {title: "Stewardship", text: "Treat time, trust, and operational attention as resources that need care."},
    ],
    related: [
      {label: "Looking ahead", href: "/about/looking-ahead"},
      {label: "Future programmes", href: "/future/future-programmes"},
      {label: "What we will deploy", href: "/future/what-we-will-deploy"},
    ],
  },
  "/about/where-we-help": {
    title: "We work where technical choices have lasting consequences.",
    summary: "Opendex contributes when a problem needs more than a quick implementation: it needs context, technical judgment, and a path to continuity.",
    body: "That can mean clarifying a system, researching an uncertain direction, creating a digital foundation, or preparing technology for practical deployment. The common thread is useful work with a clear owner and purpose.",
    visual: "architecture",
    visualCaption: "Good technical work connects a decision to the environment in which it must operate.",
    workstreams: [
      {title: "Understand", text: "Make the system, constraints, and real operating context legible."},
      {title: "Shape", text: "Create a direction that balances usefulness, resilience, and responsible delivery."},
      {title: "Enable", text: "Leave behind foundations and knowledge that help others continue the work."},
    ],
    related: [
      {label: "Deployment pathways", href: "/deployment/deployment-pathways"},
      {label: "Technology decisions", href: "/deployment/technology-decisions"},
      {label: "Useful technology", href: "/technology/useful-technology"},
    ],
  },
  "/about/looking-ahead": {
    title: "The next horizon starts with better questions.",
    summary: "Looking ahead is the discipline of preparing for what technology will need to become, without losing sight of what people need today.",
    body: "We use the future as a design constraint, not a slogan. That means examining emerging possibilities, understanding their limits, and creating small, responsible steps toward the work that may matter next.",
    visual: "workspace",
    visualCaption: "A forward view is useful when it gives today's decisions more clarity.",
    workstreams: [
      {title: "Explore", text: "Study questions that could change how digital work is made or used."},
      {title: "Prepare", text: "Develop the knowledge and foundations needed before a direction is ready."},
      {title: "Collaborate", text: "Invite the right perspectives early enough to improve the outcome."},
    ],
    related: [
      {label: "What we are exploring", href: "/future/what-we-are-exploring"},
      {label: "What we are developing", href: "/future/what-we-are-developing"},
      {label: "Open collaboration", href: "/future/open-collaboration"},
    ],
  },
} satisfies Partial<Record<CorporatePagePath, CorporatePageCopy>>;

