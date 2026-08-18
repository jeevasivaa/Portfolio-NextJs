import { Icons } from "@/components/icons";
import { HomeIcon, Mail, MapPin, CodeXml, FolderKanban, Trophy, PencilLine } from "lucide-react";

export const DATA = {
  name: "Jeeva S",
  initials: "JS",
  url: "https://jeevasivaa.github.io",
  location: "Namakkal / Thanjavur, Tamil Nadu",
  locationLink: "https://maps.google.com/?q=Namakkal,Tamil+Nadu",
  description:
    "B.E. CSE student at MKCE — building backend systems, REST APIs & IoT solutions. Hackathon winner, open to internships.",
  summary:
    "I'm a second-year Computer Science student at M. Kumarasamy College of Engineering with a passion for **backend development** and **system-level programming**. My work spans **Flask REST APIs**, **database design with SQLite, MySQL & PostgreSQL**, and **embedded IoT firmware on ESP32** — from hackathon sprints to real internship deliverables. I've won 1st place at STACKX 2026 and RIF A1 2026 hackathons, and interned at AerixNova Technologies and MoviCloud Labs. I love going deep — whether debugging OS scheduling algorithms in C, designing database schemas, or wiring up a MOSFET.",
  avatarUrl: "/jeeva.jpg",

  skills: {
    "Languages":      ["Python", "C", "HTML5", "CSS3", "JavaScript"],
    "Backend":        ["Flask", "REST APIs", "Jinja2", "Werkzeug", "ShadCN UI"],
    "Databases":      ["SQLite", "MySQL", "PostgreSQL", "DBMS"],
    "Tools":          ["Git", "GitHub", "Linux", "Postman", "VS Code", "Trello", "WEKA"],
    "Embedded & IoT": ["ESP32", "SG90 Servo", "2N7000 MOSFET", "Reed Switch", "Firmware C"],
    "Core Concepts":  ["Data Structures", "OOP", "Operating Systems", "CPU Scheduling", "DBMS"],
    "Soft Skills":    ["Communication", "Problem Solving", "Adaptability", "Time Management", "Leadership"],
  },

  navbar: [
    { href: "/",              icon: HomeIcon,      label: "Home" },
    { href: "/#skills",       icon: CodeXml,       label: "Skills" },
    { href: "/#projects",     icon: FolderKanban,  label: "Projects" },
    { href: "/#achievements", icon: Trophy,        label: "Achievements" },
    { href: "/#blogs",        icon: PencilLine,    label: "Writings" },
  ],

  about: [
    { icon: <Mail className="p-1" />,   value: "jeevasiva2k6@gmail.com" },
    { icon: <MapPin className="p-1" />, value: "Namakkal, Tamil Nadu" },
  ],

  contact: {
    email: "jeevasiva2k6@gmail.com",
    tel: "+918838509447",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/jeevasivaa",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/jeevasivaa",
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:jeevasiva2k6@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  work: [
    {
      company: "MoviCloud Labs Pvt. Ltd.",
      href: "#",
      badges: ["Full Stack"],
      location: "Remote",
      title: "Full Stack Developer Intern",
      logoUrl: "/movicloud.webp",
      start: "Mar 2026",
      end: "Jun 2026",
      description:
        "Contributed to the development and maintenance of web application features. Worked with frontend and backend technologies to implement business requirements. Collaborated with the development team to debug issues, test functionality, and improve application performance.",
    },
    {
      company: "AerixNova Technologies Pvt. Ltd.",
      href: "#",
      badges: ["Full Stack"],
      location: "Remote",
      title: "Full Stack Developer Intern",
      logoUrl: "/aerixnova.jpg",
      start: "Jun 2025",
      end: "Jul 2025",
      description:
        "Developed a responsive dashboard interface using ShadCN UI with secure authentication workflow, shipped to production. Integrated PostgreSQL database and tested all backend REST APIs end-to-end using Postman, catching and fixing 12+ issues before release. Improved frontend-backend interaction patterns and reduced redundant API calls.",
    },
  ],

  education: [
    {
      school: "M. Kumarasamy College of Engineering, Karur",
      href: "https://mkce.ac.in",
      degree: "B.E. Computer Science & Engineering · CGPA: 7.1 / 10",
      logoUrl: "/mkce.jpg",
      start: "Sep 2023",
      end: "May 2027",
    },
    {
      school: "Little Angels Matric Hr. Secondary School, Namakkal",
      href: "#",
      degree: "Higher Secondary Certificate (Class XII) · 78.6%",
      logoUrl: "/littleangels.jpg",
      start: "Jun 2021",
      end: "Apr 2023",
    },
  ],

  projects: [
    {
      title: "Smart Security Tag System",
      href: "https://github.com/jeevasivaa/smart-security-tag",
      dates: "Feb 2026 – Jun 2026",
      active: true,
      description:
        "Prototype retail theft detection using ESP32 firmware, MOSFET power gating, reed switch triggers, and real-time Flask REST alerts. Decoupled command queue keeps firmware and server cleanly separated.",
      technologies: ["C", "Flask", "ESP32", "SQLite", "IoT", "REST API"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/jeevasivaa/smart-security-tag",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Retail Chain Inventory Tracker",
      href: "https://github.com/jeevasivaa/Retail-Chain-inventory-Tracker",
      dates: "Jul 2025 – Dec 2025",
      active: true,
      description:
        "Flask-powered multi-outlet stock system with Werkzeug auth, Jinja2 dynamic UI, and full CRUD for products and suppliers. SQLite schema designed for fast queries across multiple store locations.",
      technologies: ["Python", "Flask", "SQLite", "Jinja2", "Werkzeug"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/jeevasivaa/Retail-Chain-inventory-Tracker",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Sports Tournament Management System",
      href: "https://github.com/jeevasivaa/sports_tournament_management_system",
      dates: "Jan 2025 – May 2025",
      active: true,
      description:
        "Flask application managing teams, match scheduling, and tournament progression. Includes auth, real-time Jinja2 rendering, and a relational schema tracking fixtures and results end-to-end.",
      technologies: ["Python", "Flask", "MySQL", "Jinja2"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/jeevasivaa/sports_tournament_management_system",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Smart Ambulance System",
      href: "https://github.com/jeevasivaa/Smart-ambulance-system",
      dates: "Hackathon · Feb 2026",
      active: true,
      description:
        "AI-powered ambulance routing with IoT sensor integration, real-time location tracking, and automated traffic signal override logic. Won 1st Prize at RIF A1 Hackathon 2026 for intelligent emergency response automation.",
      technologies: ["IoT", "AI", "Embedded", "Python", "Flask"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/jeevasivaa/Smart-ambulance-system",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Basic Registration Form",
      href: "https://github.com/jeevasivaa/basic-regisrtation-form",
      dates: "2024",
      active: true,
      description:
        "Clean, responsive registration form UI built with semantic HTML and modern CSS. Demonstrates input grouping, validation states, and layout adaptability across screen sizes.",
      technologies: ["HTML5", "CSS3", "Responsive Design"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/jeevasivaa/basic-regisrtation-form",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Event Invitation Site",
      href: "https://github.com/jeevasivaa/eventwebpage",
      dates: "2024",
      active: true,
      description:
        "Event invitation web page presenting event details, RSVP flow, and invitation content in an organised visual format optimised for all screen sizes.",
      technologies: ["HTML5", "CSS3", "SQL"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/jeevasivaa/eventwebpage",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
  ],

  achievements: [
    {
      title: "1st Place — STACKX 2026 Hackathon",
      org: "Dept. of AI, M. Kumarasamy College of Engineering",
      year: "February 2026",
    },
    {
      title: "1st Prize — RIF A1 Hackathon 2026",
      org: "Smart Ambulance System · IoT + AI + Embedded",
      year: "February 2026",
    },
    {
      title: "3rd Prize — Technical Quiz",
      org: "Google Developer Student Clubs (GDSC), MKCE",
      year: "January 2026",
    },
    {
      title: "3rd Place — Hack Nova @ GenCraft'25",
      org: "M. Kumarasamy College of Engineering",
      year: "October 2025",
    },
  ],

  certifications: [
    {
      name: "ServiceNow Certified System Administrator (CSA)",
      by: "ServiceNow / Credly",
      badge: "✓ Certified",
      link: "https://www.credly.com/badges/0c0e74dd-95c7-4daf-a920-35b3868c5f4d",
    },
    {
      name: "Introduction to Generative AI",
      by: "Google Cloud — Coursera",
      badge: "✓ Jun 2025",
      link: "",
    },
    {
      name: "Python Development & Data Science",
      by: "Udemy",
      badge: "✓ Sep 2025",
      link: "",
    },
    {
      name: "Human Computer Interaction",
      by: "NPTEL",
      badge: "✓ Completed",
      link: "",
    },
    {
      name: "Industry 4.0 & Internet of Things",
      by: "NPTEL",
      badge: "✓ Score: 81% · Dec 2025",
      link: "",
    },
  ],

  // kept for type compatibility
  blogs: [
    {
      title: "My Juspay SDE Interview Experience",
      href: "https://medium.com/@jeevasivaa/my-juspay-sde-interview-experience-1a71d67cf2a0",
      dates: "2026",
      active: true,
      description:
        "A candid walkthrough of my Juspay SDE interview process — the rounds, the questions, the preparation strategy, and key takeaways for anyone aiming at product-based companies.",
      technologies: ["System Design", "DSA", "Problem Solving"],
      links: [
        {
          type: "Read on Medium",
          href: "https://medium.com/@jeevasivaa/my-juspay-sde-interview-experience-1a71d67cf2a0",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
  ],
  hackathons: [],
} as const;
