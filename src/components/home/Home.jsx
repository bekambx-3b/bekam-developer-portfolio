
import bekamProfile from "../../assets/profile/bekamProf.jpg";
import { motion } from "motion/react";
import { Contact, Download } from "lucide-react";
import { Typewriter } from "react-simple-typewriter";

function Home({ isDark }) {
  return (
    <section
      id="home"
      className={`w-full overflow-hidden scroll-mt-24 font-serif transition-colors duration-300 ${
        isDark ? "bg-slate-900 text-white" : "bg-slate-50 text-slate-800"
      }`}
    >
      {/* Introduction and Profile */}
      <div className="flex w-full flex-col items-center justify-around gap-10 px-5 py-12 md:flex-row md:gap-6 md:px-8 lg:px-12 lg:py-16">

        {/* Introduction Part */}
        <motion.div
          className="w-full text-center md:w-1/2 md:text-left"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="mb-3 text-lg font-semibold text-yellow-600 dark:text-yellow-400">
            Hello, welcome to my portfolio!
          </p>

          <h1 className="mx-2 text-3xl font-bold sm:text-4xl lg:text-5xl">
            Bekam Bayizar
          </h1>

          {/* Animated Professional Titles */}
          <h2 className="mt-4 min-h-[3rem] text-xl font-bold capitalize text-yellow-700 dark:text-yellow-400 sm:text-2xl lg:text-3xl">
            <Typewriter
              words={[
                "MERN Stack Developer",
                "Software Engineer",
                "Creative Developer",
                "Problem Solver",
                "Founder of 3Bx",
              ]}
              loop={true}
              cursor
              cursorStyle="|"
              typeSpeed={80}
              deleteSpeed={40}
              delaySpeed={1500}
            />
          </h2>

          {/* Introduction Text */}
          <p
            className={`mx-2 mt-6 text-base leading-8 sm:text-lg lg:text-xl ${
              isDark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            Hi, I'm{" "}
            <span className="font-bold text-blue-600 dark:text-blue-400">
              Bekam Bayizar
            </span>
            . I'm a developer who enjoys solving real-world problems
            through technology and building practical digital solutions.

            I believe every great project starts with a conversation.
            Whether you have an idea, a technical challenge, or a
            project that needs to be brought to life, I'm always
            interested in exploring how I can help turn it into reality.

            Let's connect, discuss your ideas, and build something
            meaningful together.
          </p>
        </motion.div>

        {/* Profile Image */}
        <div className="flex w-full items-center justify-center md:w-1/2">

          <motion.img
            src={bekamProfile}
            alt="Portrait of Bekam Bayizar"
            className="h-56 w-56 rounded-2xl border-4 border-yellow-400 object-cover shadow-xl sm:h-72 sm:w-72 md:h-80 md:w-80 lg:h-96 lg:w-96"
            initial={{ opacity: 0, x: 500, rotate: 5 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{
              duration: 1.2,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
          />

        </div>
      </div>

      {/* CV and Contact Buttons */}
      <div className="flex flex-col items-center justify-center gap-4 px-5 py-6 sm:flex-row sm:gap-6">

        {/* Download CV */}
        <a
          href="/bekam-bayizar-cv.pdf"
          download="bekam-bayizar-cv.pdf"
          className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-yellow-600 bg-yellow-400 p-3 text-lg font-bold capitalize text-slate-900 shadow-md transition-transform duration-300 hover:scale-105 sm:w-auto sm:p-4 sm:text-xl"
        >
          <Download size={22} />
          Download CV
        </a>

        {/* Contact Me */}
        <a
          href="#contacts"
          className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-yellow-600 bg-yellow-400 p-3 text-lg font-bold capitalize text-slate-900 shadow-md transition-transform duration-300 hover:scale-105 sm:w-auto sm:p-4 sm:text-xl"
        >
          <Contact size={22} />
          Contact Me
        </a>

      </div>
    </section>
  );
}

export default Home;
