export const personalInfo = {
  name: "Rajveer Singh",
  title: "Frontend Developer & React Specialist",
  tagline: "Building high-performance, pixel-perfect, and engaging web experiences.",
  email: "singhveerraj2302@gmail.com",
  secondaryEmail: "singhveerraj232003@gmail.com",
  location: "India",
  status: "Available for new opportunities",
  github: "https://github.com/singhveerraj2302",
  linkedin: "https://www.linkedin.com/in/rajveer-singh-a0194930b/",
  twitter: "https://x.com",
  bio: "I am a dedicated Frontend Developer with a deep passion for transforming creative ideas into intuitive, responsive, and blazing-fast web applications. Driven by clean code and modern aesthetics, I love exploring cutting-edge tools in the React and JavaScript ecosystem.",
  aboutDetailed: [
    "I specialize in crafting rich user interfaces with React, modern JavaScript (ES6+), and responsive CSS architectures. From building scalable e-commerce clones to designing sleek authentication portals, I focus on every pixel, animation, and interaction.",
    "My development philosophy is centered around user-first design, mobile responsiveness, semantic HTML, and clean, maintainable architecture. I thrive on solving complex frontend challenges and continuously expanding my technical toolkit."
  ],
  stats: [
    { label: "Projects Completed", value: "5+" },
    { label: "Hours of Coding", value: "600+" },
    { label: "Modern Tech Used", value: "10+" },
    { label: "Commitment", value: "100%" }
  ]
};

export const skillsData = [
  {
    category: "Frontend & Frameworks",
    skills: [
      { name: "React 19 / React.js", level: 90, icon: "atom", highlight: "Components, Hooks, State" },
      { name: "JavaScript (ES6+)", level: 88, icon: "code", highlight: "Async/Await, DOM, Modern Syntax" },
      { name: "HTML5 Semantic", level: 95, icon: "layout", highlight: "SEO, Accessibility, Structure" },
      { name: "Vite & Tooling", level: 85, icon: "zap", highlight: "Fast HMR, Bundling, Config" }
    ]
  },
  {
    category: "Styling & UI Systems",
    skills: [
      { name: "CSS3 / Modern CSS", level: 92, icon: "palette", highlight: "Flexbox, Grid, Animations" },
      { name: "Responsive Web Design", level: 95, icon: "smartphone", highlight: "Mobile-First, Breakpoints" },
      { name: "Glassmorphism & Micro-animations", level: 88, icon: "sparkles", highlight: "Transitions, Keyframes" },
      { name: "Design Systems & UI Kits", level: 82, icon: "layers", highlight: "Consistency, Typography" }
    ]
  },
  {
    category: "Tools & Workflows",
    skills: [
      { name: "Git & GitHub", level: 85, icon: "git-branch", highlight: "Branching, Collaboration" },
      { name: "VS Code & Debugging", level: 90, icon: "terminal", highlight: "DevTools, Linters, Oxlint" },
      { name: "REST APIs & JSON", level: 82, icon: "database", highlight: "Data Fetching, Integration" },
      { name: "Performance Optimization", level: 80, icon: "gauge", highlight: "Lighthouse, Fast Assets" }
    ]
  }
];

