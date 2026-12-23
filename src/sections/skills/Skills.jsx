
import { motion } from "motion/react";
import { ArrowUpRight, Code2 } from "lucide-react";
import { skillCategories } from "../data/skills";

function Skills() {
  return (
    <section
      id="skills"
      className="bg-white py-24 px-5 sm:px-8 lg:px-16"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600">
            <Code2 size={16} />
            My Technical Skills
          </span>

          <h2 className="mt-6 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Technologies I use to{" "}
            <span className="text-blue-600">
              build ideas.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-gray-500 sm:text-lg">
            A collection of technologies and tools I use
            to design, develop, and build practical
            digital solutions.
          </p>
        </motion.div>

        {/* Skills Categories */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">

          {skillCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: index * 0.12,
              }}
              className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/50 sm:p-8"
            >
              {/* Category Header */}
              <div className="mb-7 flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {category.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    {category.description}
                  </p>
                </div>

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
                  <ArrowUpRight size={20} />
                </div>
              </div>

              {/* Technology Cards */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {category.skills.map((skill, skillIndex) => {
                  const Icon = skill.icon;

                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.3,
                        delay: skillIndex * 0.05,
                      }}
                      whileHover={{ y: -4 }}
                      className="flex flex-col items-center justify-center gap-3 rounded-xl border border-gray-100 bg-gray-50/70 px-3 py-5 transition-colors duration-300 hover:border-blue-200 hover:bg-blue-50/60"
                    >
                      <Icon
                        size={30}
                        style={{ color: skill.color }}
                      />

                      <span className="text-center text-sm font-semibold text-gray-700">
                        {skill.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>

              {/* Category Footer */}
              <div className="mt-6 border-t border-gray-100 pt-4">
                <span className="text-xs font-medium text-gray-400">
                  {category.skills.length} Technologies
                </span>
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
          className="mt-14 text-center"
        >
          <p className="text-sm text-gray-500 sm:text-base">
            Always learning, improving, and exploring
            new technologies.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default Skills;
