import type {CorporatePagePath} from "../corporate-page-manifest";
import type {CorporatePageCopy} from "../corporate-page.types";

export const researchPageContent = {
  "/research/applied-research": {
    title: "Research that stays close to the conditions of use.",
    summary: "Applied research turns open questions into tested understanding that can guide real technical and organizational decisions.",
    body: "We study a problem in its actual context, not only in abstraction. The work combines investigation, prototyping, and reflection so that findings can inform a system, a practice, or a decision.",
    visual: "architecture",
    visualCaption: "Research becomes useful when its findings can survive contact with the real environment.",
    workstreams: [
      {title: "Question", text: "Define what needs to be understood and why it matters now."},
      {title: "Test", text: "Use evidence, prototypes, and close observation to challenge assumptions."},
      {title: "Translate", text: "Turn findings into decisions, methods, or technology others can use."},
    ],
    related: [
      {label: "Open knowledge", href: "/research/open-knowledge"},
      {label: "Shared methods", href: "/research/shared-methods"},
      {label: "Research outputs", href: "/technology/research-outputs"},
    ],
  },
  "/research/open-knowledge": {
    title: "Findings prepared for wider use.",
    summary: "Open knowledge makes the reasoning around a result easier to inspect, learn from, and carry into another context.",
    body: "Opening knowledge is more than publishing an answer. It means preserving the question, the method, the limitations, and the decisions that help another person judge whether the work applies to them.",
    visual: "workspace",
    visualCaption: "Knowledge travels further when the path to it remains understandable.",
    workstreams: [
      {title: "Context", text: "Keep the problem and the intended use visible alongside the result."},
      {title: "Method", text: "Explain enough of the approach for others to inspect and adapt it."},
      {title: "Transfer", text: "Package findings so they can support another team or future decision."},
    ],
    related: [
      {label: "Research notes", href: "/research/research-notes"},
      {label: "Documentation", href: "/technology/documentation"},
      {label: "Open foundations", href: "/technology/open-foundations"},
    ],
  },
  "/research/shared-methods": {
    title: "Make the way of working reusable, not mysterious.",
    summary: "Shared methods turn individual learning into a common capability that can improve the next project as well as the current one.",
    body: "A method is valuable when it helps people make a better decision with less guesswork. We document the practices that are strong enough to repeat, while keeping room for context and judgment.",
    visual: "architecture",
    visualCaption: "A shared method gives a team a common language for difficult decisions.",
    workstreams: [
      {title: "Observe", text: "Notice the patterns and decisions that consistently affect the work."},
      {title: "Codify", text: "Describe the method clearly enough to discuss, test, and improve it."},
      {title: "Adapt", text: "Carry the method into new conditions without treating it as a rigid recipe."},
    ],
    related: [
      {label: "Our practice", href: "/about/our-practice"},
      {label: "Applied research", href: "/research/applied-research"},
      {label: "Responsible technology", href: "/technology/responsible-technology"},
    ],
  },
  "/research/technology-research": {
    title: "Explore technical possibilities with purpose.",
    summary: "Technology research gives emerging approaches a serious test: what they enable, what they cost, and where they belong.",
    body: "We are interested in technical capability only when it can be connected to a meaningful use. Research creates the space to investigate an approach before it becomes a commitment.",
    visual: "architecture",
    visualCaption: "Technical exploration is stronger when it makes both possibility and limitation visible.",
    workstreams: [
      {title: "Capability", text: "Understand what a technology can do and the conditions it requires."},
      {title: "Trade-offs", text: "Make complexity, maintenance, security, and operational cost part of the view."},
      {title: "Fit", text: "Decide whether the approach belongs in a real system or should remain exploratory."},
    ],
    related: [
      {label: "Emerging technology", href: "/research/emerging-technology"},
      {label: "Technology decisions", href: "/deployment/technology-decisions"},
      {label: "Technology outputs", href: "/technology/technology-outputs"},
    ],
  },
  "/research/public-interest": {
    title: "Technical work connected to shared needs.",
    summary: "Public-interest research asks how technology can contribute to systems, institutions, and communities without losing sight of its consequences.",
    body: "The public value of a technical result depends on more than its novelty. We look at access, accountability, durability, and the people who may be affected by how a system is designed and operated.",
    visual: "workspace",
    visualCaption: "A wider view of the people and systems that a technical decision can affect.",
    workstreams: [
      {title: "Need", text: "Start from a shared problem rather than from a technology looking for a use."},
      {title: "Consequence", text: "Consider who benefits, who carries the burden, and what can go wrong."},
      {title: "Stewardship", text: "Design for accountable use and the ability to revise the work over time."},
    ],
    related: [
      {label: "Responsible technology", href: "/technology/responsible-technology"},
      {label: "Open knowledge", href: "/research/open-knowledge"},
      {label: "Where we help", href: "/about/where-we-help"},
    ],
  },
  "/research/research-notes": {
    title: "Keep the context beside the finding.",
    summary: "Research notes preserve the small observations, decisions, and open questions that are easy to lose when a project moves forward.",
    body: "A concise note can be a durable technical asset. It helps a future reader understand what was tried, what changed, and what still deserves attention.",
    visual: "workspace",
    visualCaption: "Small pieces of context can make a future decision significantly clearer.",
    workstreams: [
      {title: "Record", text: "Capture the useful detail while the reasoning is still close to the work."},
      {title: "Connect", text: "Link observations to the systems, methods, or questions they inform."},
      {title: "Revisit", text: "Make it possible to return to a decision with better evidence later."},
    ],
    related: [
      {label: "Open knowledge", href: "/research/open-knowledge"},
      {label: "Documentation", href: "/technology/documentation"},
      {label: "Looking ahead", href: "/about/looking-ahead"},
    ],
  },
  "/research/emerging-technology": {
    title: "New capability assessed with purpose.",
    summary: "We examine emerging technology for its practical fit, not for novelty alone.",
    body: "Emerging approaches deserve curiosity and skepticism in equal measure. We create a grounded view of what is changing, what remains uncertain, and what should be prepared before adoption.",
    visual: "architecture",
    visualCaption: "A measured technical view makes room for possibility without hiding uncertainty.",
    workstreams: [
      {title: "Scan", text: "Follow meaningful changes in the tools, models, and systems around us."},
      {title: "Interrogate", text: "Test the claims and constraints that are easy to overlook in early enthusiasm."},
      {title: "Prepare", text: "Develop a responsible path for the capabilities that prove useful."},
    ],
    related: [
      {label: "Technology research", href: "/research/technology-research"},
      {label: "Future programmes", href: "/future/future-programmes"},
      {label: "What we are exploring", href: "/future/what-we-are-exploring"},
    ],
  },
} satisfies Partial<Record<CorporatePagePath, CorporatePageCopy>>;

