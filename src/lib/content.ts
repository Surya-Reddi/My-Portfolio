/**
 * Single source of truth for portfolio content.
 * Professional facts come from the resume (Oracle_FDE_Resume_Source_Updated).
 * Edit this file to update the site; components contain no copy.
 */

export const site = {
  name: "RTR Surya Prasad",
  shortName: "Surya Prasad",
  role: "Software Engineer",
  url: "https://my-portfolio-surya.vercel.app",
  title: "RTR Surya Prasad | Software Engineer: Salesforce, Python & GenAI",
  description:
    "Software Engineer at Axtria building Python automation, Salesforce integrations, RAG systems and GenAI tools for multi-market enterprise rollouts.",
};

export const links = {
  email: "suryaprasad5858@gmail.com",
  phoneDisplay: "+91 83740 24793",
  phoneHref: "+918374024793",
  github: "https://github.com/Surya-Reddi",
  linkedin: "https://www.linkedin.com/in/reddi-taraka-rama-surya-prasad-456838201/",
  /** Put a PDF in /public and set this (e.g. "/resume.pdf") to show a resume button. */
  resume: undefined as string | undefined,
};

export const nav = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
];

export const hero = {
  headline: "I build the tooling that keeps large enterprise rollouts accurate.",
  intro:
    "I work across Salesforce, Python automation and GenAI. I find the manual step that keeps costing teams time, then ship the tool that replaces it.",
  chips: ["Salesforce", "Python", "GenAI"],
};

export const workflow = [
  {
    stage: "Pain point",
    title: "Spot the repeated manual step",
    body: "A task that runs again every cycle, differs slightly in every market, and quietly eats the team's time.",
  },
  {
    stage: "Identify",
    title: "Map the process before coding",
    body: "Trace the inputs, the business rules and the places it can fail, so the tool solves the real problem.",
  },
  {
    stage: "Automate",
    title: "Build it with checks built in",
    body: "Python, Salesforce and GenAI with validation, exception handling and safe bulk operations from day one.",
  },
  {
    stage: "Deploy",
    title: "Ship it and keep it observable",
    body: "Roll out across environments, instrument the behaviour, and iterate with the people who use it.",
  },
];

export const marquee = [
  "Python", "Salesforce", "Apex", "Lightning Web Components", "Azure OpenAI", "RAG", "LangSmith",
  "Snowflake", "Pandas", "Streamlit", "Playwright", "Node.js", "PostgreSQL", "Redis", "React", "TypeScript",
];

export const about = {
  statement: "I work between the business problem and the system that solves it.",
  paragraphs: [
    "I'm a Software Engineer on Axtria's Data & AI Platforms team, driving Salesforce implementations across the US, Canada and EMEA. The work is translating requirements for territory alignment, data integration and access management into workflows that behave the same way in each of roughly 18 markets.",
    "Most of what I build starts as a repeated manual step. I turn it into a tool: a Python toolkit, a reconciliation app or a GenAI assistant, with validation and exception handling built in.",
    "I studied Mathematics and Computing at IIT (ISM) Dhanbad. Away from the keyboard, I play chess, and won gold at Parakram, the college sports fest.",
  ],
  principles: [
    {
      title: "Automate the repeatable",
      body: "ARTools turns recurring implementation steps into configurable workflows with validation, exception handling and safe bulk operations.",
    },
    {
      title: "Keep confidential data out of the model",
      body: "The reconciliation app lets people describe transformations and filters in natural language while file contents stay outside the LLM context.",
    },
    {
      title: "Make agents observable",
      body: "Agent inputs, outputs and token usage are instrumented with LangSmith, so behaviour can be inspected rather than assumed.",
    },
    {
      title: "Evaluate before trusting",
      body: "A RAG pipeline with experimentally tuned chunking and automated quality evaluation using DeepEval.",
    },
  ],
};

export type Role = {
  org: string;
  title: string;
  period: string;
  place: string;
  highlights: { lead: string; body: string }[];
  stack: string[];
};

