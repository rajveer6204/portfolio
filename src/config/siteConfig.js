// Central Configuration for Rajveer Singh — "PORTFOLIO: THE SERIES"

export const siteConfig = {
  seriesMeta: {
    brandTitle: "PORTFOLIO",
    brandSubtitle: "THE SERIES",
    tagline: "Every Developer Has a Story. Here's Mine.",
    rating: "U/A 16+",
    releaseYear: "2026",
    seasonsCount: "3 Seasons",
    qualityBadge: "4K • FULL STACK"
  },

  personalInfo: {
    name: "RAJVEER SINGH",
    shortName: "Rajveer",
    title: "Full Stack Developer | MERN Stack Developer | Computer Science Student",
    heroDescription:
      "I'm a passionate developer who loves building modern digital experiences, solving real-world problems and turning ideas into functional applications.",
    aboutStory: [
      "I am a B.Tech Computer Science Engineering student specializing in Full Stack Web Development and practical Android application engineering.",
      "My technical foundation began with a Diploma in Mechanical Engineering (2022–2024), where I built strong analytical discipline and systems thinking. Driven by curiosity for how software shapes everyday life, I transitioned into Computer Science and fell in love with building real applications.",
      "From community-driven Android apps like NearNest in Kotlin & Jetpack Compose to cloud storage apps like Sky Vault and full-stack web experiences, I enjoy taking ideas from zero to shipped product while continuously learning."
    ],
    careerGoal:
      "Seeking Software Developer and Full Stack Developer internships and entry-level engineering roles where I can contribute clean code, solve real user problems, and grow with strong engineering teams.",
    email: "singhveerraj2302@gmail.com",
    github: "https://github.com/rajveer6204",
    linkedin: "https://www.linkedin.com/in/rajveer-singh-a0194930b/",
    portfolioUrl: "https://rajveerportfoliocom.vercel.app/",
    resumeUrl: "/resume.pdf",
    location: "India"
  },

  profiles: [
    {
      id: "developer",
      name: "Developer",
      role: "Full Stack & Engineering",
      tagline: "Dive straight into the overview, story & tech stack.",
      targetSection: "home",
      accent: "from-red-600 to-rose-700",
      badge: "MAIN"
    },
    {
      id: "projects",
      name: "Projects",
      role: "Original Productions",
      tagline: "Inspect NearNest, Sky Vault, and shipped builds.",
      targetSection: "projects",
      accent: "from-amber-500 to-orange-600",
      badge: "SERIES"
    },
    {
      id: "journey",
      name: "My Journey",
      role: "Seasons & Episodes",
      tagline: "Follow the path from Mechanical Diploma to B.Tech CSE.",
      targetSection: "experience",
      accent: "from-emerald-500 to-teal-700",
      badge: "STORY"
    }
  ],

  continueExploring: [
    {
      id: "ce-journey",
      title: "My Developer Journey",
      subtitle: "S01–S03 • Seasons & Episodes",
      progress: 85,
      targetId: "experience",
      tag: "STORYLINE"
    },
    {
      id: "ce-skills",
      title: "My Skills",
      subtitle: "MERN, Kotlin, Python, Cloud DBs",
      progress: 75,
      targetId: "skills",
      tag: "TECH STACK"
    },
    {
      id: "ce-projects",
      title: "My Projects",
      subtitle: "NearNest, Sky Vault & More",
      progress: 92,
      targetId: "projects",
      tag: "ORIGINALS"
    },
    {
      id: "ce-experience",
      title: "My Experience",
      subtitle: "Education & Hands-On Building",
      progress: 70,
      targetId: "about",
      tag: "BACKGROUND"
    },
    {
      id: "ce-achievements",
      title: "My Achievements",
      subtitle: "Milestones & Shipped Apps",
      progress: 80,
      targetId: "achievements",
      tag: "HIGHLIGHTS"
    }
  ],

  seasons: [
    {
      seasonNumber: "01",
      title: "SEASON 01 — THE BEGINNING",
      subtitle: "Analytical Roots & The Transition Into Software",
      episodes: [
        {
          ep: "E01",
          title: "Diploma in Mechanical Engineering",
          period: "2022 – 2024",
          duration: "2 Years",
          description:
            "Built a strong engineering mindset, disciplined problem-solving habits, and structured systems thinking during my Diploma in Mechanical Engineering."
        },
        {
          ep: "E02",
          title: "The Pivot to Computer Science",
          period: "2024",
          duration: "Turning Point",
          description:
            "Transitioned from mechanical systems into software development—discovering the joy of writing code and building interactive interfaces with HTML and CSS."
        }
      ]
    },
    {
      seasonNumber: "02",
      title: "SEASON 02 — THE DEVELOPER ERA",
      subtitle: "B.Tech CSE, Full Stack Web & Android Engineering",
      episodes: [
        {
          ep: "E01",
          title: "B.Tech in Computer Science Engineering",
          period: "2024 – Present",
          duration: "Ongoing",
          description:
            "Pursuing my B.Tech in Computer Science Engineering with a focus on core computer science, object-oriented programming, databases, and software architecture."
        },
        {
          ep: "E02",
          title: "Mastering the Full Stack (MERN & Beyond)",
          period: "2025",
          duration: "Core Stack",
          description:
            "Expanded from JavaScript fundamentals into React.js, Tailwind CSS, Node.js, Express.js, REST APIs, MongoDB, SQL, Firebase, and Supabase."
        },
        {
          ep: "E03",
          title: "Entering Android Development",
          period: "2025 – 2026",
          duration: "Mobile",
          description:
            "Learned Kotlin and Jetpack Compose in Android Studio to design native, community-focused mobile experiences."
        }
      ]
    },
    {
      seasonNumber: "03",
      title: "SEASON 03 — ORIGINAL PRODUCTIONS",
      subtitle: "Shipping Real Applications & Preparing for Industry",
      episodes: [
        {
          ep: "E01",
          title: "Shipping NearNest & Sky Vault",
          period: "2025 – 2026",
          duration: "Production",
          description:
            "Built and launched NearNest (community Android app) and Sky Vault (secure mini cloud file storage system) to solve real everyday problems."
        },
        {
          ep: "E02",
          title: "Preparing for Internships & Software Roles",
          period: "Present",
          duration: "Next Episode",
          description:
            "Refining full-stack engineering skills, building PORTFOLIO: THE SERIES with React + Supabase, and actively preparing for software developer internships."
        }
      ]
    }
  ],

  projects: [
    {
      id: "nearnest",
      title: "NearNest",
      tagline: "Need It. Get It Nearby.",
      category: "Android App",
      year: "2025 – 2026",
      badge: "ORIGINAL SERIES",
      description:
        "A community-based Android application designed to connect people within nearby residential communities, hostels, apartments, and campuses for local essentials, sharing, and community convenience.",
      highlights: [
        "Built with native Kotlin and modern declarative UI using Jetpack Compose.",
        "Integrated Firebase services for real-time community data and app workflows.",
        "Designed around hyper-local sharing and everyday convenience for students and residents."
      ],
      tech: ["Kotlin", "Jetpack Compose", "Android", "Firebase"],
      liveUrl: "https://nearnest-website.vercel.app/",
      githubUrl: "https://github.com/rajveer6204",
      posterTheme: "from-emerald-950 via-zinc-900 to-black",
      accentColor: "#10b981"
    },
    {
      id: "sky-vault",
      title: "Sky Vault",
      tagline: "A Secure Mini Cloud File Storage System.",
      category: "Cloud Web App",
      year: "2025 – 2026",
      badge: "FEATURED",
      description:
        "A cloud-based mini file storage web application focused on secure authentication, cloud file storage, and clean file management.",
      highlights: [
        "Implemented user authentication and access control using Firebase and Supabase.",
        "Clean web interface for uploading, organizing, and managing cloud files.",
        "Deployed live on Vercel for fast global access."
      ],
      tech: ["Firebase", "Supabase", "React", "Web"],
      liveUrl: "https://sky-vault-three.vercel.app/",
      githubUrl: "https://github.com/rajveer6204",
      posterTheme: "from-sky-950 via-zinc-900 to-black",
      accentColor: "#38bdf8"
    },
    {
      id: "portfolio-series",
      title: "Portfolio: The Series",
      tagline: "Every Developer Has a Story. Here's Mine.",
      category: "Full Stack Web",
      year: "2026",
      badge: "NEW RELEASE",
      description:
        "This Netflix-inspired personal developer portfolio website built with React, Vite, Tailwind CSS, Framer Motion, and a live Supabase PostgreSQL contact backend.",
      highlights: [
        "Cinematic opening sequence, profile switcher, and season/episode journey layout.",
        "Accessible keyboard navigation, reduced-motion support, and responsive rails.",
        "Live Supabase PostgreSQL contact form integration with validation and honeypot protection."
      ],
      tech: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Supabase"],
      liveUrl: "https://rajveerportfoliocom.vercel.app/",
      githubUrl: "https://github.com/rajveer6204/portfolio",
      posterTheme: "from-red-950 via-zinc-900 to-black",
      accentColor: "#e50914"
    },
    {
      id: "first-web-project",
      title: "My First Web Project",
      tagline: "Where the Web Journey Started.",
      category: "Frontend Foundations",
      year: "2024",
      badge: "SEASON 01",
      description:
        "My very first static web project built using pure HTML and CSS to practice page structure, layouts, typography, and styling fundamentals.",
      highlights: [
        "Written strictly with semantic HTML5 and CSS3 without external frameworks.",
        "Marked the transition from Mechanical Engineering into web development."
      ],
      tech: ["HTML", "CSS"],
      liveUrl: null,
      githubUrl: "https://github.com/rajveer6204/PROJECT",
      posterTheme: "from-amber-950 via-zinc-900 to-black",
      accentColor: "#f59e0b"
    }
  ],

  skills: [
    {
      category: "Programming Languages",
      subtitle: "Core languages for web, backend & mobile",
      items: ["Java", "Python", "Kotlin", "JavaScript", "F#"]
    },
    {
      category: "Frontend Development",
      subtitle: "Responsive interfaces & modern UI systems",
      items: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS", "Framer Motion"]
    },
    {
      category: "Backend Development",
      subtitle: "Server logic, APIs & integrations",
      items: ["Node.js", "Express.js", "REST APIs"]
    },
    {
      category: "Databases",
      subtitle: "Relational, NoSQL & BaaS platforms",
      items: ["MongoDB", "SQL", "Firebase", "Supabase"]
    },
    {
      category: "Android Development",
      subtitle: "Modern native Android engineering",
      items: ["Kotlin", "Jetpack Compose", "Android SDK", "Firebase"]
    },
    {
      category: "Tools and Platforms",
      subtitle: "Daily workflow, version control & deployment",
      items: ["Git", "GitHub", "VS Code", "Android Studio", "IntelliJ IDEA", "Vercel", "Vite"]
    }
  ],

  achievements: [
    {
      type: "Education",
      title: "B.Tech in Computer Science Engineering",
      period: "2024 – Present",
      detail: "Specializing in Full Stack Development, software engineering principles, and practical application building."
    },
    {
      type: "Education",
      title: "Diploma in Mechanical Engineering",
      period: "2022 – 2024",
      detail: "Completed technical diploma before transitioning into Computer Science and software engineering."
    },
    {
      type: "Technical Milestone",
      title: "Shipped NearNest & Sky Vault",
      period: "2025 – 2026",
      detail: "Designed, built, and deployed real-world Android and cloud storage applications with live web presence."
    },
    {
      type: "Technical Milestone",
      title: "Full Stack Portfolio with Live Supabase Backend",
      period: "2026",
      detail: "Engineered a production React + Vite portfolio connected to Supabase PostgreSQL with Row-Level Security."
    }
  ]
};