export const projectsData = [
  {
    id: "amazon-clone",
    title: "Amazon E-Commerce Storefront",
    category: "UI Clones",
    tagline: "Pixel-perfect desktop & mobile e-commerce interface with rich interactions.",
    image: "/projects/amazon-hero.jpg",
    tags: ["HTML5", "CSS3", "Responsive Grid", "FontAwesome", "UI/UX"],
    featured: true,
    description: "A comprehensive, high-fidelity replica of Amazon's signature storefront. Features an intricate multi-tier navigation bar, delivery destination selector, dynamic search dropdown, multi-category shopping showcase cards, promotional deals banner, and responsive cart UI.",
    highlights: [
      "Precision multi-level navigation header with search bar and account options",
      "Dynamic shopping grid featuring categorized merchandise cards with hover depth",
      "Robust CSS Flexbox and CSS Grid architecture ensuring cross-device fluidity",
      "Faithfully recreated corporate color scheme, typography, and icon set"
    ],
    demoUrl: "#",
    githubUrl: "https://github.com/singhveerraj2302",
    date: "2025 - 2026"
  },
  {
    id: "auth-portal",
    title: "Modern Authentication & Portal",
    category: "Web Applications",
    tagline: "Elegant user sign-in and account registration portal with glassmorphism.",
    image: "/projects/login-preview.png",
    tags: ["HTML5", "CSS3", "Form Validation", "Glassmorphism", "Micro-interactions"],
    featured: true,
    description: "A visually captivating authentication portal designed with modern web trends in mind. Incorporates a split-screen layout, frosted glass accents, floating social login buttons, interactive input fields with focus indicators, and sleek typography.",
    highlights: [
      "Sleek frosted glass card design with gradient border highlights",
      "Interactive social login integration (Facebook, Instagram, Twitter/X)",
      "Polished form states with responsive validation styling",
      "Fluid scaling for smartphones, tablets, and wide monitors"
    ],
    demoUrl: "#",
    githubUrl: "https://github.com/singhveerraj2302",
    date: "2025"
  },
  {
    id: "react-portfolio",
    title: "Interactive React Portfolio",
    category: "Web Applications",
    tagline: "High-performance personal showcase built with React 19 & Vite.",
    image: "/projects/amazon-box1.jpg",
    tags: ["React 19", "Vite", "Modern CSS", "Dark/Light Mode", "Interactive"],
    featured: true,
    description: "A lightning-fast, interactive portfolio application built to highlight projects, technical proficiencies, and contact avenues. Features instant theme switching (Dark/Light), modal project inspections, category filters, and animated micro-interactions.",
    highlights: [
      "Engineered with React 19 and Vite for sub-second page loads and instant HMR",
      "Integrated Dark/Light theme toggle with automatic system preference detection",
      "Interactive modal popups for in-depth project inspection",
      "Validated contact form with instant email-copying capability"
    ],
    demoUrl: "#",
    githubUrl: "https://github.com/singhveerraj2302",
    date: "2026"
  },
  {
    id: "header-nav-system",
    title: "Responsive Header & Navigation System",
    category: "UI Components",
    tagline: "Modular and accessible responsive navigation bar for web apps.",
    image: "/projects/amazon-box2.jpg",
    tags: ["JavaScript", "CSS3", "Mobile Menu", "Accessibility"],
    featured: false,
    description: "An accessible, modular header component designed for modern web applications. Supports smooth sliding mobile drawer menus, dropdown menus, search toggles, and sticky scrolling headers.",
    highlights: [
      "Smooth animated mobile menu with touch-friendly drawer",
      "Accessible keyboard navigation and focus rings",
      "Ultra-lightweight footprint with zero external dependencies"
    ],
    demoUrl: "#",
    githubUrl: "https://github.com/singhveerraj2302",
    date: "2025"
  }
];

export const journeyTimeline = [
  {
    year: "2024",
    title: "The Web Development Spark",
    subtitle: "Foundations of HTML5, CSS3 & JavaScript",
    description: "Embarked on the web development journey. Immersed in foundational web standards, mastering semantic markup, modern CSS box models, Flexbox, CSS Grid, and responsive design patterns."
  },
  {
    year: "2025",
    title: "Building Real-World Clones & UIs",
    subtitle: "Complex Layouts & Interactive Interfaces",
    description: "Developed deep hands-on expertise by engineering realistic clones of world-class interfaces, including Amazon's e-commerce storefront and modern authentication dashboards."
  },
  {
    year: "2026",
    title: "Mastering React 19 & Modern Ecosystem",
    subtitle: "Component Architecture & Scalable Web Apps",
    description: "Elevated frontend craftsmanship by building modern single-page applications with React 19, modern hooks, Vite tooling, modular CSS, and state management."
  },
  {
    year: "Present",
    title: "Ready for High-Impact Roles",
    subtitle: "Open to Frontend Developer & Intern Opportunities",
    description: "Actively seeking opportunities to collaborate with innovative teams, contribute clean code, build engaging user interfaces, and grow as a software engineer."
  }
];
