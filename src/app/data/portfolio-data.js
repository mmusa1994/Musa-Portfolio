export const portfolioData = {
  // Personal Information
  personal: {
    name: "Muhamed Musa",
    title: "Full-Stack Developer & Cloud Architect",
    location: "Sarajevo, Bosnia and Herzegovina",
    email: "musa@example.com",
    phone: "+387 60 123 4567",
    description:
      "Passionate developer with 7+ years of experience building scalable web applications and cloud solutions.",
    tagline:
      "Transforming ideas into powerful digital solutions with cutting-edge technology",
    availability: {
      status: "available", // available, busy, unavailable
      message: "Currently accepting new clients and exciting opportunities",
    },
  },

  // Hero Section Data
  hero: {
    codeLines: [
      { text: "basicInfo(muhamed_musa)", delay: 0.5 },
      { text: "// Full-Stack Development Expertise", delay: 3.5 },
      { text: "// Shopify platform expert", delay: 4.5 },
      { text: "// Performance Optimization Skills", delay: 5.5 },
      { text: "// Innovative Problem-Solving", delay: 6.5 },
      {
        text: "// Strong Understanding of Software Engineering Principles",
        delay: 7,
      },
      { text: "// Effective Communication and Collaboration", delay: 8 },
      { text: "// Adaptability to Emerging Technologies", delay: 9 },
      { text: "// Commitment to Continuous Learning", delay: 10 },
    ],
    terminalTitle: "basic-info.js",
    ctaButton: {
      text: "Learn More",
      action: "#about",
    },
  },

  // Services Section Data
  services: {
    title: "Services",
    subtitle:
      "Transforming ideas into powerful digital solutions with cutting-edge technology",
    list: [
      {
        id: "fullstack",
        title: "Full-Stack Development",
        description:
          "End-to-end web application development using cutting-edge technologies. From responsive frontend interfaces to robust backend APIs and database design.",
        icon: "mdi:rocket-launch",
        image: "/illustration/dev.avif",
        technologies: [
          "JavaScript",
          "Next.js",
          "Node.js",
          "React",
          "React Native",
          "Remix.js",
          "Vue.js",
          "Nuxt.js",
          "Tailwind CSS",
          "TypeScript",
          "GraphQL",
          "Apollo GraphQL",
          "MongoDB",
          "PostgreSQL",
          "MySQL",
          "AWS",
          "Docker",
        ],
        features: [
          "Responsive Design",
          "API Development",
          "Database Design",
          "Performance Optimization",
          "Testing & Deployment",
        ],
        color: "#00D4FF",
        delay: 0,
      },
      {
        id: "ecommerce",
        title: "E-commerce Solutions",
        description:
          "Complete e-commerce platforms with payment integration, inventory management, and analytics. Specializing in Shopify and custom solutions.",
        icon: "mdi:cart",
        image: "/illustration/shop.png",
        technologies: ["Shopify", "Stripe", "PayPal"],
        features: [
          "Payment Gateway Integration",
          "Inventory Management",
          "Order Tracking",
          "Analytics Dashboard",
          "Mobile Commerce",
        ],
        color: "#FF6B6B",
        delay: 0.2,
      },
      {
        id: "cloud",
        title: "Cloud Architecture",
        description:
          "Scalable cloud infrastructure design and implementation. AWS certified solutions for high availability, security, and cost optimization.",
        icon: "mdi:cloud",
        image: "/illustration/aws.png",
        technologies: ["AWS", "Docker", "Kubernetes", "CI/CD"],
        features: [
          "Auto Scaling",
          "Load Balancing",
          "Security Implementation",
          "Cost Optimization",
          "Monitoring & Logging",
        ],
        color: "#4ECDC4",
        delay: 0.4,
      },
      {
        id: "consulting",
        title: "Technical Consulting",
        description:
          "Strategic technology guidance for businesses. Architecture reviews, technology stack selection, and performance optimization consultations.",
        icon: "mdi:lightbulb",
        image: "/illustration/consulting.avif",
        technologies: [
          "Architecture",
          "Strategy",
          "Optimization",
          "Mentoring",
          "Training",
        ],
        features: [
          "Technology Strategy",
          "Code Reviews",
          "Performance Audits",
          "Team Training",
          "Best Practices",
        ],
        color: "#E74C3C",
        delay: 1.0,
      },
    ],
    stats: [
      { value: "25+", label: "Projects Completed", icon: "mdi:rocket-launch" },
      { value: "7+", label: "Years Experience", icon: "mdi:star" },
      { value: "8+", label: "Companies Worked With", icon: "mdi:briefcase" },
    ],
  },

  // Projects Section Data
  projects: {
    title: "Projects",
    subtitle:
      "Showcasing innovative solutions that push the boundaries of technology",
    categories: [
      { id: "all", label: "All Projects", icon: "mdi:web" },
      { id: "web", label: "Web Apps", icon: "mdi:laptop" },
      { id: "ecommerce", label: "E-commerce", icon: "mdi:cart" },
      { id: "mobile", label: "Mobile", icon: "mdi:cellphone" },
      { id: "cloud", label: "Cloud", icon: "mdi:cloud" },
    ],
    list: [
      {
        id: "ecom-platform",
        title: "Advanced E-commerce Platform",
        description:
          "Full-featured e-commerce solution with AI-powered recommendations, real-time inventory, and advanced analytics dashboard.",
        category: "ecommerce",
        image:
          "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
        technologies: ["Next.js", "Node.js", "MongoDB", "Stripe", "AI/ML"],
        features: [
          "AI Recommendations",
          "Real-time Analytics",
          "Payment Gateway",
          "Mobile Responsive",
        ],
        github: "https://github.com",
        live: "https://demo.com",
        status: "Completed",
        color: "#FF6B6B",
        year: "2024",
      },
      {
        id: "cloud-dashboard",
        title: "Cloud Infrastructure Dashboard",
        description:
          "Comprehensive AWS monitoring dashboard with real-time metrics, cost optimization, and automated scaling recommendations.",
        category: "cloud",
        image:
          "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop",
        technologies: ["React", "AWS", "Docker", "Kubernetes", "Terraform"],
        features: [
          "Real-time Monitoring",
          "Cost Optimization",
          "Auto Scaling",
          "Security Alerts",
        ],
        github: "https://github.com",
        live: "https://demo.com",
        status: "In Progress",
        color: "#4ECDC4",
        year: "2024",
      },
      {
        id: "mobile-fitness",
        title: "Fitness Tracking Mobile App",
        description:
          "Cross-platform fitness app with workout tracking, nutrition planning, and social features for fitness enthusiasts.",
        category: "mobile",
        image:
          "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
        technologies: [
          "React Native",
          "Firebase",
          "GraphQL",
          "AI/ML",
          "Maps API",
        ],
        features: [
          "Workout Tracking",
          "Nutrition Planning",
          "Social Features",
          "AI Coach",
        ],
        github: "https://github.com",
        live: "https://demo.com",
        status: "Completed",
        color: "#9B59B6",
        year: "2023",
      },
      {
        id: "saas-platform",
        title: "SaaS Analytics Platform",
        description:
          "Powerful analytics platform for businesses with customizable dashboards, API integrations, and advanced reporting.",
        category: "web",
        image:
          "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
        technologies: ["Vue.js", "Python", "PostgreSQL", "Redis", "Docker"],
        features: [
          "Custom Dashboards",
          "API Integrations",
          "Advanced Reports",
          "Multi-tenant",
        ],
        github: "https://github.com",
        live: "https://demo.com",
        status: "Completed",
        color: "#00D4FF",
        year: "2023",
      },
      {
        id: "ai-chatbot",
        title: "AI-Powered Customer Service Bot",
        description:
          "Intelligent chatbot with natural language processing, sentiment analysis, and seamless human handoff capabilities.",
        category: "web",
        image:
          "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=600&h=400&fit=crop",
        technologies: ["React", "Python", "TensorFlow", "NLP", "WebSockets"],
        features: [
          "Natural Language Processing",
          "Sentiment Analysis",
          "Multi-language",
          "Human Handoff",
        ],
        github: "https://github.com",
        live: "https://demo.com",
        status: "Completed",
        color: "#F39C12",
        year: "2024",
      },
      {
        id: "crypto-tracker",
        title: "Cryptocurrency Portfolio Tracker",
        description:
          "Real-time crypto portfolio management with advanced charting, news integration, and trading signals.",
        category: "web",
        image:
          "https://images.unsplash.com/photo-1518544866273-fc9a4e39e92e?w=600&h=400&fit=crop",
        technologies: ["React", "Node.js", "WebSockets", "Chart.js", "APIs"],
        features: [
          "Real-time Data",
          "Advanced Charts",
          "Portfolio Analysis",
          "Trading Signals",
        ],
        github: "https://github.com",
        live: "https://demo.com",
        status: "In Progress",
        color: "#E74C3C",
        year: "2024",
      },
    ],
  },

  // About Section Data
  about: {
    title: "About",
    personalInfo: {
      image: "/faces/mm.jpg", // Can be replaced with actual image URL
      name: "Muhamed Musa",
      title: "Full-Stack Developer & Cloud Architect",
      description: [
        "Passionate developer with 7+ years of experience building scalable web applications and cloud solutions.",
        "I love turning complex problems into simple, beautiful solutions that users enjoy and businesses rely on.",
        "Constantly learning and exploring new technologies to stay at the cutting edge of development.",
      ],
      stats: [
        { label: "Projects", value: "25+" },
        { label: "Years", value: "7+" },
        { label: "Companies", value: "8+" },
      ],
    },
    skills: [
      {
        name: "Frontend",
        level: 99,
        color: "#61DAFB",
        icon: "mdi:react",
        technologies: ["React", "Vue.js", "Next.js", "Remix", "TypeScript"],
      },
      {
        name: "Backend",
        level: 90,
        color: "#339933",
        icon: "mdi:nodejs",
        technologies: ["Node.js", "Python", "C++", "C", "Java"],
      },
      {
        name: "Database",
        level: 88,
        color: "#4479A1",
        icon: "mdi:database",
        technologies: ["MongoDB", "PostgreSQL", "Redis", "Firebase"],
      },
      {
        name: "Cloud",
        level: 65,
        color: "#FF9900",
        icon: "mdi:cloud",
        technologies: ["AWS", "Docker", "Kubernetes"],
      },
    ],
    experience: [
      {
        title: "Lead Software Engineer & CTO Releasit Business Unit",
        company: "Shop Circle",
        period: "Sep 2023 - Present",
        duration: "1 yr 9 mos",
        location: "Sarajevo, Bosnia and Herzegovina",
        type: "Full-time · On-site",
        description:
          "Leading engineering team and serving as CTO for Releasit Business Unit, focusing on AI-powered solutions and e-commerce innovations.",
        skills: [
          "Shopify",
          "Artificial Intelligence (AI)",
          "JavaScript",
          "Node.js",
          "PHP",
          "React.js",
          "Remix.js",
          "MySQL",
          "Amazon Web Services (AWS)",
          "Amazon DynamoDB",
          "Apollo GraphQL",
          "Next.js",
          "Generative AI Tools",
        ],
        color: "#00D4FF",
        current: true,
      },
      {
        title: "Lead Software Engineer",
        company: "HulkApps",
        period: "Sep 2023 - Feb 2025",
        duration: "1 yr 6 mos",
        location: "Sarajevo, Bosnia and Herzegovina",
        type: "Full-time · On-site",
        description:
          "Leading development of Shopify applications and e-commerce solutions, architecting scalable systems and mentoring development teams.",
        skills: [
          "Next.js",
          "JavaScript",
          "Node.js",
          "Shopify",
          "React Native",
          "MongoDB",
          "React.js",
          "PostgreSQL",
          "Vue.js",
          "Remix.js",
          "MySQL",
          "Amazon Web Services (AWS)",
          "Amazon DynamoDB",
        ],
        color: "#FF6B6B",
        current: true,
      },
      {
        title: "Software Engineer",
        company: "Ankora",
        period: "Aug 2022 - Sep 2023",
        duration: "1 yr 2 mos",
        location: "Sarajevo, Bosnia and Herzegovina",
        type: "Full-time",
        description:
          "Developed blockchain solutions and modern web applications using cutting-edge technologies. Focused on problem-solving and innovative software architecture.",
        skills: [
          "Next.js",
          "JavaScript",
          "Node.js",
          "Apollo GraphQL",
          "Blockchain",
          "Problem Solving",
          "Hasura",
          "React.js",
          "MySQL",
          "NestJS",
          "TypeScript",
          "Nx",
        ],
        color: "#4ECDC4",
        current: false,
      },
      {
        title: "Software Engineer",
        company: "Softhouse Consulting",
        period: "Apr 2021 - Jul 2022",
        duration: "1 yr 4 mos",
        location: "Sarajevo, Bosnia and Herzegovina",
        type: "Full-time",
        description:
          "Developed enterprise applications and consulting solutions for international clients. Specialized in full-stack web development.",
        skills: ["JavaScript", "Node.js", "React.js", "Vue.js", "MySQL"],
        color: "#9B59B6",
        current: false,
      },
      {
        title: "IT Consultant",
        company: "Softhouse Consulting",
        period: "May 2021 - Jun 2022",
        duration: "1 yr 2 mos",
        location: "Sarajevo, Bosnia and Herzegovina",
        type: "Consulting",
        description:
          "Provided technical consulting services and strategic guidance for software development projects.",
        skills: ["JavaScript", "Software Architecture", "Technical Consulting"],
        color: "#E67E22",
        current: false,
      },
      {
        title: "Software Engineer (Consultant)",
        company: "Roi Rekrytering",
        period: "Sep 2021 - Jun 2022",
        duration: "10 mos",
        location: "Sweden",
        type: "Full-time · Remote",
        description:
          "Worked as a consultant engineer rented from Softhouse, developing solutions for Swedish clients.",
        skills: [
          "JavaScript",
          "Remote Collaboration",
          "International Projects",
        ],
        color: "#F39C12",
        current: false,
      },
      {
        title: "Software Developer",
        company: "Website.ba",
        period: "Nov 2019 - Apr 2021",
        duration: "1 yr 6 mos",
        location: "Sarajevo, Bosnia and Herzegovina",
        type: "Full-time",
        description:
          "Developed modern web applications and e-commerce solutions. Gained expertise in GraphQL and modern React ecosystem.",
        skills: [
          "Next.js",
          "JavaScript",
          "Apollo GraphQL",
          "Hasura",
          "React.js",
        ],
        color: "#1ABC9C",
        current: false,
      },
      {
        title: "Junior Developer",
        company: "Ant Colony",
        period: "Jun 2019 - Oct 2019",
        duration: "5 mos",
        location: "Sarajevo, Bosnia and Herzegovina",
        type: "Internship",
        description:
          "Started my professional journey as an intern, learning fundamental development skills and working on real projects.",
        skills: ["JavaScript", "Node.js", "React.js"],
        color: "#E74C3C",
        current: false,
      },
    ],
  },

  // Contact Section Data
  contact: {
    title: "Let's Connect",
    subtitle:
      "Ready to bring your ideas to life? Let's discuss your project and create something amazing together.",
    socialLinks: [
      {
        name: "Email",
        icon: "mdi:email",
        value: "muhamed.musa1994@gmail.com",
        color: "#EA4335", // Gmail red
        link: "mailto:muhamed.musa1994@gmail.com",
      },
      {
        name: "LinkedIn",
        icon: "mdi:linkedin",
        value: "linkedin.com/in/muhamed-musa",
        color: "#0A66C2", // LinkedIn blue
        link: "https://www.linkedin.com/in/muhamed-musa-2b1521197/",
      },
      {
        name: "GitHub",
        icon: "mdi:github",
        value: "github.com/mmusa1994",
        color: "#24292F", // GitHub dark
        link: "https://github.com/mmusa1994",
      },
      {
        name: "Viber",
        icon: "basil:viber-solid",
        value: "+387 62 211 128",
        color: "#7360F2", // Viber purple
        link: "https://www.viber.com/en/",
      },
      {
        name: "WhatsApp",
        icon: "mdi:whatsapp",
        value: "+387 62 211 128",
        color: "#25D366", // WhatsApp green
        link: "https://wa.me/38762211128",
      },
      {
        name: "Location",
        icon: "mdi:map-marker",
        value: "Sarajevo, Bosnia and Herzegovina",
        color: "#00D4FF", // Project cyan color
        link: "https://maps.google.com",
      },
    ],
    form: {
      fields: [
        {
          name: "name",
          label: "Name",
          type: "text",
          required: true,
          placeholder: "Your full name",
        },
        {
          name: "email",
          label: "Email",
          type: "email",
          required: true,
          placeholder: "your.email@example.com",
        },
        {
          name: "subject",
          label: "Subject",
          type: "text",
          required: true,
          placeholder: "Project discussion",
        },
        {
          name: "message",
          label: "Message",
          type: "textarea",
          required: true,
          placeholder:
            "Tell me about your project, goals, and how I can help you achieve them...",
        },
      ],
      submitText: "Send Message",
      footerText: "Usually responds within 24 hours",
    },
    cta: {
      title: "Ready to Start Your Project?",
      description:
        "Let's turn your ideas into reality with cutting-edge technology and innovative solutions.",
      buttons: [
        { text: "Schedule Call", icon: "mdi:phone", type: "primary" },
        { text: "View Portfolio", icon: "mdi:folder", type: "secondary" },
      ],
    },
  },

  // Navigation Data
  navigation: {
    logo: "<Musa/>", // Can be replaced with logo image
    links: [
      { name: "Home", href: "#hero" },
      { name: "Services", href: "#services" },
      { name: "Projects", href: "#projects" },
      { name: "About", href: "#about" },
      { name: "Contact", href: "#contact" },
    ],
  },

  // Footer Data
  footer: {
    copyright: "© 2024 Muhamed Musa. Built with Next.js & Framer Motion.",
    tagline: "Designed & Developed with 💜 in Sarajevo",
  },
};
