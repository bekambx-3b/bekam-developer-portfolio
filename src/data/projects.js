
import edubridgeImage from "../assets/projects/edubrifge-learning-platform.png";
import edilmakeup from "../assets/projects/edil-makeup.png";
import wachemoImage from "../assets/projects/wachemo-registeration-form.png";
import bekamdevvlog from "../assets/projects/bekam-dev-log.png";
import pytrackexpense from "../assets/projects/pytrack-Expense.png";

export const projects = [

  {
    id: 1,
    title: "EduBridge",
    category: "Learning Platform",

    description:
      "A digital learning platform designed to connect students with useful educational resources.",

    image: edubridgeImage,

    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
    ],

    githubUrl:
      "https://github.com/bekambx-3b/edubridge-learning-platform",

    liveUrl: "",

    featured: true,
  },

  // The second One project
  {
    id: 2,
    title: "Edil Beauty salon",
    category: "Learning Website",

    description:
      "A website or landing page that shows the bussiness contacts and location to access easily the shop ",

    image: edilmakeup,

    technologies: [
      "JavaScript",
      "Tailwind Css",
      "HTML"
    ],

    githubUrl:
      "https://github.com/bekambx-3b/Edil_Make_up-and-product_Service.git",

    liveUrl: "https://edil-make-up-and-product-service.vercel.app/",

    featured: true,
  },

  // The Third one 
  {
    id: 3,
    title: "Wachemo Student Registration",
    category: "Registration System",

    description:
      "A student registration interface designed to simplify the university registration experience.",

    image: wachemoImage,

    technologies: [
      "React",
      "Tailwind CSS",
      "JavaScript",
    ],

    githubUrl:
      "https://github.com/bekambx-3b/wachemo-student-registration.git",

    liveUrl: "",

    featured: true,
  },
// The Fourth one
  {
    id: 4,
    title: "Bekamdev Vlog",
    category: "Blog",

    description:
      "A small personal developer journal where you record what you learned or built each day.",

    image: bekamdevvlog,

    technologies: [
      "React",
      "Tailwind CSS",
      "JavaScript",
    ],

    githubUrl:
      "https://github.com/bekambx-3b/bekam-devlog.git",

    liveUrl: "https://bekam-devlog.vercel.app/",

    featured: true,
  },

  // The Fifth one 
  {
    id: 5,
    title: "pytrack-expense-tracker",
    category: "Learning Website",

    description:
      "A command-line Python application for recording, managing, and analyzing daily expenses using CSV file storage.",

    image:pytrackexpense,

    technologies: [
      "Python"
    ],

    githubUrl:
      "https://github.com/bekambx-3b/pytrack-expense-tracker.git",

    liveUrl: "",

    featured: true,
  },

];

