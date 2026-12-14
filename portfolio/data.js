// ---------- Content data, extracted & elevated from resume ----------

const STRIP_ITEMS = [
  "JAVA 17","SPRING BOOT 3.x","MICROSERVICES","gRPC + TLS","SPRING SECURITY",
  "OAUTH2","AES-256","SIGNAL PROTOCOL","JWT","DOCKER","JENKINS CI/CD","MYSQL","REDIS","AWS"
];

const TL_STACK = ["Java 17","Spring Boot 3.x","Spring Security","Microservices","gRPC","MySQL","JWT","AES-256","JUnit 5","Docker","GitLab"];

const SKILLS = [
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 17l6 6M14 7l6-6M4 7l6 6M14 17l6 6"/><path d="M4 4l4 4M16 16l4 4"/></svg>`,
    title: "Backend & Frameworks",
    tags: ["Java 17","Spring Boot 3.x","Spring Security","Spring Data JPA","Spring Cloud","Hibernate"]
  },
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="12" cy="18" r="3"/><path d="M6 9v3a3 3 0 003 3h0M18 9v3a3 3 0 01-3 3h0"/></svg>`,
    title: "Microservices",
    tags: ["Eureka","API Gateway","Service Discovery","gRPC + TLS","REST API","Load Balancing"]
  },
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="10" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>`,
    title: "Application Security",
    tags: ["JWT","OAuth2","AES-256 Encryption","RBAC","Signal Protocol"]
  },
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>`,
    title: "Testing & Quality",
    tags: ["JUnit 5","Mockito","TDD","80%+ Coverage"]
  },
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14a8 3 0 0016 0V5"/><path d="M4 12a8 3 0 0016 0"/></svg>`,
    title: "Database",
    tags: ["MySQL","JPA / Hibernate","Stored Procedures","SQL Optimization","Redis (basics)"]
  },
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>`,
    title: "DevOps & CI/CD",
    tags: ["Jenkins CI/CD","Docker","GitHub Actions","GitLab","Maven","Linux"]
  },
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z"/></svg>`,
    title: "Cloud",
    tags: ["AWS EC2","AWS S3","AWS RDS","Kubernetes (basics)"]
  },
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 113 3L7 19l-4 1 1-4z"/></svg>`,
    title: "Engineering Practice",
    tags: ["OOP","SOLID Principles","Design Patterns","Algorithms","Agile","Scrum"]
  }
];

const PROJECTS = [
  {
    name: "HRMS — Human Resource Management System",
    link: "github.com/anurag-yagik/hrms",
    desc: "An 8-module enterprise HR platform covering employee records, payroll, attendance, leave, departments, roles, company structure, and audit logging — built to replace manual payroll processing with an automated, encrypted workflow engine.",
    impact: [{v:"500+",l:"APPROVALS/DAY"},{v:"40%",l:"FASTER PAYROLL"}],
    tags: ["Java 17","Spring Boot","Microservices","Spring Security","MySQL","JWT","AES-256","Docker"]
  },
  {
    name: "Arya Platform — Admin & Chat System",
    link: "github.com/anurag-yagik/arya-platform",
    desc: "Secure gRPC + TLS microservices powering hierarchy management and chat onboarding, with full end-to-end encryption via the Signal Protocol — built for organizations that can't compromise on message privacy.",
    impact: [{v:"2,000+",l:"ACTIVE USERS"},{v:"25%",l:"MORE THROUGHPUT"}],
    tags: ["Java","Spring Boot","gRPC + TLS","Signal Protocol","JWT","MySQL"]
  },
  {
    name: "Spring Boot Starter Kit (Open Source)",
    link: "github.com/anurag-yagik/spring-boot-starter-kit",
    desc: "A production-ready Spring Boot boilerplate with authentication, RBAC, Swagger-documented APIs, and Docker containerization baked in — published so other teams can skip the first two weeks of new-project setup.",
    impact: [{v:"90%+",l:"TEST COVERAGE"},{v:"OSS",l:"PUBLISHED"}],
    tags: ["Java 17","Spring Boot 3.x","JWT","JUnit 5","Docker","Maven","GitHub Actions"]
  }
];

const EDUCATION = [
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/></svg>`,
    title: "B.Tech — Computer Science Engineering",
    meta: "IK Gujral Punjab Technical University · 2019 – 2023",
    detail: "CGPA: 7.76 — core coursework in data structures, OOP, databases, and software engineering principles."
  },
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>`,
    title: "Senior Secondary (Class XII)",
    meta: "Bal Bharti Inter College, Orai, U.P. · 2018",
    detail: "Graduated with 64.8%, building the foundation that led into a computer science degree."
  }
];

const CERTS = [
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="6"/><path d="M9 14l-2 8 5-3 5 3-2-8"/></svg>`,
    title: "VMware Spring Professional",
    meta: "EDU-1202 · 2024",
    detail: "Spring Core, Boot, MVC, Security, Data, and Cloud."
  },
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z"/></svg>`,
    title: "AWS Certified Cloud Practitioner",
    meta: "CLF-C02 · 2024",
    detail: "EC2, S3, Lambda, IAM, VPC, RDS, and CloudFormation."
  },
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>`,
    title: "Java Masterclass + Microservices with Spring Boot",
    meta: "Udemy · 2024",
    detail: "Advanced microservices patterns and Spring Boot internals."
  },
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z"/></svg>`,
    title: "HackerRank Java Gold Badge",
    meta: "2023",
    detail: "Ranked in the top 15% of Java problem-solvers globally."
  }
];

const ACHIEVEMENTS = [
  {val:"150+",label:"LeetCode & HackerRank problems solved"},
  {val:"Top 15%",label:"Java Gold Badge, ranked globally"},
  {val:"90%+",label:"Test coverage on published open-source kit"},
  {val:"2",label:"Junior developers mentored to higher output"}
];
