export const personal = {
  name: "Aashish Vishavkarma",
  role: "Software Developer",
  taglineRoles: [
    "Android Developer",
    "Web Developer",
    "Backend Developer",
    "Jetpack Compose Expert",
    "Kotlin Multiplatform Developer",
    "Mobile Architect",
    "Compose UI Specialist",
  ],
  // TODO: replace with real contact details before deploying
  email: "aashish2338@gmail.com",
  phone: "+91 98385 69932",
  location: "Gurgaon, Haryana, India",
  github: "https://github.com/Aashish2338",
  linkedin: "https://www.linkedin.com/in/aashish-vishavkarma-128650177/",
  resumeUrl: "https://updatedcv.aashishvishavkarma.com/",
  summary:
    "Senior Software Developer with 5 years building production-grade mobile, backend and web experiences using Kotlin, Java, SpringBoot, JavaScript, ReactJS and modern frameworks. Specializes in Kotlin Multiplatform, clean MVVM architecture, and scalable apps consumed by hundreds of thousands of users, backed by strong CI/CD and testing practices.",
};

export const stats = [
  { label: "Years experience", value: 5, suffix: "+" },
  { label: "Projects shipped", value: 10, suffix: "+" },
  { label: "Downloads", value: 100, suffix: "K+" },
  { label: "Technologies", value: 20, suffix: "+" },
];

export const aboutHighlights = [
  "Kotlin & Java",
  "Jetpack Compose",
  "Kotlin Multiplatform (KMP)",
  "JavaScript",
  "NodeJS",
  "NextJS",
  "TypeScript",
  "HTML & CSS",
  "Spring Boot",
  "Dagger & Hilt",
  "MVVM & Clean Architecture",
  "Coroutines & Flow",
  "Ktor & Retrofit",
  "Room Database",
  "Firebase",
  "CI/CD pipelines",
  "Material Design",
  "Google Maps SDK",
  "Payment gateway integration",
  "REST API integration",
  "Navigation component",
  "AI & ML integration",
  "AI Tools(Codex, OpenAI, ChatGPT, Gemini, Claude)",
  "Media Player Implementation",
];

export type SkillCategory = {
  title: string;
  level: number;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  { title: "Programming", level: 95, items: ["Kotlin", "Java", "Spring-Boot", "Hibernate", "JPA", "JavaScript", "NextJS", "NodeJS", "TypeScript"] },
  {
    title: "Android",
    level: 96,
    items: ["Jetpack Compose", "XML", "Android SDK", "Material Design 3", "Android Architecture Components", "Android Jetpack", "Android Animations"],
  },
  {
    title: "Architecture",
    level: 92,
    items: ["MVVM", "Clean Architecture", "MVP", "MVC", "Unidirectional Data Flow(UDF)", "Modular Architecture"],
  },
  {
    title: "Libraries",
    level: 90,
    items: ["Coroutines", "Flow", "Retrofit", "Ktor", "Room", "Navigation", "Paging", "Jetpack DataStore", "Jetpack Compose Paging 3"],
  },
  {
    title: "Dependency Injection",
    level: 85,
    items: ["Hilt", "Dagger", "Koin(Kapt)", "Koin(KSP)", "Manual DI"],
  },
  {
    title: "Firebase",
    level: 88,
    items: ["Analytics", "Crashlytics", "Push Notification", "Auth", "FCM", "Storage", "Firestore", "Realtime Database"],
  },
  {
    title: "Tools",
    level: 90,
    items: ["Git", "GitHub", "Bitbucket", "Jira", "CI/CD"],
  },
  {
    title: "AI Implementation",
    level: 85,
    items: ["ChatGPT", "OpenAI", "Claude", "Codex", "Gemini"],
  },
  {
    title: "Media Player Implementation",
    level: 85,
    items: ["YouTube", "ExoPlayer", "Vimeo Player", "Zoom Meeting"],
  },
  {
    title: "Databases",
    level: 87,
    items: ["SQLite", "Room", "MySQL", "PostgreSQL", "MongoDB"],
  },
];

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  current?: boolean;
};

export const experience: ExperienceItem[] = [
  {
    company: "Sri Aurobindo Society (Rupantar)",
    role: "Senior Android/Web/Backend Developer",
    period: "Sept 2024 – Present",
    current: true,
  },
  {
    company: "Aforeserve (Xtracover) Technologies Pvt. Ltd.",
    role: "Android Developer",
    period: "April 2021 – Sept 2023",
  },
  {
    company: "Sagar Informatics",
    role: "6-Month Android Development Training",
    period: "Sept 2020 – March 2021",
  },
  // {
  //   company: "Xcrino Business Solutions",
  //   role: "Android Developer",
  //   period: "June 2019 – Aug 2020",
  // },
];

