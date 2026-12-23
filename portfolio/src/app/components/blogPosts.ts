export type BlogCategory = "ERP" | ".NET" | "Infrastructure";

export interface BlogPost {
  slug: string;
  category: BlogCategory;
  title: string;
  excerpt: string;
  artwork: string;
  sections: { heading: string; paragraphs: string[] }[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "thoughtful-erp-customization",
    category: "ERP",
    title: "Good customization starts with a better question",
    excerpt: "Before changing an ERP workflow, understand the work around it.",
    artwork: "from-[#1b2924] via-[#48644d] to-[#a9c2a5]",
    sections: [
      {
        heading: "Start with the work",
        paragraphs: [
          "A request for a new field or screen is often a clue that a process feels harder than it should. Before changing the system, follow the task from beginning to end. Who does the work? What information do they need? Where do they lose time or have to repeat themselves?",
          "These questions move the conversation from a proposed feature to the problem it is meant to solve. Sometimes a small adjustment to an existing workflow is enough; sometimes the process itself needs clarification first.",
        ],
      },
      {
        heading: "Keep the change focused",
        paragraphs: [
          "Once the need is clear, prefer the smallest change that removes the friction. A focused customization is easier to explain, test, and support than a broad change that affects many unrelated steps.",
          "Consider how the change interacts with standard behavior, permissions, and other integrations. Check realistic edge cases with the people who use the workflow, and write down the expected result so it can be verified after an update.",
        ],
      },
      {
        heading: "Leave the next person a clear path",
        paragraphs: [
          "A useful ERP change should make the work more predictable, not just make one screen look different. Record why the customization exists, what it changes, and how someone can confirm it is working.",
          "That context helps future maintainers distinguish an intentional business rule from an accidental side effect. Good customization is not measured by how much code it adds, but by how clearly it supports the work.",
        ],
      },
    ],
  },
  {
    slug: "reliable-erp-integrations",
    category: "ERP",
    title: "Treat every integration as a boundary",
    excerpt: "Reliable data exchange depends on clear ownership and predictable behavior.",
    artwork: "from-[#202d36] via-[#496663] to-[#b6c9b0]",
    sections: [
      {
        heading: "Make assumptions visible",
        paragraphs: [
          "An integration connects systems that may disagree about names, timing, and what counts as a complete record. Before writing the connection, decide which system owns each piece of data and how each side identifies the same record.",
          "A clear contract makes those decisions explicit. It describes the data being exchanged, which fields are required, and what a valid response looks like.",
        ],
      },
      {
        heading: "Plan for retries and partial failure",
        paragraphs: [
          "A timeout does not always mean an operation failed. The receiving system may have saved the record even though the response never made it back. Retrying blindly can create duplicates.",
          "Use stable identifiers and make repeated requests safe where possible. When a transfer cannot complete, capture enough information to retry or resolve it without guessing.",
        ],
      },
      {
        heading: "Make support part of the design",
        paragraphs: [
          "A useful integration provides a way to see what was sent, what was accepted, and what needs attention. Log meaningful status and a correlation identifier, while avoiding unnecessary sensitive data.",
          "Clear boundaries make mismatches easier to diagnose and keep one system's temporary issue from becoming confusing, silent data loss in another.",
        ],
      },
    ],
  },
  {
    slug: "small-dotnet-services",
    category: ".NET",
    title: "Small services are easier to trust",
    excerpt: "Keep responsibilities clear so changes stay understandable and testable.",
    artwork: "from-[#292638] via-[#52616a] to-[#b7c6b1]",
    sections: [
      {
        heading: "Give each part a clear job",
        paragraphs: [
          "A service is easier to maintain when its purpose is easy to explain. Keep business rules close to the part of the application that owns them, and make dependencies visible rather than hiding them in broad utility layers.",
          "In a .NET application, this can mean separating request handling, business decisions, and persistence without turning every small operation into another abstraction.",
        ],
      },
      {
        heading: "Test behavior, not plumbing",
        paragraphs: [
          "Focused responsibilities make tests more useful. A test can describe what should happen for a real input without setting up unrelated parts of the system.",
          "Keep boundaries replaceable where outside services or storage are involved. Then test the important business behavior directly, and use a smaller number of integration tests to confirm that the pieces work together.",
        ],
      },
      {
        heading: "Choose clarity over cleverness",
        paragraphs: [
          "The best structure is not necessarily the one with the most layers. Choose names and boundaries that help another developer find where a rule lives and understand how a change affects the rest of the application.",
          "Small, purposeful services make it easier to review changes, locate defects, and evolve the application without losing sight of what it is meant to do.",
        ],
      },
    ],
  },
  {
    slug: "designing-for-failure",
    category: ".NET",
    title: "Make failure part of the design",
    excerpt: "Good error handling helps people recover instead of guessing.",
    artwork: "from-[#203238] via-[#456d69] to-[#c2d8c4]",
    sections: [
      {
        heading: "Expect ordinary failures",
        paragraphs: [
          "Networks fail, inputs are incomplete, and external services sometimes respond too slowly. These are normal conditions to design for, not surprises that can be ignored until production.",
          "Decide what the application should do when each dependency is unavailable. Some operations can be retried; others should stop and ask a person to resolve the issue.",
        ],
      },
      {
        heading: "Report the truth",
        paragraphs: [
          "Return clear errors at the right boundary and preserve enough context to investigate. Do not report success when an operation did not complete, and do not replace a meaningful failure with an empty or misleading result.",
          "Messages for users should explain what happened and what they can do next. Diagnostic logs can include technical context, but should avoid exposing secrets or unnecessary personal information.",
        ],
      },
      {
        heading: "Recover deliberately",
        paragraphs: [
          "Retries need limits and should be used only when repeating the operation is safe. If a request might have completed even though the response was lost, use an idempotency key or another way to recognize duplicate attempts.",
          "Explicit failure handling makes software more honest and easier to support. It gives both users and maintainers a reliable next step instead of asking them to guess.",
        ],
      },
    ],
  },
  {
    slug: "document-infrastructure-dependencies",
    category: "Infrastructure",
    title: "Document the path, not just the equipment",
    excerpt: "Useful infrastructure notes explain how services depend on one another.",
    artwork: "from-[#26362f] via-[#55705c] to-[#b8c7a9]",
    sections: [
      {
        heading: "Describe how the service is reached",
        paragraphs: [
          "A list of device names is a start, but it rarely explains what happens when something breaks. Record how users reach a service, which network or server it depends on, and what needs to be available along the way.",
          "A simple dependency map can show the important connections without attempting to document every technical detail in one place.",
        ],
      },
      {
        heading: "Write for the moment something is down",
        paragraphs: [
          "Useful operational notes answer practical questions: where should someone start checking, how can they confirm the service is healthy, and who should be contacted if the issue continues?",
          "Keep the steps concise and use names that match the systems people can actually see. Avoid including passwords or other secrets in documentation.",
        ],
      },
      {
        heading: "Keep the map trustworthy",
        paragraphs: [
          "Infrastructure changes over time. Review documentation after meaningful changes and ask the people who support the service to verify that the recovery steps still work.",
          "A small, accurate map is more valuable during an incident than a large document no one trusts. The goal is to help someone understand the path and take the next safe step.",
        ],
      },
    ],
  },
  {
    slug: "practice-backup-recovery",
    category: "Infrastructure",
    title: "A backup matters when recovery is practiced",
    excerpt: "The real measure is whether important data can be restored in time.",
    artwork: "from-[#26313d] via-[#4d6870] to-[#b4c8b6]",
    sections: [
      {
        heading: "A successful backup is only the start",
        paragraphs: [
          "A backup job can finish successfully and still leave questions unanswered: is the data complete, can it be read, and can the service be brought back in a useful amount of time?",
          "Those answers matter because recovery depends on more than a file existing. It depends on knowing which data and configuration are needed and how they fit together.",
        ],
      },
      {
        heading: "Practice the restore",
        paragraphs: [
          "Restore a representative backup in a safe environment and verify that the result is usable. Record how long the process takes and whether any steps depend on undocumented knowledge.",
          "A practice run reveals gaps while the original system is still available. It also gives the team a realistic understanding of how much data can be recovered and how quickly.",
        ],
      },
      {
        heading: "Turn what you learn into a plan",
        paragraphs: [
          "Write down the restore sequence, required access, and how to confirm that the service is healthy. Keep credentials out of the document, but make clear where authorized staff can obtain access.",
          "Review the plan after major system changes and practice it again periodically. A backup becomes a dependable safety net when recovery is something the team knows how to do.",
        ],
      },
    ],
  },
];
