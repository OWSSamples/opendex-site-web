import type {CorporatePagePath} from "../corporate-page-manifest";
import type {CorporatePageCopy} from "../corporate-page.types";

export const futurePageContent = {
  "/future/what-we-are-exploring": {
    title: "Questions and possibilities under study.",
    summary: "Exploration gives uncertain ideas enough structure to become useful questions, evidence, and future choices.",
    body: "We explore where a new capability could matter, what it would ask of the surrounding system, and which assumptions need to be tested before a larger commitment makes sense.",
    visual: "architecture",
    visualCaption: "Exploration is valuable when it converts uncertainty into a better next question.",
    workstreams: [
      {title: "Question", text: "Find the part of the future that deserves a closer, more specific look."},
      {title: "Probe", text: "Use small experiments to learn without pretending uncertainty has disappeared."},
      {title: "Frame", text: "Connect what is learned to a responsible decision about what comes next."},
    ],
    related: [
      {label: "Emerging technology", href: "/research/emerging-technology"},
      {label: "Future programmes", href: "/future/future-programmes"},
      {label: "What we are developing", href: "/future/what-we-are-developing"},
    ],
  },
  "/future/future-programmes": {
    title: "Long-term work moving toward use.",
    summary: "Future programmes give ambitious questions the time, structure, and continuity needed to become practical contributions.",
    body: "A programme creates a durable container for work that cannot be solved in one release. It connects research, technical foundations, partnerships, and the decisions that move an idea toward deployment.",
    visual: "workspace",
    visualCaption: "Long-term work needs a clear direction and enough room for learning to change it.",
    workstreams: [
      {title: "Direction", text: "State the question and the contribution the programme is working toward."},
      {title: "Cadence", text: "Create a rhythm for learning, review, and meaningful progress."},
      {title: "Transition", text: "Prepare the knowledge and foundations that can carry the work into use."},
    ],
    related: [
      {label: "Corporate direction", href: "/about/corporate-direction"},
      {label: "Partnerships", href: "/future/partnerships"},
      {label: "What we will deploy", href: "/future/what-we-will-deploy"},
    ],
  },
  "/future/partnerships": {
    title: "Shared pathways for future deployment.",
    summary: "The right partnership adds perspective, capability, and responsibility to work that no single team should carry alone.",
    body: "We look for collaboration with a clear reason to exist: a shared problem, complementary knowledge, or a route toward responsible use. The relationship should make the work stronger and more accountable.",
    visual: "workspace",
    visualCaption: "Good collaboration makes the work more capable without making responsibility less clear.",
    workstreams: [
      {title: "Shared need", text: "Start with a problem that matters to everyone involved."},
      {title: "Complement", text: "Bring together different capabilities without hiding their boundaries."},
      {title: "Commit", text: "Agree how decisions, knowledge, and outcomes will be carried forward."},
    ],
    related: [
      {label: "Open collaboration", href: "/future/open-collaboration"},
      {label: "Connected work", href: "/deployment/connected-work"},
      {label: "Public interest", href: "/research/public-interest"},
    ],
  },
  "/future/what-we-are-developing": {
    title: "Technology advancing through practice.",
    summary: "Development is where a promising direction meets the discipline of making it work: in structure, in code, and in the hands of its users.",
    body: "We develop in stages so that implementation keeps teaching us. Each stage should make the capability more useful, the constraints more visible, and the path to responsible deployment more concrete.",
    visual: "architecture",
    visualCaption: "Development turns a direction into something that can be examined in the real world.",
    workstreams: [
      {title: "Shape", text: "Turn the strongest research direction into a coherent technical approach."},
      {title: "Build", text: "Create the smallest useful system that can teach the team something real."},
      {title: "Refine", text: "Use evidence from implementation to improve the system and its operating model."},
    ],
    related: [
      {label: "Technology outputs", href: "/technology/technology-outputs"},
      {label: "Deployment readiness", href: "/deployment/deployment-readiness"},
      {label: "What we will deploy", href: "/future/what-we-will-deploy"},
    ],
  },
  "/future/what-we-will-deploy": {
    title: "Work being prepared for wider use.",
    summary: "Deployment is the moment when a technical direction takes on a wider responsibility, so preparation matters as much as the build.",
    body: "We prepare for deployment by making the outcome understandable, supportable, and appropriate for its environment. The goal is not to move quickly at any cost; it is to move with enough clarity to remain useful.",
    visual: "workspace",
    visualCaption: "A prepared deployment connects a finished system to the people who will rely on it.",
    workstreams: [
      {title: "Prove", text: "Gather the evidence needed to understand the system's behavior and limits."},
      {title: "Prepare", text: "Equip the environment, owners, and documentation for the next stage."},
      {title: "Release", text: "Move into wider use with a clear response path for what comes after."},
    ],
    related: [
      {label: "Deployment pathways", href: "/deployment/deployment-pathways"},
      {label: "Practical deployment", href: "/deployment/practical-deployment"},
      {label: "Operational continuity", href: "/deployment/operational-continuity"},
    ],
  },
  "/future/long-term-programmes": {
    title: "Work designed to evolve over time.",
    summary: "Some problems need sustained attention because the environment, the technology, and the understanding of the problem all continue to change.",
    body: "Long-term programmes provide continuity without locking the future in advance. They create a durable direction, regular opportunities to learn, and a responsible way to change course when the evidence changes.",
    visual: "architecture",
    visualCaption: "Long-term work becomes durable when its direction is steady and its learning remains active.",
    workstreams: [
      {title: "Continuity", text: "Keep the question alive across changing projects, teams, and technical conditions."},
      {title: "Learning", text: "Use regular evidence and reflection to refine the direction."},
      {title: "Stewardship", text: "Protect the knowledge and foundations that make sustained work possible."},
    ],
    related: [
      {label: "Future programmes", href: "/future/future-programmes"},
      {label: "Corporate direction", href: "/about/corporate-direction"},
      {label: "Knowledge continuity", href: "/deployment/knowledge-continuity"},
    ],
  },
  "/future/open-collaboration": {
    title: "Future work strengthened by participation.",
    summary: "Open collaboration brings more useful perspectives into the work early enough for them to change the result.",
    body: "Participation is most valuable when it is connected to a real decision. We make space for critique, contribution, and shared learning while keeping the purpose and responsibilities of the work clear.",
    visual: "workspace",
    visualCaption: "A broader conversation can make a technical direction more useful and more accountable.",
    workstreams: [
      {title: "Invite", text: "Bring the people with relevant experience into the conversation at the right time."},
      {title: "Listen", text: "Treat critique and lived context as evidence that can improve the work."},
      {title: "Share", text: "Return useful decisions and learning to the people who helped shape them."},
    ],
    related: [
      {label: "Partnerships", href: "/future/partnerships"},
      {label: "Open knowledge", href: "/research/open-knowledge"},
      {label: "Open source work", href: "/technology/open-source-work"},
    ],
  },
} satisfies Partial<Record<CorporatePagePath, CorporatePageCopy>>;

