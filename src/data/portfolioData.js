// Centralized portfolio content — update personal info, links, skills, and projects here.

export const personalInfo = {
  name: "Tonmoy Fahad",
  brandHandle: "tonmoy.dev",
  role: "Junior Frontend Developer",
  availability: "Available for Frontend Roles & Freelance",
  headlinePrefix: "Building fast, intuitive",
  headlineAccent: "React & Tailwind",
  headlineSuffix: "web experiences.",
  bio: "Junior Frontend Developer with a Diploma in Engineering in Computer Science & Technology (CGPA 3.40). I transform ideas and UI designs into clean, accessible, pixel-accurate interfaces with modern JavaScript, React.js, and Tailwind CSS.",
  email: "tonmoy.fahad.dev@example.com",
  location: "Open to Remote & On-Site Roles",
  profileImage: "/tonmoy.jpeg",
  cvFileName: "Tonmoy_Fahad_Junior_Frontend_CV.pdf",
  cvUrl: "/Junior_Frontend_Developer_CV.pdf",
  socials: [
    {
      name: "GitHub",
      href: "https://github.com/tonmoyfahad",
      handle: "@tonmoyfahad",
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com/in/tonmoyfahad",
      handle: "in/tonmoyfahad",
    },
    {
      name: "Email",
      href: "mailto:tonmoy.fahad.dev@example.com",
      handle: "tonmoy.fahad.dev@example.com",
    },
  ],
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const aboutData = {
  eyebrow: "About Me",
  title: "Turning technical foundations into polished user interfaces.",
  paragraphs: [
    "As a Computer Science & Technology (CST) Diploma graduate with a 3.40 CGPA, I combine solid problem-solving fundamentals with a keen eye for modern UI/UX design. My focus lies in writing maintainable, component-driven React code that feels snappy on every screen size.",
    "Whether structuring semantic HTML5, crafting responsive Tailwind CSS layouts, or integrating REST APIs with ES6+ JavaScript, I prioritize accessibility, clean visual hierarchy, and smooth micro-interactions that help products convert and delight users.",
  ],
  highlights: [
    { label: "Academic Standing", value: "3.40 CGPA", subtext: "Diploma in CST" },
    { label: "Primary Focus", value: "React & UI", subtext: "Component Architecture" },
    { label: "Design Standard", value: "100% Mobile", subtext: "Responsive & Accessible" },
    { label: "Code Workflow", value: "Git & ES6+", subtext: "Modular & Clean" },
  ],
};

export const educationData = {
  degree: "Diploma in Engineering in Computer Science & Technology (CST)",
  cgpa: "3.40",
  cgpaScale: "4.00",
  status: "Graduated",
  summary:
    "Completed a comprehensive 4-year engineering diploma covering software development fundamentals, web technologies, databases, and computer architecture—graduating with a strong 3.40 CGPA and practical project experience.",
  coursework: [
    "Web Design & Development",
    "JavaScript & Frontend Architecture",
    "Data Structures & Algorithms",
    "Object-Oriented Programming",
    "Database Management Systems",
    "Software Engineering & Git",
  ],
  focusAreas: [
    "Built responsive multi-page & SPA interfaces using React, HTML5, CSS3, and Tailwind CSS.",
    "Applied structured problem solving, debugging, and clean state management in capstone projects.",
    "Collaborated with Git/GitHub branching workflows and semantic, accessible markup.",
  ],
};

export const skillCategories = [
  {
    id: "core",
    title: "Core Frontend",
    subtitle: "Languages & UI Frameworks",
    items: [
      {
        name: "React.js",
        level: "Proficient",
        percent: 88,
        note: "Hooks, Component Composition, Context API",
      },
      {
        name: "Tailwind CSS",
        level: "Proficient",
        percent: 92,
        note: "Utility-first Design Systems, Dark Mode, Responsive Grids",
      },
      {
        name: "JavaScript (ES6+)",
        level: "Proficient",
        percent: 86,
        note: "Async/Await, Array Methods, DOM & Fetch API",
      },
      {
        name: "HTML5 & CSS3",
        level: "Advanced",
        percent: 94,
        note: "Semantic Landmarks, Flexbox, CSS Grid, ARIA",
      },
    ],
  },
  {
    id: "craft",
    title: "UI Engineering & UX",
    subtitle: "Craft, Motion & Responsiveness",
    items: [
      {
        name: "Responsive Web Design",
        level: "Advanced",
        percent: 93,
        note: "Mobile-first Breakpoints, Fluid Typography",
      },
      {
        name: "REST API Integration",
        level: "Proficient",
        percent: 82,
        note: "Loading/Error States, Debounced Search, LocalStorage",
      },
      {
        name: "Framer Motion & CSS Transitions",
        level: "Intermediate",
        percent: 80,
        note: "Entrance Animations & Micro-interactions",
      },
      {
        name: "Web Accessibility (a11y)",
        level: "Proficient",
        percent: 85,
        note: "Keyboard Navigation, Contrast & Screen Reader Labels",
      },
    ],
  },
  {
    id: "tools",
    title: "Developer Tools & Workflow",
    subtitle: "Daily Stack & Debugging",
    items: [
      {
        name: "Git & GitHub",
        level: "Proficient",
        percent: 85,
        note: "Branching, Pull Requests, Version Control",
      },
      {
        name: "Vite & npm",
        level: "Proficient",
        percent: 86,
        note: "Fast Bundling, Modular Architecture",
      },
      {
        name: "VS Code",
        level: "Advanced",
        percent: 92,
        note: "ESLint, Prettier, Emmet & Snippets",
      },
      {
        name: "Chrome DevTools",
        level: "Proficient",
        percent: 87,
        note: "Layout Inspection, Network & Performance Audits",
      },
    ],
  },
];

export const projectCategories = ["All", "React", "JavaScript", "UI/Tailwind"];

export const projects = [
  {
    id: "cartify-ecommerce",
    title: "Cartify — Modern E-Commerce Storefront",
    category: "React",
    featured: true,
    accent: "from-[#0F172A]/85 via-[#1E3A8A]/40 to-[#2563EB]/35",
    problem:
      "Online shoppers often abandon slow storefronts with cluttered filters and carts that reset on refresh.",
    solution:
      "Built a responsive storefront featuring instant category/price filtering, slide-over cart drawer, quantity controls, and LocalStorage persistence.",
    techStack: ["React.js", "Tailwind CSS", "Context API", "LocalStorage", "Lucide Icons"],
    liveUrl: "https://example.com/cartify-demo",
    repoUrl: "https://github.com/tonmoyfahad/cartify-storefront",
    previewType: "ecommerce",
  },
  {
    id: "taskflow-kanban",
    title: "TaskFlow — Interactive Task & Sprint Manager",
    category: "React",
    featured: true,
    accent: "from-[#0F172A]/85 via-slate-800/60 to-[#2563EB]/35",
    problem:
      "Lightweight solo workflows get bogged down by bloated project tools that require accounts before adding a single task.",
    solution:
      "Designed a zero-friction task board with priority tags, status filtering, search, inline completion toggles, and smooth Framer Motion transitions.",
    techStack: ["React.js", "Framer Motion", "Tailwind CSS", "ES6+", "LocalStorage"],
    liveUrl: "https://example.com/taskflow-demo",
    repoUrl: "https://github.com/tonmoyfahad/taskflow-manager",
    previewType: "tasks",
  },
  {
    id: "skypulse-weather",
    title: "SkyPulse — Weather & Forecast API Dashboard",
    category: "JavaScript",
    featured: false,
    accent: "from-[#0F172A]/85 via-[#1D4ED8]/35 to-sky-500/25",
    problem:
      "Raw weather API feeds can feel overwhelming without clear hierarchy, unit conversion, and resilient error handling.",
    solution:
      "Created an async ES6+ dashboard with debounced city lookup, °C/°F unit switching, 5-day outlook cards, and skeleton loading states.",
    techStack: ["JavaScript (ES6+)", "REST API", "Tailwind CSS", "HTML5", "Async/Await"],
    liveUrl: "https://example.com/skypulse-demo",
    repoUrl: "https://github.com/tonmoyfahad/skypulse-weather",
    previewType: "weather",
  },
  {
    id: "novacloud-saas-ui",
    title: "NovaCloud — Responsive SaaS UI System",
    category: "UI/Tailwind",
    featured: false,
    accent: "from-[#0F172A]/85 via-[#2563EB]/35 to-indigo-500/30",
    problem:
      "Early-stage SaaS products need high-converting landing layouts that stay consistent across dark/light themes and mobile viewports.",
    solution:
      "Engineered a responsive bento-grid landing page with interactive billing toggle, accessible FAQ accordion, and reusable Tailwind CSS tokens.",
    techStack: ["Tailwind CSS", "HTML5", "CSS3", "Responsive Design", "JavaScript"],
    liveUrl: "https://example.com/novacloud-ui",
    repoUrl: "https://github.com/tonmoyfahad/novacloud-ui",
    previewType: "saas",
  },
];
