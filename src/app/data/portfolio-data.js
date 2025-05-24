export const portfolioData = {
  hero: {
    name: "Muhamed Musa",
    title: "JS Guru",
    subtitle: "Crafting digital experiences with precision and passion",
    description:
      "I'm a passionate developer who creates modern, scalable web applications using cutting-edge technologies. Let's build something amazing together.",
    avatarUrl: "/mm.jpg",
    ctaButtons: [
      {
        text: "View My Work",
        href: "#projects",
        primary: true,
      },
      {
        text: "Get In Touch",
        href: "#contact",
        primary: false,
      },
    ],
  },
  about: {
    title: "About Me",
    introduction:
      "A legendary craftsman of digital frontiers, forging powerful applications in the wild territories of modern web development.",
    description:
      "I'm a dedicated full-stack developer with a passion for creating innovative digital solutions. With expertise in modern web technologies, I transform ideas into powerful, user-friendly applications that stand the test of time.",
    experience: [
      {
        role: "Senior Full-Stack Developer",
        company: "TechCorp Solutions",
        duration: "2022 - Present",
        description:
          "Leading development of enterprise-scale applications, managing teams of 5+ developers, and architecting scalable solutions.",
      },
      {
        role: "Full-Stack Developer",
        company: "Digital Innovations Inc",
        duration: "2020 - 2022",
        description:
          "Built responsive web applications using React, Node.js, and cloud technologies. Improved performance by 40% across multiple projects.",
      },
      {
        role: "Frontend Developer",
        company: "Creative Web Studio",
        duration: "2018 - 2020",
        description:
          "Specialized in creating stunning user interfaces and optimizing user experiences for 20+ client projects.",
      },
      {
        role: "Junior Developer",
        company: "StartupXYZ",
        duration: "2017 - 2018",
        description:
          "Started my journey building modern web applications, focusing on React and JavaScript fundamentals.",
      },
    ],
    skills: [
      {
        name: "JavaScript",
        icon: "skill-icons:javascript",
        level: 95,
      },
      {
        name: "React",
        icon: "skill-icons:react-dark",
        level: 92,
      },
      {
        name: "Next.js",
        icon: "skill-icons:nextjs-dark",
        level: 90,
      },
      {
        name: "Node.js",
        icon: "skill-icons:nodejs-dark",
        level: 88,
      },
      {
        name: "Python",
        icon: "skill-icons:python-dark",
        level: 85,
      },
      {
        name: "AWS",
        icon: "skill-icons:aws-dark",
        level: 82,
      },
      {
        name: "MongoDB",
        icon: "skill-icons:mongodb",
        level: 86,
      },
      {
        name: "PostgreSQL",
        icon: "skill-icons:postgresql-dark",
        level: 84,
      },
      {
        name: "Docker",
        icon: "skill-icons:docker",
        level: 80,
      },
      {
        name: "TypeScript",
        icon: "skill-icons:typescript",
        level: 87,
      },
      {
        name: "TailwindCSS",
        icon: "skill-icons:tailwindcss-dark",
        level: 93,
      },
      {
        name: "Git",
        icon: "skill-icons:git",
        level: 91,
      },
    ],
    stats: [
      {
        value: "7+",
        label: "Years Experience",
      },
      {
        value: "50+",
        label: "Projects Completed",
      },
      {
        value: "25+",
        label: "Happy Clients",
      },
      {
        value: "15+",
        label: "Technologies",
      },
    ],
  },
  services: [
    {
      title: "Frontend Development",
      description:
        "Creating stunning, responsive user interfaces using React, Next.js, and modern CSS frameworks. Transforming designs into pixel-perfect, interactive experiences.",
      icon: "material-symbols:web",
      price: "$75/hr",
      features: [
        "Responsive Web Design",
        "React & Next.js Development",
        "Modern CSS Frameworks",
        "Performance Optimization",
        "Cross-browser Compatibility",
      ],
    },
    {
      title: "Backend Development",
      description:
        "Building robust, scalable server-side applications with Node.js, Python, and efficient database management. Ensuring your apps run smoothly and securely.",
      icon: "material-symbols:storage",
      price: "$80/hr",
      features: [
        "API Development & Integration",
        "Database Design & Management",
        "Server Architecture",
        "Security Implementation",
        "Cloud Infrastructure",
      ],
    },
    {
      title: "Full-Stack Solutions",
      description:
        "End-to-end development from concept to deployment. I handle everything from planning to launch, ensuring seamless integration and optimal performance.",
      icon: "material-symbols:code",
      price: "$100/hr",
      features: [
        "Complete Project Management",
        "Frontend & Backend Integration",
        "DevOps & Deployment",
        "Testing & Quality Assurance",
        "Maintenance & Support",
      ],
    },
    {
      title: "Performance Optimization",
      description:
        "Maximizing your application's speed, SEO performance, and scalability. Using cutting-edge tools and best practices to deliver lightning-fast experiences.",
      icon: "material-symbols:speed",
      price: "$90/hr",
      features: [
        "Core Web Vitals Optimization",
        "SEO Enhancement",
        "Bundle Size Reduction",
        "Database Query Optimization",
        "CDN & Caching Strategies",
      ],
    },
  ],
  projects: [
    {
      id: 1,
      title: "E-Commerce Platform",
      description:
        "A modern e-commerce solution with advanced features including real-time inventory, payment processing, and admin dashboard.",
      image: "/project1.jpg",
      category: "web",
      technologies: ["Next.js", "Node.js", "MongoDB", "Stripe"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/example",
      featured: true,
    },
    {
      id: 2,
      title: "Task Management App",
      description:
        "A collaborative task management application with real-time updates, team collaboration, and advanced filtering.",
      image: "/project2.jpg",
      category: "mobile",
      technologies: ["React", "Express", "PostgreSQL", "Socket.io"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/example",
      featured: true,
    },
    {
      id: 3,
      title: "AI-Powered Analytics",
      description:
        "A data analytics platform with AI-driven insights, interactive dashboards, and predictive modeling.",
      image: "/project3.jpg",
      category: "ai",
      technologies: ["Python", "React", "TensorFlow", "AWS"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/example",
      featured: false,
    },
    {
      id: 4,
      title: "Real Estate Platform",
      description:
        "A comprehensive real estate platform with property listings, virtual tours, and mortgage calculators.",
      image: "/project4.jpg",
      category: "web",
      technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/example",
      featured: true,
    },
    {
      id: 5,
      title: "Fitness Tracking App",
      description:
        "A mobile fitness application with workout tracking, nutrition planning, and social features.",
      image: "/project5.jpg",
      category: "mobile",
      technologies: ["React Native", "Node.js", "MongoDB", "Firebase"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/example",
      featured: false,
    },
    {
      id: 6,
      title: "Blockchain Wallet",
      description:
        "A secure cryptocurrency wallet with multi-chain support and DeFi integration.",
      image: "/project6.jpg",
      category: "blockchain",
      technologies: ["React", "Web3.js", "Solidity", "IPFS"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/example",
      featured: true,
    },
  ],
  testimonials: [
    {
      name: "Sarah Johnson",
      role: "Product Manager at TechCorp",
      content:
        "Muhamed delivered exceptional work on our project. His attention to detail and technical expertise exceeded our expectations.",
      avatar: "/testimonial1.jpg",
      rating: 5,
    },
    {
      name: "David Chen",
      role: "CEO at StartupXYZ",
      content:
        "Working with Muhamed was a game-changer for our startup. He built our entire platform from scratch with impressive speed and quality.",
      avatar: "/testimonial2.jpg",
      rating: 5,
    },
  ],
  contact: {
    title: "Let's Work Together",
    description:
      "Ready to bring your ideas to life? I'm always excited to work on new projects and collaborate with amazing people.",
    email: "muhamed@example.com",
    phone: "+1 (555) 123-4567",
    location: "Available Worldwide",
    social: {
      github: "https://github.com/muhamedmusa",
      linkedin: "https://linkedin.com/in/muhamedmusa",
      twitter: "https://twitter.com/muhamedmusa",
      instagram: "https://instagram.com/muhamedmusa",
    },
  },
};
