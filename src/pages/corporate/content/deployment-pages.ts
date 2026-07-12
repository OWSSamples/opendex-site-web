import type {CorporatePagePath} from "../corporate-page-manifest";
import type {CorporatePageCopy} from "../corporate-page.types";

export const deploymentPageContent = {
  "/deployment/deployment-pathways": {
    title: "A clear route from research into use.",
    summary: "Deployment pathways connect a promising direction to the people, systems, and decisions needed to make it useful in practice.",
    body: "Deployment is not a final hand-off. It is a sequence of choices about readiness, ownership, support, and feedback. We make that sequence visible early so the work can move with fewer surprises.",
    visual: "workspace",
    visualCaption: "A deployment path gives technical work a clear relationship with its operating context.",
    workstreams: [
      {title: "Readiness", text: "Understand what must be true before an outcome can be used responsibly."},
      {title: "Ownership", text: "Name the people and teams who will operate, support, and improve the work."},
      {title: "Feedback", text: "Create a route for learning from the system after it reaches its environment."},
    ],
    related: [
      {label: "Deployment readiness", href: "/deployment/deployment-readiness"},
      {label: "Practical deployment", href: "/deployment/practical-deployment"},
      {label: "Technology decisions", href: "/deployment/technology-decisions"},
    ],
  },
  "/deployment/technology-decisions": {
    title: "A decision is stronger when its context is visible.",
    summary: "Technology decisions bring trade-offs into the open so adoption and implementation can be deliberate rather than accidental.",
    body: "The right choice depends on more than capability. We consider the people, constraints, operating model, security needs, and future responsibilities that will shape the result.",
    visual: "architecture",
    visualCaption: "A decision record helps a team understand not only what was chosen, but why.",
    workstreams: [
      {title: "Frame", text: "Describe the problem and the constraints before comparing tools."},
      {title: "Compare", text: "Make the technical, operational, and organizational trade-offs explicit."},
      {title: "Commit", text: "Leave a decision that can guide implementation and be revisited with evidence."},
    ],
    related: [
      {label: "Technology research", href: "/research/technology-research"},
      {label: "Deployment readiness", href: "/deployment/deployment-readiness"},
      {label: "Responsible technology", href: "/technology/responsible-technology"},
    ],
  },
  "/deployment/connected-work": {
    title: "Continuity across teams and systems.",
    summary: "Connected work keeps the relationships between research, engineering, design, and operations visible as a project changes hands.",
    body: "When work is fragmented, important context is lost at every transition. We create shared artifacts, clear interfaces, and working agreements that allow teams to move together without becoming indistinguishable.",
    visual: "workspace",
    visualCaption: "The strongest delivery paths connect people and systems without hiding their boundaries.",
    workstreams: [
      {title: "Shared language", text: "Give different disciplines a precise way to discuss the same system."},
      {title: "Visible hand-offs", text: "Make the inputs, decisions, and responsibilities at each transition explicit."},
      {title: "Working rhythm", text: "Keep collaboration close enough to surface issues before they become expensive."},
    ],
    related: [
      {label: "Opendex and OWS", href: "/about/opendex-and-ows"},
      {label: "Our practice", href: "/about/our-practice"},
      {label: "Operational continuity", href: "/deployment/operational-continuity"},
    ],
  },
  "/deployment/practical-deployment": {
    title: "Work prepared for real environments.",
    summary: "Practical deployment pays attention to the details that determine whether a technology can be adopted, operated, and improved.",
    body: "A technically correct system can still fail in practice if the rollout, support model, documentation, or constraints are unclear. We design the path around the reality of the people who will use it.",
    visual: "architecture",
    visualCaption: "Readiness lives in the details between a finished build and daily use.",
    workstreams: [
      {title: "Environment", text: "Account for the infrastructure, access, workflows, and constraints already in place."},
      {title: "Adoption", text: "Make the change understandable and workable for the people who receive it."},
      {title: "Support", text: "Define how the system will be monitored, maintained, and improved."},
    ],
    related: [
      {label: "Deployment pathways", href: "/deployment/deployment-pathways"},
      {label: "Operational continuity", href: "/deployment/operational-continuity"},
      {label: "Documentation", href: "/technology/documentation"},
    ],
  },
  "/deployment/operational-continuity": {
    title: "Technology designed to remain useful.",
    summary: "Operational continuity means planning for the life of a system, not only the moment it is released.",
    body: "We look at ownership, observability, maintenance, change, and the knowledge needed to keep a system dependable. Continuity is a design concern from the beginning.",
    visual: "workspace",
    visualCaption: "A system stays useful when its future responsibilities are designed into the present.",
    workstreams: [
      {title: "Own", text: "Clarify who is responsible for the system and the decisions around it."},
      {title: "Observe", text: "Create enough visibility to understand how the system behaves in use."},
      {title: "Evolve", text: "Prepare the architecture and documentation for change rather than avoiding it."},
    ],
    related: [
      {label: "Shared technology", href: "/technology/shared-technology"},
      {label: "Practical deployment", href: "/deployment/practical-deployment"},
      {label: "Digital systems", href: "/technology/digital-systems"},
    ],
  },
  "/deployment/deployment-readiness": {
    title: "Foundations prepared before release.",
    summary: "Deployment readiness is a structured view of what a system needs before people can depend on it.",
    body: "Readiness is not a single approval. It is the combined confidence that the technical behavior, operating responsibilities, documentation, and response paths are understood well enough for the next step.",
    visual: "architecture",
    visualCaption: "A readiness view makes the unknowns visible before they become incidents.",
    workstreams: [
      {title: "Verify", text: "Test the behavior that matters in the conditions where the system will run."},
      {title: "Prepare", text: "Equip operators with access, guidance, and clear response paths."},
      {title: "Decide", text: "Use evidence to choose whether to release, revise, or learn more first."},
    ],
    related: [
      {label: "Deployment pathways", href: "/deployment/deployment-pathways"},
      {label: "Technology decisions", href: "/deployment/technology-decisions"},
      {label: "Operational continuity", href: "/deployment/operational-continuity"},
    ],
  },
  "/deployment/knowledge-continuity": {
    title: "Context retained beyond delivery.",
    summary: "Knowledge continuity keeps the understanding around a system available when teams, priorities, and environments change.",
    body: "The work should not become fragile because one person remembers how it works. We preserve the decisions and operating knowledge that help the next team take responsibility with confidence.",
    visual: "workspace",
    visualCaption: "Continuity is the bridge between a delivered system and its next owner.",
    workstreams: [
      {title: "Explain", text: "Describe the system in language that its next owner can act on."},
      {title: "Transfer", text: "Create deliberate moments for people to learn the work, not just receive files."},
      {title: "Maintain", text: "Keep knowledge current as the system and its environment change."},
    ],
    related: [
      {label: "Documentation", href: "/technology/documentation"},
      {label: "Connected work", href: "/deployment/connected-work"},
      {label: "Open knowledge", href: "/research/open-knowledge"},
    ],
  },
} satisfies Partial<Record<CorporatePagePath, CorporatePageCopy>>;

