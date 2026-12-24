
function About({ isDark }) {
  return (
    <section
      id="about"
      className={`w-full scroll-mt-24 px-4 py-16 font-serif transition-colors duration-300 sm:px-8 md:py-20 ${
        isDark
          ? "bg-slate-900 text-white"
          : "bg-slate-50 text-slate-800"
      }`}
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-center">
        
        {/* Section Heading */}
        <h2 className="mb-8 text-center text-3xl font-bold">
          Who Am I?
          <span className="ml-2 text-green-500">?</span>
        </h2>

        {/* About Content */}
        <div
          className={`w-full rounded-2xl border p-6 shadow-lg transition-colors duration-300 sm:p-8 md:p-10 ${
            isDark
              ? "border-slate-700 bg-slate-800"
              : "border-slate-200 bg-white"
          }`}
        >
          <h3 className="mb-4 text-center text-xl font-bold sm:text-2xl">
            It's a strange question to ask, isn't it?
          </h3>

          <p className="mb-6 text-center text-base font-semibold leading-7 text-green-600 dark:text-green-400">
            But to answer that question, let me share what I'm currently
            working on, what I've learned, and what I've built so far.
          </p>

          <p
            className={`text-justify text-base leading-8 sm:text-lg ${
              isDark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            I'm{" "}
            <span className="font-bold text-blue-600 dark:text-blue-400">
              Bekam Bayizar
            </span>
            , a fourth-year Software Engineering student at Wachemo
            University, specializing in web and system development.
            I have been building my development experience through
            hands-on projects, problem-solving, and continuous learning.

            My journey has focused on developing practical skills,
            understanding how systems work, and turning ideas into
            useful digital solutions.

            I'm also the founder of{" "}
            <span className="font-bold text-green-600 dark:text-green-400">
              3Bx
            </span>
            , an ambitious company vision I started developing at the
            age of 19. It represents my long-term goal of building
            meaningful technology products and creating solutions
            that make a difference.
          </p>

          {/* Personal Philosophy */}
          <div
            className={`mt-8 rounded-xl border-l-4 border-green-500 p-5 ${
              isDark ? "bg-slate-900" : "bg-green-50"
            }`}
          >
            <h4 className="mb-3 text-lg font-bold">
              My Philosophy
            </h4>

            <p className="text-base font-semibold italic leading-8 text-green-600 dark:text-green-400 sm:text-lg">
              "I work for my growth, and I bring that same level of
              care to every project — from our first conversation
              to the final delivery."
            </p>
          </div>

          <p
            className={`mt-6 text-center text-sm ${
              isDark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            Thank you for taking the time to know me.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
