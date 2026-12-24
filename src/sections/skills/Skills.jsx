
import { motion } from "motion/react";
import { ArrowUpRight, Code2 } from "lucide-react";
import { skillCategories } from "../../data/skills";

function Skills({ isDark }) {
  return (
    <section
      id="skills"
      className={`w-full scroll-mt-24 px-5 py-20 transition-colors duration-300 sm:px-8 lg:px-16 ${
        isDark ? "bg-slate-900 text-white" : "bg-slate-50 text-slate-800"
      }`}
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="inline-flex items-center gap-2 rounded-xl bg-yellow-600 px-4 py-2 text-sm font-semibold text-white shadow-sm sm:text-base">
            <Code2 size={22} />
            My Technical Skills
          </span>

          <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Technologies I use to{" "}
            <span className="text-blue-600 dark:text-blue-400">
              build ideas.
            </span>
          </h2>

          <p
            className={`mt-5 max-w-2xl text-base leading-7 sm:text-lg ${
              isDark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            A collection of technologies and tools I use
            to design, develop, and build practical
            digital solutions.
          </p>
        </motion.div>

        {/* Skills Categories */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">

          {skillCategories.map((category, index) => {
            // Keep the special hover effect for these three categories
            const isCoreCategory = [
              "frontend",
              "backend",
              "database",
            ].some((name) =>
              category.title.toLowerCase().includes(name)
            );

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
                className={`group rounded-2xl border p-6 shadow-sm transition-all duration-300 sm:p-8 ${
                  isDark
                    ? "border-slate-700 bg-slate-800"
                    : "border-slate-200 bg-white"
                } ${
                  isCoreCategory
                    ? isDark
                      ? "hover:-translate-y-1 hover:border-blue-400 hover:shadow-xl hover:shadow-blue-900/20"
                      : "hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/50"
                    : ""
                }`}
              >
                {/* Category Header */}
                <div className="mb-7 flex items-start justify-between gap-3">
                  <div>
                    <h3
                      className={`text-2xl font-bold ${
                        isDark ? "text-red-400" : "text-red-700"
                      }`}
                    >
                      {category.title}
                    </h3>

                    <p
                      className={`mt-2 text-sm leading-6 ${
                        isDark ? "text-slate-400" : "text-slate-600"
                      }`}
                    >
                      {category.description}
                    </p>
                  </div>

                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                      isDark
                        ? "bg-slate-700 text-yellow-400"
                        : "bg-blue-50 text-yellow-600"
                    } ${
                      isCoreCategory
                        ? "group-hover:bg-yellow-500 group-hover:text-white"
                        : ""
                    }`}
                  >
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
                        whileHover={
                          isCoreCategory ? { y: -4 } : {}
                        }
                        className={`flex flex-col items-center justify-center gap-3 rounded-xl border px-3 py-5 transition-all duration-300 ${
                          isDark
                            ? "border-slate-700 bg-slate-700/50"
                            : "border-slate-100 bg-blue-50/70"
                        } ${
                          isCoreCategory
                            ? isDark
                              ? "hover:border-blue-400 hover:bg-slate-600"
                              : "hover:border-blue-200 hover:bg-blue-200"
                            : ""
                        }`}
                      >
                        <Icon
                          size={30}
                          style={{ color: skill.color }}
                        />

                        <span
                          className={`text-center text-sm font-semibold ${
                            isDark ? "text-slate-200" : "text-gray-700"
                          }`}
                        >
                          {skill.name}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Category Footer */}
                <div
                  className={`mt-6 border-t pt-4 ${
                    isDark ? "border-slate-700" : "border-gray-100"
                  }`}
                >
                  <span
                    className={`text-xs font-medium ${
                      isDark ? "text-slate-400" : "text-gray-400"
                    }`}
                  >
                    {category.skills.length} Technologies
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 text-center"
        >
          <p
            className={`text-sm sm:text-base ${
              isDark ? "text-slate-400" : "text-slate-600"
            }`}
          >
            Always learning, improving, and exploring
            new technologies.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default Skills;
