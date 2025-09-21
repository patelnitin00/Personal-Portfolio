import project1 from "../assets/projects/cloud-app.png";
import project2 from "../assets/projects/bookie-bits.png";
import project3 from "../assets/projects/ai-app.png";
import project4 from "../assets/projects/react-native-app.png";
import project5 from "../assets/projects/android-app.png";
import project6 from "../assets/projects/portfolio.png";
import project7 from "../assets/projects/learning.png";


export const HERO_CONTENT = `I am a Software Developer passionate about 
building scalable, cloud-native, and AI-powered applications. 
With hands-on experience in C#, ASP.NET (MVC, Core, Aspire), REST APIs, 
React, SQL, MongoDB and Azure, I have developed projects ranging from 
full-stack web apps to intelligent interview-prep tools powered by LLMs. 
My background in IT support and technical mentoring has sharpened my 
ability to solve problems, collaborate across teams, and deliver clean, 
testable code. I am driven to create solutions that are reliable, 
scalable, and make a real difference for both users and businesses.`;

export const ABOUT_TEXT = ``;

export const EXPERIENCES = [
  {
    year: "02/2024 - Present",
    role: "Professional Development and Skill Enhancement",
    company: "Self-Directed IT and Cloud Training (Azure)",
    description: `•	Completed 200+ hours of self-paced learned and achieved MS-900 and AZ-900 certifications, currently working toward Azure (AZ-104 and AZ-305) certification
•	Completed 8 months of Azure and Generative AI program, gained hands-on experience with Azure Solution Architect concepts, LLMs, and building scalable applications deployed to Azure Cloud
`,
    technologies: ["Azure", "GenAI", "Ollama"],
  },
  {
    year: "09/2023 - 01/2024",
    role: "Customer Service Representative",
    company: "Alight Solutions (Randstad), Remote",
    description: `•	Resolved 50+ daily client issues, including account access,  health benefits inquiries, and payroll, achieving 95% first-call resolution
•	Provided technical troubleshooting for login, password resets, and system navigation while  ensuring SLA compliance
•	Utilized CRM and ticketing tools to document, track, and escalate issues, ensuring SLA compliance  and cutting repeat tickets by 15%
`,
    technologies: ["Customer Service", "CRM", "Technical Troubleshooting", "SLA Compliance"],
  },
  {
    year: "06/2018 - 12/2022",
    role: "Customer Service Representative  | Operations and Staff Trainer",
    company: "Kitchen Food Fair, Brampton ON",
    description: `•	Delivered high-volume customer service to 200+ daily clients in a busy retail environment, ensuring  accurate POS transactions and smooth retail workflows
•	Trained and supervised 5+ staff on technical systems, cash handling, and service protocols,  shortening onboarding time by 25%
•	Improved customer retention by 10% through consistent service delivery and issue resolution
`,
    technologies: ["Customer Service", "POS", "Staff Onboarding", "Issue Resolution"],
  },
  {
    year: "09/2019 - 12/2019",
    role: "Learning Assistant",
    company: "Sheridan College, Brampton ON",
    description: `•	Mentored 200+ students in Java, web development, and SQL, assisting with debugging, error resolution, and coding practices
•	Designed and delivered technology education programs through demonstrations, lectures, and interactive discussions
•	Built a mock test website and organized practice exams to improve student learning outcomes and exam readiness
`,
    technologies: ["Java", "SQL", "HTML", "CSS", "JavaScript", "Linux"],
  },
  {
    year: "06/2015 - 07/2017",
    role: "Service Desk Technician",
    company: "Toyo Technical Services",
    description: `•	Provided Tier 1 support for desktops, laptops, and printers, resolving hardware and software issues  efficiently.
•	Assisted with email configuration, password resets, and login troubleshooting, lowering ticket  backlog by 20%.
•	Documented incidents and resolutions, enhancing the internal knowledge base and accelerating  resolution times by 15%.
`,
    technologies: ["Network Troubleshooting", "LAN/WAN", "TCP/IP", "DNS", "DHCP", "Hardware Troubleshooting", "Jira", "TeamViewer", "Remote Desktop", "Windows Server", "Firewall"],
  },
  {
    year: "09/2016 - 04/2017",
    role: "Web Developer Intern",
    company: "Information Technology Center",
    description: `•	Collaborated in Agile sprints to develop and maintain applications with PHP, Laravel and JavaScript
•	Redesigned application frontends using HTML, CSS, JavaScript, enhancing UX and reducing page load time by 20%
•	Debugged and tested cross-browser compatibility, ensuring consistent performance across multiple browsers
`,
    technologies: ["HTML", "CSS", "PHP", "SQL", "JavaScript", "Laravel"],
  },
];

export const PROJECTS = [
  {
    title: "E-Shop Catalog and Cart Microservices (ASP.NET Aspire, GenAI, Azure Container Apps)",
    image: project1,
    description:
      "Developed AI-Powered Distributed Architectures using .NET Aspire and GenAI to develop cloud-native microservices integrated with PostgreSQL, Redis, RabbitMQ, and Keycloak, enhanced with Ollama and Semantic Kernel for AI-driven intelligent recommendations",
    technologies: ["ASP.NET Aspire", "Azure Container Apps", "PostgreSQL", "Redis", "RabbitMQ", "Keycloak", "GenAI", "Ollama", "Semantic Kernel"],
  },
  {
    title: "Book Selling Website (ASP.NET Core, SQL Server)",
    image: project2,
    description:
      "Developed full-stack site with CRUD, Identity Framework, Repository Pattern, and payment gateway",
    technologies: ["ASP.NET Core", "MS SQL Server", "Identity Framework", "EF Core(ORM)", "Repository Pattern", "Stripe Payment", "BootStrap"],
  },
  {
    title: "Online Learning Portal (ASP.NET MVC, SQL Server)",
    image: project7,
    description:
      "Implemented N-tier architecture with course management, admin/user dashboards, and secure CRUD operations",
    technologies: ["ASP.NET MVC", "MS SQL Server", "N-tire Architecture", "Entity Framework", "Triggers", "ViewData", "ViewBag", "TempData", "Bootstrap"],
  },
   {
    title: "AI-Powered Interview Preparation App (MERN stack and Gemini API)",
    image: project3,
    description:
      "Developed a full-stack application using MERN (MongoDB, Express.js, React.js, Node.js) integrated with Gemini API to generate intelligent Q&A for personalized interview practice",
    technologies: ["MongoDB", "Express.js", "React", "Node.js", "Gemini API", "Tailwind CSS"],
  },
   {
    title: "Personal Portfolio Website",
    image: project6,
    description:
      "Designed and deployed an interactive, responsive developer portfolio featuring smooth animations, optimized performance, and mobile-first UI.",
    technologies: ["React", "Tailwind CSS", "Framer Motion", "Vercel"],
  },
   {
    title: "E-commerce Mobile App (React-Native, Firebase, Stripe): ",
    image: project4,
    description:
      "Built cross-platform app for iOS/Android supporting payments, user auth, and inventory tracking.",
    technologies: ["React-Native", "BootStrap", "Firebase", "Stripe"],
  },
  {
    title: "Fitness Tracking App (Kotlin, Room DB)",
    image: project5,
    description:
      "Built Android Fitness Tracking App with BMI calculator, step counter, and daily activity tracking.",
    technologies: ["Kotlin", "Room DB", "Material-UI"],
  },
];

export const CONTACT = {
  address: "Canada",
  phoneNo: "111-111-1111",
  email: "nitinpatel2421@gmail.com",
};
