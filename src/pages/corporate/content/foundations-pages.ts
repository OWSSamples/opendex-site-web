import type {CorporatePagePath} from "../corporate-page-manifest";
import type {CorporatePageCopy} from "../corporate-page.types";

export const foundationsPageContent = {
  "/technology/digital-foundations": {
    title: "Build the layer that lets better work continue.",
    summary: "Digital foundations make a technical direction dependable: clear structure, useful interfaces, and documentation that outlasts a single project.",
    body: "Foundations are rarely the loudest part of a product, but they determine how safely and quickly it can evolve. We focus on the underlying choices that make future work easier to understand and operate.",
    visual: "architecture",
    visualCaption: "A foundation is successful when it gives future work more room to move.",
    workstreams: [
      {title: "Structure", text: "Create boundaries that keep the system comprehensible as it grows."},
      {title: "Interfaces", text: "Make the important relationships between people, data, and services explicit."},
      {title: "Continuity", text: "Leave enough context for another team to maintain and extend the work."},
    ],
    related: [
      {label: "Open foundations", href: "/technology/open-foundations"},
      {label: "Shared technology", href: "/technology/shared-technology"},
      {label: "Documentation", href: "/technology/documentation"},
    ],
  },
  "/technology/open-foundations": {
    title: "Technology designed for extension.",
    summary: "Open foundations make it easier to inspect a system, understand its boundaries, and build the next useful layer on top of it.",
    body: "Openness is a technical quality as much as a licensing or publishing decision. We aim for foundations that communicate their intent and make responsible reuse possible.",
    visual: "workspace",
    visualCaption: "A clear foundation gives more people a way to participate in the work.",
    workstreams: [
      {title: "Legibility", text: "Use structure and documentation to make the system easier to inspect."},
      {title: "Composability", text: "Create pieces that can connect to new requirements without hidden coupling."},
      {title: "Participation", text: "Make contribution and informed reuse possible for the people around the work."},
    ],
    related: [
      {label: "Open source work", href: "/technology/open-source-work"},
      {label: "Open knowledge", href: "/research/open-knowledge"},
      {label: "Digital foundations", href: "/technology/digital-foundations"},
    ],
  },
  "/technology/research-outputs": {
    title: "Connect knowledge to implementation.",
    summary: "Research outputs give an investigation a durable form: a method, a prototype, a technical artifact, or a decision that can move the work forward.",
    body: "The transition from finding to output should preserve the reasoning that made the finding valuable. We shape outputs so they can be inspected, discussed, and used as a starting point for delivery.",
    visual: "architecture",
    visualCaption: "The right output turns an insight into something another person can work with.",
    workstreams: [
      {title: "Select", text: "Choose the form that best carries the insight into the next decision."},
      {title: "Shape", text: "Refine the result until its purpose and limits are easy to understand."},
      {title: "Transfer", text: "Connect the output to the people, systems, and deployment path that need it."},
    ],
    related: [
      {label: "Applied research", href: "/research/applied-research"},
      {label: "Technology outputs", href: "/technology/technology-outputs"},
      {label: "Deployment pathways", href: "/deployment/deployment-pathways"},
    ],
  },
  "/technology/shared-technology": {
    title: "Foundations others can build upon.",
    summary: "Shared technology reduces repeated effort by giving teams a dependable base for the work that is specific to their context.",
    body: "A shared foundation needs more than technical quality. It needs boundaries, documentation, and a clear idea of who it serves so that reuse creates leverage instead of confusion.",
    visual: "workspace",
    visualCaption: "Shared systems create leverage when their responsibilities remain clear.",
    workstreams: [
      {title: "Common layer", text: "Identify the capabilities that should be built once and used responsibly."},
      {title: "Clear boundary", text: "Keep shared responsibility separate from the details of each implementation."},
      {title: "Sustained value", text: "Treat maintenance and documentation as part of the technology itself."},
    ],
    related: [
      {label: "Digital foundations", href: "/technology/digital-foundations"},
      {label: "Operational continuity", href: "/deployment/operational-continuity"},
      {label: "Open foundations", href: "/technology/open-foundations"},
    ],
  },
  "/technology/documentation": {
    title: "Context preserved with the work.",
    summary: "Good documentation turns a system from a private memory into a shared technical resource.",
    body: "Documentation should help someone make a decision, operate a system, or understand why it exists. We treat it as part of delivery, not as a separate task to be completed when everything else is finished.",
    visual: "architecture",
    visualCaption: "Clear context keeps a technical system available to the people who inherit it.",
    workstreams: [
      {title: "Orient", text: "Give a new reader the shortest useful path into the system."},
      {title: "Explain", text: "Record the choices, constraints, and trade-offs that shape the implementation."},
      {title: "Operate", text: "Make the recurring work of using and maintaining the system explicit."},
    ],
    related: [
      {label: "Open knowledge", href: "/research/open-knowledge"},
      {label: "Research notes", href: "/research/research-notes"},
      {label: "Digital foundations", href: "/technology/digital-foundations"},
    ],
  },
} satisfies Partial<Record<CorporatePagePath, CorporatePageCopy>>;

