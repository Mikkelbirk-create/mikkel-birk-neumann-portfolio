export interface Project {
  slug: string;
  title: string;
  kicker: string;
  year?: string;
  summary: string;
  context: string;
  process: string;
  processHighlights: string[];
  outcome: string;
  role: string;
  technologies: string[];
  image: string;
  gallery: string[];
  imageAlt: string;
}

export interface TimelineEntry {
  period: string;
  title: string;
  organization: string;
  type: "Work" | "Education";
  description: string;
}

export const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

export const site = {
  name: "Mikkel Birk Neumann",
  title: "Design & Innovation Engineer (MSc)",
  email: "Mikkelbirkn1@gmail.com",
  phone: "+45 26 16 90 83",
  intro:
    "I combine systems thinking, stakeholder insight and engineering methods to turn complex needs into products and systems that can be built, integrated and validated.",
  cv: publicAsset("/documents/Mikkel-Birk-Neumann-CV.pdf"),
};

export const thesisProject: Project = {
  slug: "mitigating-anthropometric-bias",
  title: "Turning complexity into testable product decisions",
  kicker: "Master’s thesis · DTU × PlatoScience",
  year: "2026",
  summary:
    "A design-engineering process combining AI-assisted analysis, mechanical CAD, physical test models and rapid prototypes to reduce uncertainty in a head-worn product.",
  context:
    "In collaboration with PlatoScience, the thesis explored how evidence, digital tools and physical testing could support better decisions during the development of a head-worn product. Anthropometric variation was one important design input. The specific findings and product changes are confidential, so this case study focuses on the transferable methods, tools and decisions I contributed.",
  process:
    "We mapped the product as a connected system, then built a repeatable bridge from digital anthropometric data to physical testing. I helped develop an AI-assisted application for analysing 3D head models, checked its outputs against physical measurements, created 3D-printed test models, and used mechanical CAD with rapid PLA and TPU prototypes to investigate one question at a time. Each test reduced uncertainty and turned complex evidence into a clearer product decision.",
  processHighlights: [
    "Mapped product functions, interfaces and real use conditions",
    "Built and verified an AI-assisted 3D analysis application",
    "Created 3D-printed anthropometric models for repeatable testing",
    "Used mechanical CAD and rapid prototypes in focused test loops",
  ],
  outcome:
    "The project delivered a tested development process, physical prototypes, measurable design criteria and a reusable framework for connecting complex evidence with practical product development. Product-specific findings and design details are intentionally not shown.",
  role:
    "Co-developed the research framework, analysis workflow, physical test setup, mechanical prototypes and validation as a two-person master’s thesis.",
  technologies: [
    "Product development",
    "Mechanical CAD",
    "AI-assisted tool development",
    "Rapid prototyping",
    "3D anthropometric models",
    "3D printing",
    "Design validation",
  ],
  image: publicAsset("/thesis/page-75-1.png"),
  gallery: [publicAsset("/thesis/page-75-1.png")],
  imageAlt: "Three 3D-printed anthropometric head models prepared for repeatable physical testing",
};

export const projects: Project[] = [
  {
    slug: "xr-language-learning",
    title: "Language learning, made physical",
    kicker: "Interaction design · Extended reality",
    year: "2024",
    summary:
      "An XR user-experience project connecting Danish vocabulary to gestures, objects and actions in a virtual environment.",
    context:
      "Developed during a University of Queensland course, the project asked how extended reality could ground language learning in real-world interaction rather than a conventional mobile interface.",
    process:
      "I began with cardboard scenarios to observe how people understood spatial instructions before any interface existed. Those sessions shaped the task flow, feedback and hierarchy of prompts in a small Unity environment. I then built and iterated the C# interactions around what users expected objects to do, treating the headset as another medium for designing a clear, learnable experience.",
    processHighlights: [
      "Tested spatial tasks with low-fidelity cardboard scenarios",
      "Observed how users interpreted prompts, objects and feedback",
      "Translated the learning journey into an XR interaction flow",
      "Built and iterated the experience in Unity and C#",
    ],
    outcome:
      "A functional XR prototype that let users practise Danish phrases through task-based interaction, demonstrating how physical action can reinforce language learning.",
    role: "XR interaction design, low-fidelity prototyping, Unity development and iterative user testing.",
    technologies: ["Unity", "C#", "XR interaction", "3D modelling", "User testing"],
    image: publicAsset("/projects/p2-1.png"),
    gallery: [publicAsset("/projects/p2-1.png"), publicAsset("/projects/p2-2.png")],
    imageAlt: "XR language-learning scene with fruit and task instructions",
  },
  {
    slug: "interactive-game-table",
    title: "A table that keeps score",
    kicker: "Mechatronics · Physical computing",
    summary:
      "An intentionally over-engineered beer-pong table using sensors, light and embedded logic to make a social game responsive.",
    context:
      "Created in a DTU mechatronics course after the COVID-19 lockdown, the project explored physical computing as a way to encourage social interaction and friendly competition.",
    process:
      "I focused on programming, wiring, soldering and current calculations. Rapid prototypes tested cup detection and progressively informed the sensor layout, hardware and code structure.",
    processHighlights: [
      "Mapped game events into sensing and feedback requirements",
      "Prototyped and calibrated reliable cup detection",
      "Designed wiring, power distribution and embedded logic",
      "Integrated electronics with the fabricated table",
    ],
    outcome:
      "A fully functional, IoT-enabled table that detected game events, responded with light and was showcased publicly.",
    role: "Arduino programming, electronics, sensor calibration, soldering and fabrication.",
    technologies: ["Arduino", "IR sensors", "LEDs", "3D printing", "Laser cutting", "Woodworking"],
    image: publicAsset("/projects/p4-2.png"),
    gallery: [publicAsset("/projects/p4-2.png"), publicAsset("/projects/p4-4.png"), publicAsset("/projects/p4-1.png")],
    imageAlt: "Interactive beer-pong table illuminated with coloured LEDs",
  },
  {
    slug: "precision-agriculture",
    title: "Requirements from the field",
    kicker: "Precision agriculture · SoilSense",
    year: "2023–24",
    summary:
      "Field research and technical requirements for a second-generation IoT data logger used in soil-moisture monitoring.",
    context:
      "At SoilSense, I supported development of a second-generation data logger intended to fit real farming workflows and environmental constraints.",
    process:
      "I set up field trials and interviewed farmers to understand issues with the first generation. I synthesised connectivity, enclosure, weather and setup problems into technical and user requirements for the next device.",
    processHighlights: [
      "Set up hardware trials in real agricultural conditions",
      "Observed workflows and interviewed farmers in context",
      "Translated field evidence into product requirements",
      "Supported hardware evaluation and practical improvements",
    ],
    outcome:
      "The field insights informed the overall design direction of the new generation and helped align practical product decisions with real user expectations.",
    role: "Fieldwork, customer engagement, requirements gathering, documentation and hardware design support.",
    technologies: ["IoT hardware", "Field research", "Requirements", "Prototyping", "Technical communication"],
    image: publicAsset("/projects/p5-1.png"),
    gallery: [publicAsset("/projects/p5-1.png")],
    imageAlt: "SoilSense data logger and two soil-moisture probes",
  },
];