export type ProjectCategory = "Education" | "Logistics" | "Enterprise" | "Finance";

export type Project = {
  name: string;
  category: ProjectCategory;
  description: string;
  tech: string[];
  playStoreUrl?: string;
  githubUrl?: string;
  demoUrl?: string;
  iconUrl?: string;
  status?: string;
};

export const projects: Project[] = [
  {
    name: "FinTrack",
    category: "Finance",
    status: "In Progress",
    description:
      "A next-gen personal finance and expense analytics mobile app with real-time budget forecasting, payment gateway integration, and biometric authentication.",
    tech: ["Kotlin", "Jetpack Compose", "Coroutines", "Flow", "Room", "Clean Architecture", "Payment Gateway"],
    iconUrl: "/fintrack_icon.jpg",
  },
  {
    name: "My Learning Assessment",
    category: "Education",
    description:
      "My Learning Assessment is a revolutionary mobile application that empowers K–12 students to enhance their learning outcomes through short, curriculum-aligned quizzes, performance analytics, and insightful feedback.",
    tech: ["Kotlin", "Jetpack Compose", "MVVM", "Room", "Firebase", "Ktor", "Coroutines", "Flow", "Navigation",],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.mla.application",
    iconUrl:
      "https://play-lh.googleusercontent.com/NiIds2AA3V1XP5Gv1iftHosNvm2vvWZam4DZHZ0HiMmjtKzoBj1Oxg5m0Iceh4TlDP03v_vFfR35Ob4iMqICkw=s512-rw",
  },
  {
    name: "Project Inclusion",
    category: "Education",
    description:
      "An accessibility-first Android application designed to widen access to learning resources for diverse user groups.",
    tech: ["Kotlin", "Jetpack Compose", "Clean Architecture", "Retrofit", "Ktor", "Coroutines", "Flow", "Navigation",],
    playStoreUrl:
      "https://play.google.com/store/search?q=project+inclusion+app&c=apps",
    iconUrl:
      "https://play-lh.googleusercontent.com/7W6wEXLo6D_tHndO5TZD8XW-pUz_-gavC3hx5_hG5h-KHy6o7pdseNgpzIgr9TZQGhJRoYBZ-njig1jqR4DxmHE=s512-rw",
  },
  {
    name: "SNC Rider",
    category: "Logistics",
    description:
      "Rider-facing logistics app handling real-time delivery assignments, route tracking, and status updates at scale.",
    tech: ["Kotlin", "Google Maps SDK", "Coroutines", "Firebase", "Rest API", "XML"],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.xtracover.Sellncashrider.app",
    iconUrl:
      "https://play-lh.googleusercontent.com/xwP0_lLp0YMG9t591XgHAXo8edG_ENRmAdgAnKKEGmS3RHGSAwfByLqZaFXSWhblsUbpJ1HqiS-ZrnnbIw7qow=s512-rw",
  },
  {
    name: "SNC Partner",
    category: "Logistics",
    description:
      "Partner-facing counterpart to SNC Rider, built for fleet and delivery-partner management with live tracking.",
    tech: ["Kotlin", "MVVM", "Retrofit", "Room", "Rest API", "XML"],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.xtracover.Sellncashpartner.app",
    iconUrl:
      "https://play-lh.googleusercontent.com/7_73riw9fiG2VLj5jJyOpmrFu00n3kFF2HEPBN5rM8R87EtvLdfYLn38X6eLSgQzokDb0UUcnRbp5vQJeFGb=s512-rw",
  },
  {
    name: "SNC Partner Rider",
    category: "Logistics",
    description:
      "SellNCash mobile exchange for instant cash. Just sell your phone & get instant payment. SellNcash is India's leading mobile resale platform. Sell your old mobile today. Free doorstep Pickup.",
    tech: ["Kotlin", "MVVM", "Retrofit", "Room", "Rest API", "XML"],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.xtracover.Sellncashpartnerrider.app",
    iconUrl:
      "https://play-lh.googleusercontent.com/0GRbIY0AU9tVZ-mi8uIDzsQu5BpLJOij8fcQUDMFMVF8d_gdZQNhaVrnKuKN_vFAjZ5HElfLS4efs2UJuo__mw=s512-rw",
  },
  {
    name: "XtraCover for Business",
    category: "Enterprise",
    description:
      "B2B wholesale re-commerce app for mobile retailers, shop owners, and corporate businesses to source certified refurbished, open-box, and pre-owned smartphones, tablets, and laptops with 64-point quality checks, business KYC onboarding, order tracking, and integrated digital payments.",
    tech: ["Kotlin", "MVVM", "Retrofit", "Room", "Rest API", "XML", "Payment Gateway"],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.xtracover.b2bdharmah&hl=en_IN",
    iconUrl: "/xtracover-business-icon.webp",
  },
  {
    name: "XtraCover-RevLog",
    category: "Logistics",
    description:
      "Field force tracking and reverse logistics app built for authorized XtraCover partners, vendors, and field agents to manage assigned device pickups, track e-waste collection leads in real time, and streamline supervisor coordination digitally.",
    tech: ["Kotlin", "MVVM", "Google Maps SDK", "Retrofit", "Coroutines", "Firebase", "Rest API", "XML"],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.xtracover.revlog&hl=en_IN",
    iconUrl: "/xtracover-revlog-icon.webp",
  },
  {
    name: "Courier Mitra",
    category: "Logistics",
    description:
      "Electronic Signature & GPS Coordinate Capture Verification personnel can collect signatures directly on their Smartphone. Alternatively they can add photos from the app, using the Smartphone’s camera at the destination. A courier management application streamlining pickup, delivery, and dispatch workflows for logistics teams.",
    tech: ["Kotlin", "Ktor", "Hilt", "Navigation"],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=sipl.couriermitra",
    iconUrl:
      "https://play-lh.googleusercontent.com/Aqa6bjlbrbXWmbYds0D5d8zZNNpFdL2GigVN3BlwUwBZEHkPHxHwBgf45hwwSuJbaNpc7RYkzSTYxHGX10048g=s512-rw",
  },
  {
    name: "AUM Express",
    category: "Enterprise",
    description:
      "This application saves your valuable time by automating proof of verification. When your personnel upload the information upon verification, record is automatically generated and securely accessible from the web interface. Reports include any signatures or photos collected along with other details. An enterprise-grade express delivery platform built for reliability and scale across a large user base.",
    tech: ["Kotlin", "Jetpack Compose", "CI/CD", "Payment Gateway"],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.sipl.aumexpressapp",
    iconUrl:
      "https://play-lh.googleusercontent.com/vwcNFKIZCqxc08NqBfIUB_mouNbNPTk2rBRVXUrXV8QFoEBxWXNUUivpzhWTqEIrfmUIliW5Am1rzi4OTDoFPA=s512-rw",
  },
];

