import { CVData } from "./types";
import { v4 as uuidv4 } from "uuid";

export const defaultData: CVData = {
  basicInfo: {
    name: "John Doe",
    role: "Software Developer",
    location: "San Francisco, CA",
    email: "john.doe@example.com",
    website: "www.example.com",
    phone: "+1 123 456 7890",
    github: "github.com/johndoe",
    linkedin: "linkedin.com/in/johndoe",
    photo:
      "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iaXNvLTg4NTktMSI/Pg0KPCEtLSBVcGxvYWRlZCB0bzogU1ZHIFJlcG8sIHd3dy5zdmdyZXBvLmNvbSwgR2VuZXJhdG9yOiBTVkcgUmVwbyBNaXhlciBUb29scyAtLT4NCjxzdmcgaGVpZ2h0PSI4MDBweCIgd2lkdGg9IjgwMHB4IiB2ZXJzaW9uPSIxLjEiIGlkPSJDYXBhXzEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIA0KCSB2aWV3Qm94PSIwIDAgNDgwIDQ4MCIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+DQo8Zz4NCgk8Zz4NCgkJPGNpcmNsZSBzdHlsZT0iZmlsbDojQjhCQUMwOyIgY3g9IjI0MCIgY3k9IjI0MCIgcj0iMjQwIi8+DQoJPC9nPg0KCTxnPg0KCQk8Zz4NCgkJCTxwYXRoIHN0eWxlPSJmaWxsOiNGRkZGRkY7IiBkPSJNMjQwLDM2MC4wN2MtMjcuOTQ0LDAtNTMuMjk3LTExLjk5MS03Mi4wMDMtMzEuMzcyYy0wLjAxNCwxMS42MTUtMC40MzYsMjguMzc5LTMuNTE2LDQwLjYxMQ0KCQkJCWMyLjAyLDEuMjM1LDMuNTg4LDMuMjYyLDMuODk0LDUuNzg0YzMuOTkyLDMyLjQ4NCwzNC43ODEsNTYuOTc3LDcxLjYyNSw1Ni45NzdjMzYuODM2LDAsNjcuNjI1LTI0LjQ5Niw3MS42MjUtNTYuOTc3DQoJCQkJYzAuMzEtMi41MjUsMS44NDQtNC41NDksMy44OTUtNS43OGMtMy4wOC0xMi4yMzMtMy41MDMtMjguOTk5LTMuNTE3LTQwLjYxNUMyOTMuMjk3LDM0OC4wNzksMjY3Ljk0NCwzNjAuMDcsMjQwLDM2MC4wN3oiLz4NCgkJPC9nPg0KCTwvZz4NCgk8Zz4NCgkJPGc+DQoJCQk8cGF0aCBzdHlsZT0iZmlsbDojRDdEQkUwOyIgZD0iTTMxMC40NCwzMzAuMTc0Yy0xOC41NDksMTguNDc3LTQzLjI0MiwyOS44OTYtNzAuNDQsMjkuODk2DQoJCQkJYy0yNy45NDQsMC01My4yOTctMTEuOTkxLTcyLjAwMy0zMS4zNzJjLTAuMDE0LDExLjYxNS0wLjQzNiwyOC4zNzktMy41MTYsNDAuNjExYzIuMDIsMS4yMzUsMy41ODgsMy4yNjIsMy44OTQsNS43ODQNCgkJCQljMS43NjUsMTQuMzU5LDguNzc4LDI3LjE0NCwxOS4yMjMsMzYuOTU0QzIzNS43NjYsNDA1LjI2NSwyOTAuNDM3LDM1Ny43MDIsMzEwLjQ0LDMzMC4xNzR6Ii8+DQoJCTwvZz4NCgk8L2c+DQoJPGc+DQoJCTxnPg0KCQkJPHBhdGggc3R5bGU9ImZpbGw6I0ZGRkZGRjsiIGQ9Ik0zMTIsMTYwLjA3SDE3NmMtMjIuMDU1LDAtNDAsMTcuOTQ1LTQwLDQwdjQ4YzAsNjEuNzU4LDQ2LjY1NiwxMTIsMTA0LDExMnMxMDQtNTAuMjQyLDEwNC0xMTINCgkJCQl2LTU2QzM0NCwxNzQuNDI2LDMyOS42NDgsMTYwLjA3LDMxMiwxNjAuMDd6Ii8+DQoJCTwvZz4NCgk8L2c+DQoJPGc+DQoJCTxnPg0KCQkJPHBhdGggc3R5bGU9ImZpbGw6IzVDNTQ2QTsiIGQ9Ik0yOTYsNzIuMDdIMTkyYy0xNS4wNDcsMC0yNy42OTUsMTAuNDM4LTMxLjEwMiwyNC40NDlDMTMzLjM1OSwxMDAuMDIsMTEyLDEyMy41OTgsMTEyLDE1Mi4wN3Y0MA0KCQkJCWMwLDIwLjYxNyw4Ljc1MiwzOS44NTEsMjQsNTMuNTJ2LTQ1LjUyYzAtMjIuMDU1LDE3Ljk0NS00MCw0MC00MGgxMzZjMTcuNjQ4LDAsMzIsMTQuMzU1LDMyLDMydjUzLjUxMQ0KCQkJCWMxNS4yNTEtMTMuNjY3LDI0LTMyLjg5OSwyNC01My41MTF2LTQ4QzM2OCwxMDQuMzcxLDMzNS43MDMsNzIuMDcsMjk2LDcyLjA3eiIvPg0KCQk8L2c+DQoJPC9nPg0KCTxnPg0KCQk8cGF0aCBzdHlsZT0iZmlsbDojNUM1NDZBOyIgZD0iTTYxLjYzMiw0MDAuNTQ0QzEwNS41NjIsNDQ5LjMxOSwxNjkuMTkxLDQ4MCwyNDAsNDgwczEzNC40MzgtMzAuNjgxLDE3OC4zNjgtNzkuNDU2DQoJCQljLTcuNjYtMTAuMzU2LTE4LjQ2Mi0xOC43Ny0zMi4zNTItMjIuNjU5Yy0wLjMyLTAuMDktMC42NDEtMC4xNi0wLjk2OS0wLjIwN2wtNjMuODU5LTkuNTgyYy0wLjM5MS0wLjA1OS0xLjIyNy0wLjA5LTEuNjI1LTAuMDkNCgkJCWMtNC4wMzksMC03LjQ0NSwzLjAxMi03LjkzOCw3LjAyM2MtNCwzMi40OC0zNC43ODksNTYuOTc3LTcxLjYyNSw1Ni45NzdjLTM2Ljg0NCwwLTY3LjYzMy0yNC40OTItNzEuNjI1LTU2Ljk3Nw0KCQkJYy0wLjUtNC4xMjktNC4yMTktNy4yMzQtOC4xNDEtNy4wMmMtMC40NjktMC4wMjctMC45MywwLjAxMi0xLjQyMiwwLjA4NmwtNjMuODU5LDkuNTgyYy0wLjMyOCwwLjA0Ny0wLjY0OCwwLjExNy0wLjk2OSwwLjIwNw0KCQkJQzgwLjA5NCwzODEuNzc1LDY5LjI5MiwzOTAuMTg4LDYxLjYzMiw0MDAuNTQ0eiIvPg0KCTwvZz4NCjwvZz4NCjwvc3ZnPg==",
  },
  summary: {
    content:
      "Experienced software professional with a strong background in developing scalable applications and maintaining IT infrastructure. Skilled in multiple programming languages, frameworks, and cloud technologies. Adept at problem-solving, collaboration, and delivering high-quality solutions.",
  },
  experiences: [
    {
      id: uuidv4(),
      role: "Software Developer",
      company: "Tech Solutions",
      startDate: "2021-01-01",
      endDate: "",
      current: true,
      achievements: [
        "Developed and maintained web and mobile applications for clients across various industries.",
        "Implemented REST APIs and database integrations to support business operations.",
        "Collaborated with cross-functional teams to design software solutions.",
      ],
    },
    {
      id: uuidv4(),
      role: "Junior Software Developer",
      company: "Tech Innovations",
      startDate: "2018-06-01",
      endDate: "2020-12-31",
      current: false,
      achievements: [
        "Developed and maintained web applications using JavaScript, React, and Node.js.",
        "Assisted in implementing RESTful APIs and integrating databases.",
        "Collaborated with team members on bug fixes, feature development, and code reviews.",
      ],
    },
  ],
  education: [
    {
      id: uuidv4(),
      degree: "Bachelor of Science in Computer Science",
      institute: "Example University",
      location: "City, Country",
      startDate: "2014-09-01",
      endDate: "2018-05-01",
      current: false,
    },
  ],
  skills: [
    {
      id: uuidv4(),
      title: "Frontend Development",
      details: "React, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS",
    },
    {
      id: uuidv4(),
      title: "Backend Development",
      details: "Node.js, Express.js, PHP, Python, SQL",
    },
    {
      id: uuidv4(),
      title: "UI/UX Design",
      details: "Figma, Adobe XD, Wireframing, Prototyping",
    },
    {
      id: uuidv4(),
      title: "Databases",
      details: "MySQL, PostgreSQL, MongoDB, SQLite",
    },
    {
      id: uuidv4(),
      title: "Cloud/DevOps",
      details: "AWS, Docker, Firebase, Vercel",
    },
  ],
  projects: [
    {
      id: uuidv4(),
      name: "Project Alpha",
      company: "Tech Solutions",
      details: [
        "Developed a web application to manage internal workflows.",
        "Integrated cloud storage and real-time collaboration features.",
        "Enhanced user experience through responsive design.",
      ],
    },
    {
      id: uuidv4(),
      name: "Project Beta",
      company: "Tech Solutions",
      details: [
        "Built a mobile application for client engagement.",
        "Implemented push notifications and offline functionality.",
        "Ensured data security and seamless synchronization.",
      ],
    },
  ],
  activeTemplate: "basic",
  sectionConfig: {
    visibility: {
      basicInfo: true,
      summary: true,
      experiences: true,
      education: true,
      skills: true,
      projects: true,
    },
    titles: {
      summary: "Summary",
      experiences: "Experience",
      education: "Education",
      skills: "Skills",
      projects: "Projects",
    },
    order: ["summary", "experiences", "education", "skills", "projects"],
  },
};