export const timeline: TimelineEntry[] = [
  {
    period: "2020–2026",
    title: "BSc & MSc, Design & Innovation",
    organization: "Technical University of Denmark",
    type: "Education",
    description:
      "Built a broad design-engineering profile with a focus on complex technical systems: requirements, system architecture, product development, stakeholder integration and verification and validation.",
  },
  {
    period: "Feb–Jun 2025",
    title: "Teaching Assistant",
    organization: "Technical University of Denmark",
    type: "Work",
    description:
      "Guided MSc students in applying systems thinking to complex engineering challenges in Holistic Design of Engineering Systems.",
  },
  {
    period: "2024",
    title: "Exchange Semester",
    organization: "University of Queensland, Australia",
    type: "Education",
    description:
      "Explored interaction design and digital prototyping, including an XR approach to task-based language learning.",
  },
  {
    period: "Sep 2023–Jul 2024",
    title: "Student Assistant",
    organization: "SoilSense",
    type: "Work",
    description:
      "Supported development and testing of second-generation IoT data loggers through field research, hardware testing and product requirements.",
  },
  {
    period: "Aug 2014–Aug 2020",
    title: "Electrician",
    organization: "Kemp & Lauritzen (most recent) & various",
    type: "Work",
    description:
      "Installed, troubleshot and repaired electrical systems, including high-voltage installation at Copenhagen Airport.",
  },
  {
    period: "2013–2018",
    title: "EUX Electrician",
    organization: "EUC Sjælland",
    type: "Education",
    description: "Completed EUX with both a gymnasium diploma and journeyman letter.",
  },
];

export const skillGroups = [
  {
    label: "Discover",
    skills: [
      {
        title: "Systems mapping",
        detail: "See objectives, stakeholders, interfaces and constraints as one connected problem.",
      },
      {
        title: "Context research",
        detail: "Study the workflows, technology and environment in which a solution must perform.",
      },
      {
        title: "Problem framing",
        detail: "Turn a broad challenge into a focused question worth solving.",
      },
    ],
  },
  {
    label: "Define",
    skills: [
      {
        title: "Requirements engineering",
        detail: "Translate evidence into functions, criteria and traceable design decisions.",
      },
      {
        title: "System concepts",
        detail: "Structure components and interfaces, then compare trade-offs before committing.",
      },
      {
        title: "Development strategy",
        detail: "Plan how prototypes, tests and documentation will reduce uncertainty.",
      },
    ],
  },
  {
    label: "Make & validate",
    skills: [
      {
        title: "Mechanical prototyping",
        detail: "Use CAD and physical models to develop and test form, function and fit.",
      },
      {
        title: "Electronics integration",
        detail: "Connect sensors, embedded hardware, power and data into working systems.",
      },
      {
        title: "Verification & validation",
        detail: "Test whether a solution is built right—and solves the right problem in context.",
      },
    ],
  },
  {
    label: "Concrete tools",
    skills: [
      {
        title: "Design software",
        detail: "Fusion 360 for CAD; Figma, Illustrator and similar tools for visual and interaction work.",
      },
      {
        title: "Fabrication",
        detail: "3D printing, laser cutting, woodworking and soldering for fast physical learning.",
      },
      {
        title: "Electrical & code",
        detail: "Certified installation and troubleshooting, high-voltage project experience, Arduino and basic programming.",
      },
    ],
  },
];