export const projectFilters: ("All" | ProjectCategory)[] = [
  "All",
  "Education",
  "Logistics",
  "Enterprise",
  "Finance",
];

export type Service = {
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    title: "Android app development",
    description:
      "End-to-end native Android apps built on Kotlin and modern Android SDK best practices.",
  },
  {
    title: "Web development",
    description:
      "Modern, responsive web applications built with Next.js, React, TypeScript, and clean UI/UX.",
  },
  {
    title: "Backend development",
    description:
      "Scalable server-side architectures, RESTful APIs, and secure database solutions powered by Spring Boot and Node.js.",
  },
  {
    title: "AI implementation",
    description:
      "Integrating AI capabilities with OpenAI, ChatGPT, Claude, Gemini, and Codex into practical app workflows.",
  },
  {
    title: "Media player implementation",
    description:
      "Building video and meeting experiences with YouTube, ExoPlayer, Vimeo, and Zoom integrations.",
  },
  {
    title: "Code deployment",
    description:
      "Automated CI/CD pipelines, build workflows, and seamless deployment across cloud platforms and app stores.",
  },
  {
    title: "Jetpack Compose migration",
    description:
      "Migrating legacy XML-based UI codebases to declarative, maintainable Jetpack Compose.",
  },
  {
    title: "Kotlin Multiplatform",
    description:
      "Sharing business logic across Android and iOS with KMP without compromising native feel.",
  },
  {
    title: "Android architecture",
    description:
      "Designing clean, scalable MVVM and Clean Architecture foundations built to last.",
  },
  {
    title: "Code review",
    description:
      "Thorough, constructive code reviews focused on maintainability, performance, and standards.",
  },
  {
    title: "Performance optimization",
    description:
      "Profiling and optimizing app startup time, memory usage, and rendering performance.",
  },
  {
    title: "Consultation",
    description:
      "Technical consulting for teams planning or scaling an Android product.",
  },
  {
    title: "Mentorship",
    description:
      "1:1 and team mentorship for developers growing into Android architecture and Compose.",
  },
];

export const whyHireMe = [
  "5+ years experience",
  "Android Development",
  "Web Development",
  "Backend Developer",
  "AI Implementation",
  "Media Player Implementation",
  "Code Deployment",
  "Clean architecture",
  "Production apps",
  "Compose expert",
  "Kotlin Multiplatform",
  "Scalable apps",
  "API integration",
  "Enterprise experience",
  "Payment gateway integration",
  "CI/CD pipelines",
];

export type Testimonial = {
  quote: string;
  name: string;
  title: string;
  group: "Client" | "Manager" | "Team";
};

// TODO: replace with real, permissioned testimonials before deploying
export const testimonials: Testimonial[] = [
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];
