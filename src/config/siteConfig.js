// Central Configuration File for Rajveer Singh's Portfolio
// Placeholders are clearly marked with "TODO: replace" so you can easily update them.

export const siteConfig = {
  personalInfo: {
    name: "Rajveer",
    surname: "Singh",
    fullName: "Rajveer Singh",
    role: "B.Tech CSE Student | Full Stack Developer | Dreamer & Builder",
    tagline: "Passionate about web development, Android apps and technology.",
    headline: {
      part1: "Building Digital Experiences.",
      part2: "Solving",
      accent: "Real",
      part3: "Problems."
    },
    bio: "I am a Computer Science Engineering student, passionate about software development and creating real-world solutions. I love working with modern technologies, building web and Android applications, and constantly learning new skills.",
    aboutDetailed: [
      "I am currently pursuing my B.Tech in Computer Science Engineering, with a strong focus on Full Stack Web Development and Android app engineering.",
      "My journey started with a Diploma in Mechanical Engineering, where I developed analytical and engineering thinking. I then transitioned into Computer Science because of my passion for coding and building software that directly impacts people's everyday lives.",
      "From community apps like NearNest in Kotlin to cloud file systems like Sky Vault, I thrive on writing clean code, solving tangible problems, and constantly expanding my technical stack."
    ],
    // Contact & Social Links
    github: "https://github.com/rajveer6204",
    linkedin: "https://www.linkedin.com/in/rajveer-singh-a0194930b/",
    email: "TODO: replace with your email address", // e.g., singhveerraj2302@gmail.com
    phone: "TODO: replace with your phone number (optional)", // e.g., +91 98765 43210
    resumeUrl: "/resume.pdf", // Place your resume.pdf into the public/ folder
    location: "India",
    status: "Available for Internships & Full-Time Roles"
  },

  // Backend Integration for Contact Form
  // You can get a free Formspree endpoint at https://formspree.io/ (takes 30 seconds, 50 free emails/month)
  contactForm: {
    formspreeId: "TODO: replace with your Formspree ID", // e.g., "xpzvnkld" or full URL "https://formspree.io/f/xpzvnkld"
    receiverEmail: "TODO: replace with your email address",
  },

  skills: {
    frontend: {
      title: "Frontend",
      skills: ["HTML", "CSS", "JS", "React", "Tailwind CSS"],
      icon: "layout"
    },
    backend: {
      title: "Backend",
      skills: ["Node.js", "Express", "REST APIs"],
      icon: "server"
    },
    languages: {
      title: "Languages",
      skills: ["Java", "Python", "Kotlin", "F#"],
      icon: "code"
    },
    database: {
      title: "Database",
      skills: ["MongoDB", "SQL", "Firebase", "Supabase"],
      icon: "database"
    },
    tools: {
      title: "Tools",
      skills: ["Git", "GitHub", "VS Code", "Android Studio", "IntelliJ IDEA"],
      icon: "wrench"
    }
  },

  projects: [
    {
      id: "nearnest",
      name: "NearNest",
      subtitle: "Need It. Get It Nearby.",
      description: "Community-based Android app connecting people in nearby residential communities, hostels, apartments and campuses for essentials, sharing, and local convenience.",
      tech: ["Kotlin", "Jetpack Compose", "Android", "Firebase"],
      liveUrl: "https://nearnest-website.vercel.app/",
      githubUrl: "https://github.com/rajveer6204",
      apkUrl: null, // Note: Set to a direct APK link only when a real file exists
      category: "Android App",
      badge: "Featured App",
      accentColor: "#84cc16"
    },
    {
      id: "sky-vault",
      name: "Sky Vault",
      subtitle: "A Secure Mini Cloud File Storage System.",
      description: "Secure cloud-based mini file storage and management system featuring authenticated access, encrypted uploads, and intuitive file controls.",
      tech: ["Firebase", "Supabase", "React", "Web"],
      liveUrl: "https://sky-vault-three.vercel.app/",
      githubUrl: "https://github.com/rajveer6204",
      category: "Web Application",
      badge: "Cloud Storage",
      accentColor: "#38bdf8"
    },
    {
      id: "amazon-clone",
      name: "amazon Clone",
      subtitle: "Frontend clone of Amazon shopping website.",
      description: "Interactive e-commerce storefront created to practice HTML, CSS, JavaScript, responsive grid systems, and multi-tier navigation.",
      tech: ["HTML", "CSS", "JavaScript"],
      liveUrl: "https://amazon-clone-rajveer.onrender.com",
      githubUrl: "https://github.com/rajveer6204",
      category: "Frontend",
      badge: "E-Commerce",
      accentColor: "#f59e0b"
    },
    {
      id: "portfolio",
      name: "Developer Portfolio",
      subtitle: "My personal developer portfolio website.",
      description: "Modern, high-performance portfolio website built from scratch with React, Tailwind CSS, Vite, and Framer Motion to showcase my coding journey and work.",
      tech: ["React", "Tailwind CSS", "Vite"],
      liveUrl: "https://rajveer-portfolio-nine.vercel.app/",
      githubUrl: "https://github.com/rajveer6204",
      category: "Portfolio",
      badge: "This Website",
      accentColor: "#84cc16"
    }
  ],

  journey: [
    {
      year: "2022 - 2024",
      title: "Diploma in Mechanical Engineering",
      subtitle: "Engineering Mindset & Problem Solving",
      description: "Built a solid technical and analytical foundation, developing discipline in structured thinking and systems logic before shifting to software engineering."
    },
    {
      year: "2024",
      title: "Transition into Computer Science",
      subtitle: "Discovering Code & Core Web",
      description: "Fell in love with software development. Immersed in foundational technologies: HTML5, CSS3, modern JavaScript, data structures, and problem-solving."
    },
    {
      year: "2024 - Present",
      title: "B.Tech in Computer Science Engineering",
      subtitle: "Specialization in Full Stack & Android",
      description: "Pursuing rigorous academic and practical training in full-stack web architectures, object-oriented programming (Java/Python/Kotlin), and databases."
    },
    {
      year: "2025 - 2026",
      title: "Building Real-World Projects",
      subtitle: "From Ideas to Production Apps",
      description: "Developed NearNest (Kotlin & Jetpack Compose Android app), Sky Vault (cloud storage system), and complex frontend clones with interactive features."
    },
    {
      year: "Present",
      title: "Ready for Internships & Opportunities",
      subtitle: "Software Developer & Full Stack Roles",
      description: "Actively seeking software developer internships and junior engineering roles to contribute clean code, build impactful products, and grow."
    }
  ]
};
