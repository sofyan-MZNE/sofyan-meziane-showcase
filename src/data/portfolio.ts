// All portfolio content lives here, separate from the presentation components.

export const profile = {
  name: "Sofyan Meziane",
  title: "Cybersecurity & AI Engineering Student",
  location: "Béni Mellal, Morocco",
  headline: [
    "Building Secure Systems.",
    "Exploring Vulnerabilities.",
    "Engineering Intelligent Solutions.",
  ],
  description:
    "Focused on offensive security, penetration testing, cloud technologies, and AI-driven solutions. Constantly learning through practical labs, CTF competitions, and technical projects.",
  status: "Currently learning & building",
  email: "sofyanmeziane1@gmail.com",
  linkedin: "https://www.linkedin.com/in/sofyan-meziane/",
  github: "https://github.com/sofyan-MZNE",
  /** Set to the CV file URL once the document is provided. */
  cvUrl: null as string | null,
} as const;

export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "labs", label: "Labs" },
  { id: "ctf", label: "CTF" },
  { id: "certifications", label: "Certifications" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export const about = {
  paragraphs: [
    "I am a second-year engineering student in Cybersecurity and Artificial Intelligence at ENSA Béni Mellal. My interests focus primarily on offensive security, penetration testing, application security, and infrastructure protection.",
    "Through academic projects, practical laboratories, CTF competitions, and technical experimentation, I continuously develop my ability to identify vulnerabilities, understand attack surfaces, and strengthen system security.",
    "I also explore artificial intelligence and cloud technologies to build intelligent, scalable, and secure solutions.",
  ],
  panel: [
    {
      label: "Professional profile",
      value:
        "Aspiring penetration tester, actively building practical experience through labs, CTFs and projects.",
    },
    {
      label: "Academic background",
      value:
        "Engineering Cycle — Cybersecurity and Artificial Intelligence, ENSA Béni Mellal, Université Sultan Moulay Slimane.",
    },
    {
      label: "Current learning direction",
      value:
        "Penetration testing and application / infrastructure security, complemented by AI and cloud technologies.",
    },
  ],
  interests: [
    "Offensive security",
    "Penetration testing",
    "Vulnerability assessment",
    "Application security",
    "Cloud security",
    "Intelligent systems",
  ],
} as const;

export type SkillCategoryId = "languages" | "security" | "cloud" | "databases" | "dev-ai";

export const skillCategories: ReadonlyArray<{
  id: SkillCategoryId;
  label: string;
  note: string;
  skills: readonly string[];
}> = [
  {
    id: "languages",
    label: "Programming Languages",
    note: "Languages used across scripting, systems, web and data work.",
    skills: ["Python", "R", "C", "JavaScript", "HTML", "CSS", "SQL", "PL/SQL"],
  },
  {
    id: "security",
    label: "Cybersecurity",
    note: "Offensive security practice, tooling and identity infrastructure.",
    skills: [
      "Penetration Testing",
      "Web Application Security",
      "Kali Linux",
      "Burp Suite",
      "Nmap",
      "Wireshark",
      "Active Directory",
      "Group Policy (GPO)",
      "Keycloak / IAM",
      "Capture The Flag (CTF)",
      "Post-Quantum Cryptography (PQC)",
    ],
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    note: "Infrastructure, containers, delivery pipelines and service architecture.",
    skills: [
      "OpenStack (IaaS)",
      "AWS",
      "LocalStack",
      "Docker",
      "Git & GitHub",
      "CI/CD",
      "Microservices",
      "Spring Boot",
      "API Gateway",
      "Eureka",
    ],
  },
  {
    id: "databases",
    label: "Databases",
    note: "Relational and NoSQL data modeling and administration.",
    skills: ["PostgreSQL", "MongoDB", "Oracle", "PL/SQL", "DynamoDB"],
  },
  {
    id: "dev-ai",
    label: "Development & AI",
    note: "Full-stack development and applied machine intelligence.",
    skills: [
      "React",
      "Node.js",
      "REST APIs",
      "FastAPI",
      "TypeScript",
      "Natural Language Processing",
      "Machine Learning",
      "Deep Learning",
      "Agile Scrum / Taiga",
    ],
  },
];

export type ProjectVisualKind =
  | "vision"
  | "rag"
  | "audit"
  | "pqc"
  | "directory"
  | "cloud"
  | "microservices"
  | "campus"
  | "relational"
  | "document";

export type ProjectAccent = "cyan" | "violet" | "blue";

export interface Project {
  id: string;
  number: string;
  repository?: string;
  title: string;
  categories: readonly string[];
  visual: ProjectVisualKind;
  accent: ProjectAccent;
  summary: string;
  body: readonly string[];
  groups: ReadonlyArray<{ label: string; items: readonly string[] }>;
  stack: readonly string[];
}

const projectEntries: readonly Omit<Project, "number">[] = [
  {
    id: "driver-drowsiness",
    title: "Driver Drowsiness Detection System",
    categories: ["Computer Vision", "Artificial Intelligence"],
    visual: "vision",
    accent: "cyan",
    repository: "https://github.com/neriona-pixel/drowsiness-detection",
    summary:
      "A computer vision module that processes webcam frames to prepare eye images for a CNN and facial measurements for the decision module.",
    body: [
      "The module uses MediaPipe FaceLandmarker to locate the driver’s face and identify landmarks around the eyes and mouth in each webcam frame.",
      "If no face is detected, the module flags the face as absent and returns no eye or mouth measurements and no eye images for that frame.",
    ],
    groups: [
      {
        label: "Facial measurements",
        items: [
          "Eye Aspect Ratio (EAR) measures eye openness. The module averages the values for both eyes.",
          "Mouth Aspect Ratio (MAR) measures mouth opening, a possible sign of yawning.",
        ],
      },
      {
        label: "CNN input",
        items: [
          "Each eye region is cropped, converted to grayscale and resized to 64 × 64 pixels.",
          "If a crop extends outside the frame or is less than eight pixels wide, the module returns no image for that eye.",
        ],
      },
    ],
    stack: ["Python", "OpenCV", "MediaPipe", "NumPy"],
  },
  {
    id: "rag-chatbot",
    title: "Intelligent RAG-Based Chatbot",
    categories: ["Artificial Intelligence", "Full-Stack Development", "Security"],
    visual: "rag",
    accent: "cyan",
    summary:
      "An intelligent chatbot that answers questions about a company's products, services, and technical documentation.",
    body: [
      "Developed during an introductory internship at TITRANEG SARL, a company operating in the solar energy sector.",
      "Designed and implemented an intelligent chatbot that answers questions about the company's products, services, and technical documentation.",
    ],
    groups: [
      {
        label: "Architecture",
        items: [
          "Document processing and text extraction.",
          "Text chunking and preparation.",
          "Gemini Embedding 001 for vector representations.",
          "ChromaDB for vector storage and semantic retrieval.",
          "Gemini 3.1 Flash Lite for context-based answer generation.",
          "React and TypeScript frontend.",
          "FastAPI backend.",
          "PostgreSQL for users, conversations, and messages.",
        ],
      },
      {
        label: "Security implementation",
        items: [
          "JWT authentication.",
          "Password hashing with bcrypt.",
          "Role-based access control.",
          "User and administrator roles.",
          "Administrative dashboard for managing users, conversations, and the knowledge base.",
        ],
      },
    ],
    stack: [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "Gemini API",
      "ChromaDB",
      "PostgreSQL",
      "JWT",
      "bcrypt",
    ],
  },
  {
    id: "web-security-audit",
    title: "Web Application Security Audit & Penetration Testing",
    categories: ["Cybersecurity", "Offensive Security"],
    visual: "audit",
    accent: "violet",
    summary:
      "A security audit and penetration testing engagement conducted in a controlled web application testing environment.",
    body: [
      "Conducted a security audit and penetration testing engagement in a controlled web application testing environment.",
      "The objective was to identify security weaknesses, analyze their potential impact, document vulnerabilities, and implement appropriate remediation measures.",
    ],
    groups: [
      {
        label: "Activities",
        items: [
          "Security assessment based on OWASP Top 10:2021.",
          "HTTP request and response analysis.",
          "Authentication and authorization testing.",
          "Vulnerability identification and validation.",
          "Risk assessment and CVSS-based severity classification.",
          "Security remediation.",
          "Retesting and verification of implemented corrections.",
          "Technical documentation and reporting.",
        ],
      },
    ],
    stack: ["Burp Suite", "FFUF", "Postman", "Kali Linux"],
  },
  {
    id: "pqc-weakness-detection",
    title: "AI-Based Post-Quantum Cryptography Weakness Detection",
    categories: ["Artificial Intelligence", "Cybersecurity", "Research"],
    visual: "pqc",
    accent: "blue",
    summary:
      "An academic exploration of machine learning techniques for identifying potential weaknesses in post-quantum cryptographic algorithms.",
    body: [
      "Academic project focused on exploring the use of artificial intelligence and machine learning techniques to automatically identify potential weaknesses in post-quantum cryptographic algorithms.",
    ],
    groups: [],
    stack: ["Python", "Machine Learning", "Post-Quantum Cryptography"],
  },
  {
    id: "active-directory",
    title: "Active Directory Infrastructure",
    categories: ["Infrastructure Security", "System Administration"],
    visual: "directory",
    accent: "cyan",
    summary:
      "A Windows Server domain infrastructure with centralized identity management and security administration.",
    body: [
      "Designed and deployed a Windows Server domain infrastructure, including centralized identity management and security administration.",
    ],
    groups: [
      {
        label: "Components",
        items: [
          "Active Directory Domain Services (AD DS).",
          "Group Policy Objects (GPO).",
          "Exchange Server.",
          "Hyper-V.",
          "Remote Desktop Protocol (RDP).",
          "Centralized domain administration.",
        ],
      },
    ],
    stack: ["AD DS", "GPO", "Exchange Server", "Hyper-V", "RDP"],
  },
  {
    id: "cloud-access-governance",
    title: "Cloud Access Governance with AWS & LocalStack",
    categories: ["Cloud Security", "DevOps"],
    visual: "cloud",
    accent: "blue",
    summary:
      "A simulated AWS environment built locally to explore resource management, identity permissions, and access governance.",
    body: [
      "Designed a simulated AWS cloud environment locally using LocalStack to explore cloud resource management, identity permissions, and access governance.",
    ],
    groups: [
      {
        label: "Services and tools",
        items: [
          "AWS S3.",
          "AWS Lambda.",
          "DynamoDB.",
          "AWS IAM.",
          "LocalStack.",
          "AWS CLI.",
          "Python / boto3.",
        ],
      },
    ],
    stack: [
      "AWS S3",
      "AWS Lambda",
      "DynamoDB",
      "AWS IAM",
      "LocalStack",
      "AWS CLI",
      "Python / boto3",
    ],
  },
  {
    id: "incident-management",
    title: "IT Incident Management Platform",
    categories: ["Full-Stack Development", "IAM", "Microservices"],
    visual: "microservices",
    accent: "violet",
    summary:
      "A microservices-based application for managing IT incidents with centralized authentication and API-based communication.",
    body: [
      "Developed a microservices-based application for managing IT incidents, integrating centralized authentication and API-based communication.",
    ],
    groups: [
      {
        label: "Architecture",
        items: [
          "Spring Boot microservices.",
          "React frontend.",
          "Docker.",
          "Keycloak for identity and access management.",
          "API Gateway.",
          "Eureka service discovery.",
          "Centralized authentication.",
        ],
      },
    ],
    stack: ["Spring Boot", "React", "Docker", "Keycloak", "API Gateway", "Eureka"],
  },
  {
    id: "eco-campus",
    title: "Eco-Responsible Campus & AI",
    categories: ["Web Development", "Artificial Intelligence"],
    visual: "campus",
    accent: "cyan",
    summary:
      "An academic web application where students report environmental issues on campus and receive AI-assisted suggestions.",
    body: [
      "Developed an academic web application that enables students to report environmental issues on campus and receive AI-assisted suggestions.",
    ],
    groups: [],
    stack: ["React", "Node.js", "PostgreSQL", "AI integration", "Agile Scrum"],
  },
  {
    id: "internship-management",
    title: "Internship Management Platform",
    categories: ["Database Engineering", "Backend"],
    visual: "relational",
    accent: "blue",
    summary:
      "A relational database solution for internship management with advanced database features and decision-support dashboards.",
    body: [
      "Designed a relational database solution for internship management with advanced database features and decision-support dashboards.",
    ],
    groups: [],
    stack: [
      "Oracle",
      "PostgreSQL",
      "PL/SQL",
      "Triggers",
      "Stored procedures",
      "Views",
      "Roles",
      "Dashboards",
    ],
  },
  {
    id: "hospital-nosql",
    title: "NoSQL Hospital Management Database",
    categories: ["Database Engineering", "NoSQL"],
    visual: "document",
    accent: "violet",
    summary:
      "A MongoDB database for hospital-related information with attendance and activity statistics.",
    body: [
      "Designed a MongoDB database for managing hospital-related information, including patients, doctors, appointments, and medical records, with attendance and activity statistics.",
    ],
    groups: [],
    stack: ["MongoDB", "NoSQL", "Database modeling", "Aggregation and statistics"],
  },
];

export const projects: readonly Project[] = projectEntries.map((project, index) => ({
  ...project,
  number: String(index + 1).padStart(2, "0"),
}));

export const labs = {
  description:
    "I believe cybersecurity is learned through practice. I continuously improve my practical penetration testing skills through hands-on security challenges, web security laboratories, and technical problem-solving environments.",
  platforms: [
    {
      id: "thm",
      name: "TryHackMe",
      icon: "tryhackme",
      url: "https://tryhackme.com",
      text: "Hands-on cybersecurity learning and practical security exercises.",
    },
    {
      id: "htb",
      name: "Hack The Box",
      icon: "hackthebox",
      url: "https://www.hackthebox.com",
      text: "Practical penetration testing and infrastructure security challenges.",
    },
    {
      id: "otw",
      name: "OverTheWire",
      icon: null,
      url: "https://overthewire.org",
      text: "Linux fundamentals, command-line skills, and security-oriented challenges.",
    },
    {
      id: "ps",
      name: "PortSwigger Web Security Academy",
      icon: "portswigger",
      url: "https://portswigger.net/web-security",
      text: "Web application security laboratories and vulnerability testing exercises.",
    },
  ],
  areas: [
    "Web application security",
    "Reconnaissance and enumeration",
    "Linux fundamentals",
    "Network security",
    "Vulnerability analysis",
    "Authentication and access control",
    "Practical penetration testing methodology",
  ],
} as const;

export const ctf = {
  intro:
    "CTF competitions are an important part of my technical development. They sharpen analytical thinking, problem-solving, vulnerability investigation, and practical cybersecurity skills under real constraints.",
  online: [
    { name: "picoCTF · CyLab", logo: "/cylab.svg", url: "https://cylabacademy.org/" },
    { name: "Hackfury", logo: "/hackfury.png", url: "https://www.hackfury.com/" },
  ],
  inPerson: [
    {
      event: "CSIA CTF 2026",
      linkedinUrl: "https://lnkd.in/p/eBtMXdiF",
      team: "chyataa122",
      result: "6th place",
    },
    {
      event: "Matecc hackathon 2026",
      linkedinUrl: "https://lnkd.in/p/eK8RqRRs",
      team: "Umbra",
      result: "11th place",
    },
  ],
  develops: [
    "Analytical thinking",
    "Problem-solving",
    "Vulnerability investigation",
    "Practical cybersecurity skills",
  ],
} as const;

export const certifications = [
  {
    number: "01",
    title: "Cybersecurity Fundamentals",
    issuer: "IBM SkillsBuild",
    icon: "ibm",
    credlyUrl: "https://www.credly.com/badges/e578356a-6760-42a5-8bef-f0d42c28f5f5/public_url",
    recipient: "Sofyan Meziane",
  },
  {
    number: "02",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    icon: "cisco",
    credlyUrl: "https://www.credly.com/badges/7ae8091e-c538-4ec9-91a0-0349a379d99e/public_url",
    recipient: "Sofyan Meziane",
  },
] as const;

export const education = {
  degree: "Engineering Cycle — Cybersecurity and Artificial Intelligence",
  school: "ENSA Béni Mellal",
  university: "Université Sultan Moulay Slimane",
  country: "Morocco",
  focus: ["Cybersecurity", "Artificial Intelligence", "Cloud infrastructure"],
} as const;
