import type {CorporatePagePath} from "../corporate-page-manifest";
import type {CorporatePageCopy} from "../corporate-page.types";

export const technologyPageContent = {
  "/technology/open-source-work": {
    title: "Software for inspection, learning, and reuse.",
    summary: "Open source work gives technology a public surface where its design, limits, and potential can be examined by more people.",
    body: "We value open source when it serves a clear purpose: sharing a foundation, making a method tangible, or creating a place where others can learn and contribute responsibly.",
    visual: "architecture",
    visualCaption: "An open technical artifact can carry the method as well as the implementation.",
    workstreams: [
      {title: "Publish", text: "Share a result in a form that is useful to its intended audience."},
      {title: "Explain", text: "Include the context, trade-offs, and boundaries that shape responsible reuse."},
      {title: "Maintain", text: "Treat contribution, review, and stewardship as part of the open work."},
    ],
    related: [
      {label: "Open foundations", href: "/technology/open-foundations"},
      {label: "Shared technology", href: "/technology/shared-technology"},
      {label: "Documentation", href: "/technology/documentation"},
    ],
  },
  "/technology/technology-outputs": {
    title: "Practical results from careful research.",
    summary: "Technology outputs are the systems, tools, and artifacts that allow an insight to become useful beyond the original investigation.",
    body: "The output should match the maturity of the idea. Sometimes that is a documented decision; sometimes it is a working prototype or a maintainable system. We make the form serve the purpose.",
    visual: "workspace",
    visualCaption: "A useful output gives the next decision something concrete to work with.",
    workstreams: [
      {title: "Purpose", text: "Start with the decision or capability the output should support."},
      {title: "Quality", text: "Match the technical rigor and documentation to the consequences of use."},
      {title: "Path", text: "Make the next step visible, whether that is reuse, deployment, or more research."},
    ],
    related: [
      {label: "Research outputs", href: "/technology/research-outputs"},
      {label: "Applied research", href: "/research/applied-research"},
      {label: "Practical deployment", href: "/deployment/practical-deployment"},
    ],
  },
  "/technology/responsible-technology": {
    title: "Useful systems built with context.",
    summary: "Responsible technology considers how a system behaves, who it affects, and what responsibilities remain after it is delivered.",
    body: "Responsibility is not a separate layer added at the end. It is part of framing the need, choosing the approach, limiting exposure, and creating ways to notice and correct problems.",
    visual: "architecture",
    visualCaption: "Good technical judgment includes the people and consequences around the system.",
    workstreams: [
      {title: "Account", text: "Make ownership and decision rights clear throughout the system's life."},
      {title: "Limit", text: "Reduce unnecessary exposure through deliberate scope, access, and data choices."},
      {title: "Learn", text: "Create feedback and review paths so the system can be corrected over time."},
    ],
    related: [
      {label: "Public interest", href: "/research/public-interest"},
      {label: "Technology decisions", href: "/deployment/technology-decisions"},
      {label: "Operational continuity", href: "/deployment/operational-continuity"},
    ],
  },
  "/technology/useful-technology": {
    title: "Technical work grounded in purpose.",
    summary: "Useful technology earns its complexity by helping someone do something important more clearly, safely, or sustainably.",
    body: "Usefulness is a relationship between a system and the context around it. We look beyond features to understand whether the technology fits the real workflow and can remain valuable as that workflow changes.",
    visual: "workspace",
    visualCaption: "The value of technology is clearest when it improves a real decision or action.",
    workstreams: [
      {title: "Purpose", text: "Define the work the technology should make more possible."},
      {title: "Fit", text: "Design for the people, environment, and constraints that shape daily use."},
      {title: "Durability", text: "Balance immediate value with the cost of operating and evolving the system."},
    ],
    related: [
      {label: "Our point of view", href: "/about/our-point-of-view"},
      {label: "Practical deployment", href: "/deployment/practical-deployment"},
      {label: "Digital foundations", href: "/technology/digital-foundations"},
    ],
  },
  "/technology/digital-systems": {
    title: "Foundations for long-term digital work.",
    summary: "Digital systems are more than interfaces and services: they are the relationships, rules, and responsibilities that make a capability dependable.",
    body: "We approach systems as living structures. Their architecture must support change, their interfaces must communicate intent, and their operation must remain understandable to the people who depend on them.",
    visual: "architecture",
    visualCaption: "A system becomes resilient when its relationships are designed as carefully as its parts.",
    workstreams: [
      {title: "Architecture", text: "Shape boundaries and dependencies so the system can change without losing coherence."},
      {title: "Behavior", text: "Make important states, flows, and failure paths visible to the people who use it."},
      {title: "Care", text: "Design the operational practices that keep the system useful over time."},
    ],
    related: [
      {label: "Digital foundations", href: "/technology/digital-foundations"},
      {label: "Shared technology", href: "/technology/shared-technology"},
      {label: "Operational continuity", href: "/deployment/operational-continuity"},
    ],
  },
} satisfies Partial<Record<CorporatePagePath, CorporatePageCopy>>;

