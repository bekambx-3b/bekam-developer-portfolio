
import { motion } from "motion/react";
import { ArrowUpRight, Github, ExternalLink, Code2 } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "EduBridge",
    category: "Learning Platform",
    description:
      "A digital learning platform designed to connect students with useful educational resources.",
    technologies: ["React", "Node.js", "MongoDB"],
    github: "https://github.com/bekambx-3b",
    demo: "#",
  },
  {
    id: 2,
    title: "CineScope",
    category: "Web Application",
    description:
      "A movie discovery project built to explore modern frontend development and interactive experiences.",
    technologies: ["React", "CSS", "JavaScript"],
    github: "https://github.com/bekambx-3b",
    demo: "#",
  },
  {
    id: 3,
    title: "Wachemo Registration",
    category: "Registration System",
    description:
      "A student registration interface designed to simplify the registration experience.",
    technologies: ["React", "Tailwind CSS"],
    github: "https://github.com/bekambx-3b",
    demo: "#",
  },
];

function Projects({ isDark }) {

  const headingColor = isDark
    ? "text-white"
    : "text-slate-900";

  const paragraphColor = isDark
    ? "text-slate-300"
    : "text-slate-600";

  const cardColor = isDark
    ? "bg-slate-800 border-slate-700"
    : "bg-white border-gray-200";

  const cardHeading = isDark
    ? "text-white"
    : "text-slate-900";

  return (
    <section
      id="projects"
      className={`px-5 py-24 font-serif transition-colors duration-500 sm:px-8 lg:px-16 ${
        isDark ? "bg-slate-900" : "bg-slate-50"
      }`}
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span className="inline-flex items-center gap-2 rounded-xl bg-yellow-500 px-4 py-2 text-sm font-bold text-slate-900 sm:text-lg">
            <Code2 size={21} />
            My Projects
          </span>

          <h2 className={`mt-6 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl ${headingColor}`}>
            Turning Ideas Into{" "}
            <span className="text-blue-500">
              Reality.
            </span>
          </h2>

          <p className={`mt-5 max-w-2xl text-base leading-7 sm:text-lg ${paragraphColor}`}>
            Explore some of my development projects,
            where I apply technology, creativity, and
            problem-solving to build practical digital solutions.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">

          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: index * 0.12,
              }}
              whileHover={{ y: -7 }}
              className={`group overflow-hidden rounded-2xl border shadow-sm transition-all duration-300 hover:border-blue-500 hover:shadow-xl ${
                cardColor
              }`}
            >

              {/* Project Visual */}
              <div className={`relative flex h-48 items-center justify-center overflow-hidden ${
                isDark ? "bg-slate-700" : "bg-blue-50"
              }`}>
                <Code2
                  size={75}
                  className={`transition duration-500 group-hover:scale-125 ${
                    isDark ? "text-yellow-400" : "text-blue-600"
                  }`}
                />

                <span className="absolute right-4 top-4 rounded-full bg-yellow-400 px-3 py-1 text-xs font-bold text-slate-900">
                  0{project.id}
                </span>
              </div>

              {/* Project Details */}
              <div className="p-6 sm:p-7">

                <span className="text-sm font-semibold text-yellow-600">
                  {project.category}
                </span>

                <h3 className={`mt-3 text-2xl font-bold ${cardHeading}`}>
                  {project.title}
                </h3>

                <p className={`mt-4 text-sm leading-7 ${paragraphColor}`}>
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className={`rounded-lg px-3 py-2 text-xs font-semibold ${
                        isDark
                          ? "bg-slate-700 text-blue-300"
                          : "bg-blue-50 text-blue-700"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className={`mt-7 flex items-center justify-between border-t pt-5 ${
                  isDark ? "border-slate-700" : "border-gray-100"
                }`}>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className={`flex items-center gap-2 text-sm font-bold transition hover:text-blue-500 ${cardHeading}`}
                  >
                    <Github size={19} />
                    GitHub
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm font-bold text-blue-500 transition hover:text-yellow-500"
                  >
                    Live Demo
                    <ExternalLink size={17} />
                  </a>

                </div>

              </div>
            </motion.div>
          ))}

        </div>

        {/* Bottom Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 text-center"
        >
          <p className={`text-sm sm:text-base ${paragraphColor}`}>
            Every project is another opportunity to learn,
            improve, and create something meaningful.
          </p>

          <a
            href="https://github.com/bekambx-3b"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-bold text-white transition hover:-translate-y-1 hover:bg-blue-700"
          >
            Explore My GitHub
            <ArrowUpRight size={19} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}

export default Projects;