export const experience: Role[] = [
  {
    org: "Axtria",
    title: "Software Engineer, Data & AI Platforms",
    period: "Sep 2025 – Present",
    place: "Hyderabad, Telangana",
    highlights: [
      {
        lead: "Multi-market Salesforce delivery.",
        body: "Drive end-to-end implementation across the US, Canada and EMEA, turning business requirements into territory alignment, data integration and access-management workflows for a rollout spanning approximately 18 markets.",
      },
      {
        lead: "ARTools, a Python automation toolkit.",
        body: "Designed a modular toolkit on Typer, Rich, Pandas and simple-salesforce that automates recurring implementation work, with configurable transformations, validation, exception handling and safe bulk operations across Salesforce environments.",
      },
      {
        lead: "Reconciliation and validation app.",
        body: "Built an internal app on Python, Streamlit and Azure OpenAI that replaced complex KNIME workflows. It connects Salesforce (SOQL) and Snowflake (SQL) and adds an agentic natural-language layer for defining transformations and filters, while confidential file contents stay outside the LLM context.",
      },
      {
        lead: "Salesforce platform development.",
        body: "Built Apex and Lightning Web Components for bulkified validation and record-management workflows, and ran cross-environment metadata migrations with Salesforce CLI, validating component dependencies between development and sandbox orgs.",
      },
      {
        lead: "GenAI and test automation.",
        body: "Developed a voice agent that transcribes and summarizes sales representative and HCP conversations and drafts follow-up talking points. Built reusable Selenium and Playwright automation for end-to-end workflow and UI validation, and instrumented agent I/O and token usage with LangSmith.",
      },
    ],
    stack: [
      "Python",
      "Pandas",
      "Salesforce",
      "Apex",
      "LWC",
      "Azure OpenAI",
      "Snowflake",
      "Streamlit",
      "LangSmith",
      "Playwright",
    ],
  },
  {
    org: "Axtria",
    title: "Software Engineer Intern",
    period: "May 2024 – Jul 2024",
    place: "Bangalore, Karnataka",
    highlights: [
      {
        lead: "Document retrieval system.",
        body: "Architected a pipeline for multi-format inputs (PDF, Excel, PowerPoint, CSV and TXT). Chunking strategies were tuned experimentally and paired with vector-based retrieval to improve query response times on large document sets.",
      },
      {
        lead: "RAG with measured quality.",
        body: "Engineered a retrieval-augmented generation pipeline on Azure OpenAI with prompt optimization and DeepEval-based automated quality evaluation.",
      },
      {
        lead: "Team delivery on Azure.",
        body: "Worked with a cross-functional team of engineers to build scalable features on Azure cloud infrastructure, improving system reliability and latency.",
      },
    ],
    stack: ["Azure OpenAI", "RAG", "DeepEval", "Vector search", "Azure"],
  },
];

