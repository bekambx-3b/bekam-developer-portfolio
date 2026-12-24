
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaPython,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiFastapi,
  SiPostman,
  SiVite,
  SiMysql,
  SiTypescript,
} from "react-icons/si";

export const skillCategories = [
  {
    id: 1,
    title: "Frontend Development",
    description: "Building responsive and interactive user interfaces.",
    skills: [
      { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
      { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
      { name: "JavaScript", icon: FaJs, color: "#F7DF1E" },
      { name: "React.js", icon: FaReact, color: "#61DAFB" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Vite", icon: SiVite, color: "#646CFF" },
    ],
  },

  {
    id: 2,
    title: "Backend Development",
    description: "Developing APIs and server-side applications using these stacks.",
    skills: [
      { name: "Node.js", icon: FaNodeJs, color: "#339933" },
      { name: "Express.js", icon: SiExpress, color: "#444444" },
      { name: "Python", icon: FaPython, color: "#3776AB" },
      { name: "FastAPI", icon: SiFastapi, color: "#009688" },
    ],
  },

  {
    id: 3,
    title: "Database Management",
    description: "Working with data storage and database systems.",
    skills: [
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
    ],
  },

  {
    id: 4,
    title: "Tools & Technologies",
    description: "Tools I use to build, test and manage projects.",
    skills: [
      { name: "Git", icon: FaGitAlt, color: "#F05032" },
      { name: "GitHub", icon: FaGithub, color: "#181717" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
    ],
  },
];
