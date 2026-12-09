// Central Configuration for Rajveer Singh — Netflix-Inspired Portfolio

export const siteConfig = {
  seriesMeta: {
    brandName: "RAJVEER",
    tagline: "Every profile watches the same true story of Rajveer Singh — it only changes what plays first.",
    yearRange: "2024 – Present",
    rating: "U/A 16+",
    seasonsLabel: "3 Seasons"
  },

  personalInfo: {
    name: "Rajveer Singh",
    firstName: "RAJVEER",
    title: "Aspiring Full Stack Developer",
    subtitleLine: "ASPIRING FULL STACK DEVELOPER • B.TECH CSE • MERN & JAVA",
    education: "B.Tech CSE (Full Stack Development)",
    previousEducation: "Diploma in Mechanical Engineering",
    location: "India",
    heroDescription:
      "B.Tech Computer Science Engineering student specializing in Full Stack Development. Transitioned from a Diploma in Mechanical Engineering into software engineering—building real-world web and cloud applications with React, Node.js, MongoDB, Java, and C++.",
    aboutStory: [
      "I am Rajveer Singh, a B.Tech Computer Science Engineering student specializing in Full Stack Development, based in India.",
      "My journey began with a Diploma in Mechanical Engineering (2019–2022), followed by working as a Diploma Holder for 6 months and then as an HR professional. Those experiences gave me strong analytical discipline, communication skills, and real-world workplace perspective before I transitioned into Computer Science.",
      "Today, I focus on full-stack web development with React, Node.js, Express.js, MongoDB, SQL, and Supabase alongside strengthening my core foundations in Java, C++, and Data Structures and Algorithms."
    ],
    learningGoals:
      "Continuously deepening system design, Data Structures & Algorithms, and scalable full-stack architecture while preparing for Software Developer and Full Stack Developer internships and roles.",
    email: "singhveerraj2302@gmail.com",
    github: "https://github.com/rajveer6204",
    linkedin: "https://www.linkedin.com/in/rajveer-singh-a0194930b/",
    instagram: "https://www.instagram.com/rajveer.0223?knvt=d2IyYnE0MTV1dGxr",
    resumeUrl: "/resume.pdf",
    // Set to a real path in /public (e.g. "/profile.jpg") when you add your own photo
    profileImage: "/profile.jpg"
  },

  profiles: [
    {
      id: "developer",
      name: "Developer",
      subtitle: "The full series, in order",
      targetSection: "home",
      gradient: "from-red-600 to-rose-800",
      badge: "MAIN"
    },
    {
      id: "designer",
      name: "Designer",
      subtitle: "UI craft, layout & motion",
      targetSection: "projects",
      gradient: "from-purple-600 to-indigo-800",
      badge: "UI/UX"
    },
    {
      id: "programmer",
      name: "Programmer",
      subtitle: "Tech stack, DSA & code",
      targetSection: "skills",
      gradient: "from-emerald-600 to-teal-800",
      badge: "CODE"
    },
    {
      id: "explorer",
      name: "Explorer",
      subtitle: "Journey & top moments",
      targetSection: "journey",
      gradient: "from-amber-500 to-orange-700",
      badge: "STORY"
    }
  ],

  continueExploring: [
    {
      id: "ce-story",
      tag: "EPISODE 01",
      title: "THE FULL STORY",
      description: "Resume dossier, education & stack overview.",
      targetId: "full-story",
      progress: 90,
      accent: "from-red-900/60 to-zinc-900"
    },
    {
      id: "ce-moments",
      tag: "HIGHLIGHTS",
      title: "TOP MOMENTS",
      description: "Real milestones, projects & education.",
      targetId: "top-moments",
      progress: 80,
      accent: "from-purple-900/60 to-zinc-900"
    },
    {
      id: "ce-skills",
      tag: "UNIVERSE",
      title: "MY SKILL UNIVERSE",
      description: "Frontend, Backend, Databases, Java & C++.",
      targetId: "skills",
      progress: 85,
      accent: "from-sky-900/60 to-zinc-900"
    },
    {
      id: "ce-projects",
      tag: "ORIGINALS",
      title: "PROJECT SHOWCASE",
      description: "NearNest, Sky Vault, Amazon Clone & Portfolio.",
      targetId: "projects",
      progress: 95,
      accent: "from-emerald-900/60 to-zinc-900"
    },
    {
      id: "ce-journey",
      tag: "SEASONS",
      title: "MY JOURNEY",
      description: "Mechanical Diploma to B.Tech CSE.",
      targetId: "journey",
      progress: 75,
      accent: "from-amber-900/60 to-zinc-900"
    },
    {
      id: "ce-about",
      tag: "PROFILE",
      title: "ABOUT ME",
      description: "Background, interests & learning goals.",
      targetId: "about",
      progress: 70,
      accent: "from-rose-900/60 to-zinc-900"
    }
  ],

  topMoments: [
    {
      badge: "EDUCATION",
      title: "B.Tech CSE (Full Stack Development)",
      period: "2024 – Present",
      detail: "Pursuing Computer Science Engineering with specialization in Full Stack Development.",
      glow: "border-red-500/30 hover:border-red-500/70"
    },
    {
      badge: "FOUNDATION",
      title: "Diploma in Mechanical Engineering",
      period: "2019 – 2022",
      detail: "Completed technical diploma, followed by 6 months as a Diploma Holder and subsequent experience in HR before pivoting to CS.",
      glow: "border-purple-500/30 hover:border-purple-500/70"
    },
    {
      badge: "ANDROID APP",
      title: "Built NearNest Community App",
      period: "Kotlin & Compose",
      detail: "Designed and built NearNest ('Need It. Get It Nearby.') using Kotlin, Jetpack Compose, Android, and Firebase.",
      glow: "border-emerald-500/30 hover:border-emerald-500/70"
    },
    {
      badge: "CLOUD STORAGE",
      title: "Deployed Sky Vault & Portfolio",
      period: "Live on Vercel",
      detail: "Built and deployed Sky Vault cloud file storage and this full-stack Developer Portfolio connected to Supabase.",
      glow: "border-sky-500/30 hover:border-sky-500/70"
    }
  ],

  skillUniverse: [
    {
      id: "frontend",
      label: "FRONTEND",
      subtitle: "User interfaces & responsive web design",
      skills: [
        { name: "HTML", tag: "Semantic Markup", code: "H5" },
        { name: "CSS", tag: "Flexbox, Grid & Styling", code: "C3" },
        { name: "JavaScript", tag: "ES6+, DOM & Async", code: "JS" },
        { name: "React", tag: "Components, Hooks & SPA", code: "Re" }
      ]
    },
    {
      id: "backend",
      label: "BACKEND",
      subtitle: "Server architecture & APIs",
      skills: [
        { name: "Node.js", tag: "Server Runtime", code: "Nj" },
        { name: "Express.js", tag: "Routing & Middleware", code: "Ex" },
        { name: "REST APIs", tag: "CRUD & JWT Auth", code: "API" }
      ]
    },
    {
      id: "database",
      label: "DATABASE",
      subtitle: "Data modeling & cloud storage",
      skills: [
        { name: "MongoDB", tag: "NoSQL & Mongoose", code: "Mg" },
        { name: "SQL", tag: "Relational Queries", code: "SQL" },
        { name: "Supabase", tag: "Postgres, Auth & RLS", code: "Sb" }
      ]
    },
    {
      id: "programming",
      label: "PROGRAMMING",
      subtitle: "Core languages & problem solving",
      skills: [
        { name: "Java", tag: "OOP & Core Java", code: "Jv" },
        { name: "C++", tag: "STL & Systems Logic", code: "C++" },
        { name: "Data Structures and Algorithms", tag: "Problem Solving", code: "DSA" }
      ]
    },
    {
      id: "tools",
      label: "TOOLS",
      subtitle: "Development workflow & IDEs",
      skills: [
        { name: "Git", tag: "Version Control", code: "Git" },
        { name: "GitHub", tag: "Repositories & Collaboration", code: "GH" },
        { name: "VS Code", tag: "Primary Code Editor", code: "VS" },
        { name: "Android Studio", tag: "Mobile Development IDE", code: "AS" }
      ]
    }
  ],

  projects: [
    {
      id: "nearnest",
      rank: "01",
      featured: true,
      title: "NearNest",
      tagline: "Need It. Get It Nearby.",
      category: "Android App",
      badge: "TOP PICK #1",
      description:
        "A community-based Android application designed to connect people within nearby residential communities, hostels, apartments, and campuses for nearby essentials, sharing, and local convenience.",
      highlights: [
        "Built with native Kotlin and modern declarative UI using Jetpack Compose.",
        "Integrated Firebase services for real-time community data and workflows.",
        "Focused on hyper-local sharing and everyday convenience."
      ],
      tech: ["Kotlin", "Jetpack Compose", "Android", "Firebase"],
      liveUrl: "https://nearnest-website.vercel.app/",
      githubUrl: "https://github.com/rajveer6204",
      posterGradient: "from-emerald-950 via-teal-950/60 to-[#0d0d12]",
      accentHex: "#10B981"
    },
    {
      id: "sky-vault",
      rank: "02",
      featured: true,
      title: "Sky Vault",
      tagline: "A Secure Mini Cloud File Storage System.",
      category: "Cloud Web App",
      badge: "TOP PICK #2",
      description:
        "A cloud-based mini file storage application focused on secure authentication, cloud file storage, and clean file management.",
      highlights: [
        "Implemented secure authentication and storage workflows using Firebase and Supabase.",
        "Clean web interface for uploading, organizing, and managing files.",
        "Deployed live on Vercel for fast global access."
      ],
      tech: ["Firebase", "Supabase", "React", "Web"],
      liveUrl: "https://sky-vault-three.vercel.app/",
      githubUrl: "https://github.com/rajveer6204",
      posterGradient: "from-sky-950 via-slate-900 to-[#0d0d12]",
      accentHex: "#38BDF8"
    },
    {
      id: "developer-portfolio",
      rank: "03",
      featured: true,
      title: "Developer Portfolio",
      tagline: "My Personal Developer Portfolio Website.",
      category: "Full Stack Web",
      badge: "TOP PICK #3",
      description:
        "My personal Netflix-inspired developer portfolio built with React, Vite, Tailwind CSS, Framer Motion, and a live Supabase PostgreSQL contact backend.",
      highlights: [
        "Cinematic opening intro, profile selector, Skill Universe, and Season/Episode journey.",
        "Responsive across desktop, tablet, and mobile with reduced-motion support.",
        "Live Supabase PostgreSQL contact form integration with validation."
      ],
      tech: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Supabase"],
      liveUrl: "https://rajveerportfoliocom.vercel.app/",
      githubUrl: "https://github.com/rajveer6204/portfolio",
      posterGradient: "from-red-950 via-purple-950/60 to-[#0d0d12]",
      accentHex: "#E50914"
    },
    {
      id: "amazon-clone",
      rank: "04",
      featured: false,
      title: "Amazon Clone",
      tagline: "Frontend Amazon-Inspired Shopping Website.",
      category: "Frontend",
      badge: "FOUNDATIONS",
      description:
        "A frontend Amazon-inspired shopping website created to practice HTML, CSS, and JavaScript—featuring multi-tier navigation, product category grids, and responsive layout.",
      highlights: [
        "Built from scratch to master HTML5, CSS3 Flexbox/Grid, and frontend layout structure.",
        "Deployed live on Render alongside source code on GitHub."
      ],
      tech: ["HTML", "CSS", "JavaScript"],
      liveUrl: "https://amazon-clone-rajveer.onrender.com",
      githubUrl: "https://github.com/rajveer6204/PROJECT",
      posterGradient: "from-amber-950 via-zinc-900 to-[#0d0d12]",
      accentHex: "#F59E0B"
    }
  ],

  journeySeasons: [
    {
      season: "01",
      title: "SEASON 01 — FOUNDATIONS & INDUSTRY",
      subtitle: "Diploma in Mechanical Engineering, Diploma Holder & HR Experience",
      episodes: [
        {
          ep: "E01",
          title: "Diploma in Mechanical Engineering",
          period: "2019 – 2022",
          description:
            "Completed my Diploma in Mechanical Engineering, building strong analytical discipline and structured engineering thinking."
        },
        {
          ep: "E02",
          title: "Diploma Holder — Industry Role",
          period: "6 Months",
          description:
            "Worked in industry as a Diploma Holder for 6 months, gaining hands-on professional discipline and teamwork experience."
        },
        {
          ep: "E03",
          title: "Human Resources (HR) Role",
          period: "Post-Diploma",
          description:
            "Transitioned into an HR role after 6 months, developing strong communication, coordination, and people-management skills before moving into Computer Science."
        }
      ]
    },
    {
      season: "02",
      title: "SEASON 02 — B.TECH CSE & CORE PROGRAMMING",
      subtitle: "Full Stack Specialization, Java, C++ & DSA",
      episodes: [
        {
          ep: "E01",
          title: "B.Tech CSE (Full Stack Development)",
          period: "2024 – Present",
          description:
            "Enrolled in B.Tech Computer Science Engineering specializing in Full Stack Development."
        },
        {
          ep: "E02",
          title: "Learning Programming & Software Development",
          period: "Ongoing",
          description:
            "Practicing Java, C++, Data Structures and Algorithms, React, Node.js, Express.js, MongoDB, SQL, and Supabase."
        }
      ]
    },
    {
      season: "03",
      title: "SEASON 03 — BUILDING REAL-WORLD PROJECTS",
      subtitle: "Growing as a Full Stack Developer",
      episodes: [
        {
          ep: "E01",
          title: "Building Real-World Projects",
          period: "2025 – 2026",
          description:
            "Built NearNest (Kotlin & Jetpack Compose Android app), Sky Vault (Cloud Storage), Amazon Clone, and this full-stack Developer Portfolio."
        },
        {
          ep: "E02",
          title: "Growing as a Full Stack Developer",
          period: "Present",
          description:
            "Continuously refining problem-solving and engineering skills while preparing for Software Developer internships and full-time roles."
        }
      ]
    }
  ]
};