export type Project = {
  slug: string;
  title: string;
  kind: string;
  summary: string;
  highlights: string[];
  stack: string[];
  flow?: string[];
  github?: string;
  live?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "url-shortener",
    title: "URL Shortener Service",
    kind: "Backend service",
    summary:
      "A production-grade URL shortener with custom short codes and click analytics, built around a cache-aside redirect path.",
    highlights: [
      "Redis cache-aside pattern keeps redirects low-latency and substantially reduces database load on repeat lookups.",
      "Custom short codes and per-link click analytics backed by PostgreSQL.",
    ],
    stack: ["Node.js", "Express", "PostgreSQL", "Redis"],
    flow: ["Client", "Express API", "Redis cache", "PostgreSQL"],
    github: "https://github.com/Surya-Reddi/URL-shortener",
    live: "https://url-shortener-production-e837.up.railway.app",
    featured: true,
  },
  {
    slug: "we-chat",
    title: "Real-Time Chat Application",
    kind: "Full-stack, real-time",
    summary:
      "Room-based messaging with live user presence and typing indicators, deployed with persistent history.",
    highlights: [
      "Socket.IO over Express for presence, typing indicators and room messaging.",
      "Chat history stored in managed PostgreSQL; CORS, WebSocket connections and production environment configuration handled for deployment.",
    ],
    stack: ["Node.js", "Express", "Socket.IO", "PostgreSQL"],
    flow: ["Browser", "Socket.IO", "Express", "PostgreSQL"],
    github: "https://github.com/Surya-Reddi/We-Chat",
    live: "https://we-chat-eta.vercel.app",
    featured: true,
  },
  {
    slug: "ipl-predictor",
    title: "IPL Match Win Predictor",
    kind: "Machine learning",
    summary:
      "An end-to-end ML pipeline that predicts live IPL match outcomes from historical ball-by-ball data.",
    highlights: [
      "A trained scikit-learn model served through an interactive Streamlit app with real-time win probabilities.",
    ],
    stack: ["Python", "Scikit-learn", "Streamlit"],
    flow: ["Ball-by-ball data", "scikit-learn model", "Streamlit app"],
    github: "https://github.com/Surya-Reddi/IPL_Predictor",
    live: "https://iplwinpredictor-guesswhowins.streamlit.app/",
  },
  {
    slug: "transformer",
    title: "Transformer Architecture & LLM Internals",
    kind: "Learning project",
    summary:
      "A minimal transformer written from scratch in PyTorch to understand the mechanics behind modern LLMs.",
    highlights: [
      "Token and positional embeddings, multi-head attention, causal masking and the forward pass.",
      "Extended into embedding-based retrieval and vector databases as the foundation for RAG and semantic search.",
    ],
    stack: ["Python", "PyTorch"],
    flow: ["Embeddings", "Causal multi-head attention", "Forward pass"],
    github: "https://github.com/Surya-Reddi/Transformer-Internals",
  },
  {
    slug: "bookcircle",
    title: "BookCircle",
    kind: "Full-stack social platform",
    summary:
      "A social platform where readers track their library, review books and see what friends are reading.",
    highlights: [
      "Personal library with Want to Read, Currently Reading and Finished states, plus ratings and short reviews.",
      "Friend requests, friends' libraries, an activity feed, search and genre discovery.",
      "JWT authentication with a React and TypeScript front end and an Express API.",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite", "Express", "JWT"],
    flow: ["React UI", "Express API"],
    github: "https://github.com/Surya-Reddi/BookCircle",
  },
  {
    slug: "family-tree",
    title: "Family Tree",
    kind: "Full-stack web app",
    summary:
      "A web app where you sign in and explore your whole family lineage as a tree, with every person one click away from a full profile.",
    highlights: [
      "Each node is a person. Selecting one opens a Person 360 page with age, occupation, date of birth, favourite things and more.",
      "Friends can be added as a custom relationship type, and the model leaves plenty of room for new features.",
    ],
    stack: [],
    flow: ["Sign in", "Family tree", "Person 360"],
    github: "https://github.com/Surya-Reddi/Family-Tree",
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "AI & GenAI",
    items: [
      "Azure OpenAI",
      "LangChain",
      "LangSmith",
      "RAG pipelines",
      "Agentic workflows",
      "Prompt engineering",
      "Pydantic",
      "DeepEval",
      "PyTorch",
    ],
  },
  {
    group: "Salesforce & integrations",
    items: ["Apex", "Lightning Web Components", "Salesforce CLI", "SOQL", "simple-salesforce", "Snowflake SQL"],
  },
  {
    group: "Data & automation",
    items: ["Pandas", "NumPy", "Apache Spark", "ETL pipelines", "Selenium", "Playwright", "Streamlit", "Typer", "Rich"],
  },
  { group: "Languages", items: ["Python", "C++", "JavaScript", "TypeScript", "SQL"] },
  {
    group: "Backend & APIs",
    items: ["Node.js", "Express.js", "FastAPI", "REST APIs", "WebSockets (Socket.IO)", "JWT auth", "Redis", "Postman"],
  },
  { group: "Cloud & DevOps", items: ["Azure", "AWS (basics)", "Docker", "Git / GitHub", "CI/CD"] },
  { group: "Frontend", items: ["React.js", "Tailwind CSS", "Responsive UI"] },
  {
    group: "Core CS",
    items: ["Data structures & algorithms", "Operating systems", "Distributed systems", "Microservices", "Performance optimization"],
  },
];

export const education = {
  school: "Indian Institute of Technology (ISM), Dhanbad",
  degree: "Integrated M.Tech in Mathematics and Computing",
  period: "May 2025",
  place: "Dhanbad, Jharkhand",
  gpa: "7.67 / 10.00",
};

export const featuredAwards = [
  {
    value: "$5,000",
    countTo: 5000,
    prefix: "$",
    title: "Zafin Aspire & Achieve Scholarship, 2025",
    detail: "One of only eight recipients across India, Canada and the United States, recognising academic excellence and professional potential.",
  },
  {
    value: "99.67",
    countTo: 99.67,
    decimals: 2,
    title: "JEE Main 2020 percentile",
    detail: "Top 0.33% of 1.2 million candidates.",
  },
  {
    value: "Gold",
    title: "Chess champion at Parakram",
    detail: "Gold medal in Chess at IIT (ISM)'s sports fest, plus silver in the General Championship.",
  },
] as { value: string; countTo?: number; prefix?: string; decimals?: number; title: string; detail: string }[];

export const recognition: { year: string; title: string; detail: string }[] = [
  {
    year: "2023",
    title: "Flipkart Grid pre-finalist",
    detail: "Among the top performers out of 500,000 participants.",
  },
];
