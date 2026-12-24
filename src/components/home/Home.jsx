
import React from 'react'
import bekamProfile from '../../assets/profile/bekamProf.jpg'
import { motion } from 'motion/react'
import { Contact,Download} from 'lucide-react'
import { Typewriter } from 'react-simple-typewriter'

function Home() {
  return (
    <section id='home' className='flex flex-col flex-nowrap w-full overflow-hidden scroll-mt-24'>

      {/* Introduction and Profile */}
      <div className='flex flex-col md:flex-row w-full items-center gap-8 md:gap-6 px-5 py-8 md:px-8 lg:px-12 lg:py-12 justify-around'>

        {/* Introduction Part */}
        <div className='w-full md:w-1/2 text-center md:text-left'>

          <h2 className='font-bold mx-2 text-3xl sm:text-4xl lg:text-5xl'>
            Bekam Bayizar
          </h2>

          <h2 className="text-xl sm:text-2xl lg:text-3xl capitalize font-bold text-yellow-700 mt-3 min-h-[3rem]">
            <Typewriter
              words={[
                'MERN Full Stack Developer',
                'Software Engineer',
                'Creative Developer',
                'Problem Solver',
                'Founder of 3Bx'
              ]}
              loop={true}
              cursor
              cursorStyle="|"
              typeSpeed={80}
              deleteSpeed={40}
              delaySpeed={1500}
            />
          </h2>

          <p className='text-base sm:text-lg lg:text-xl font-serif mx-2 mt-5 leading-7 lg:leading-8'>
            Hi There I am <span className='text-center font-serif text-lg sm:text-xl font-bold'>
              Bekam Bayizar
            </span> Who Solves
            the Problem or Give the Solution Using Different Stack and Feel Free to work with
            me anyhow what expected from you is "Saying Hi and Dude I have this Problem in my ... please do this" and I am Happy to do that and work kind of you
          </p>

        </div>

        {/* Profile Image */}
        <div className='w-full md:w-1/2 flex justify-center items-center'>

          <motion.img
            src={bekamProfile}
            className='w-56 h-56 sm:w-72 sm:h-72 md:w-72 md:h-80 lg:w-96 lg:h-96 object-cover rounded-2xl shadow-lg'
            initial={{ opacity: 0, x: 80 }}
            transition={{ duration: .8, delay: .4 }}
            animate={{ opacity: 1, x: 0 }}
            alt="This is Me My photo (Bekam Bayizar)"
          />

        </div>

      </div>

      {/* CV and Contact Buttons */}
      <div className='text-center flex flex-col sm:flex-row gap-4 sm:gap-6 px-5 py-6 items-center justify-center'>

        {/* CV Button */}
        <div className='w-full sm:w-auto'>

          <a
            href="/bekam-bayizar-cv.pdf"
            download="bekam-bayizar-cv.pdf"
            className='w-full sm:w-auto justify-center text-center bg-yellow-400 rounded-xl hover:scale-105 transition-transform p-3 sm:p-4 text-xl sm:text-2xl lg:text-3xl capitalize font-bold font-serif cursor-pointer border-2 border-yellow-600 flex items-center gap-2'
          >
           <Download/> Download CV
          </a>

        </div>

        {/* Contact Button */}
        <div className='w-full  sm:w-auto'>

{/* THis is contact link ነዉ */}
          <a
   href="#contacts"
   className='w-full sm:w-auto justify-center text-center bg-yellow-400 rounded-xl hover:scale-105 transition-transform p-3 sm:p-4 text-xl sm:text-2xl lg:text-3xl capitalize font-bold font-serif cursor-pointer border-2 border-yellow-600 flex items-center gap-2'
  >
  <Contact size={25} />
  Contact Me
    </a>

        </div>

      </div>

    </section>
  )
}

export default Home
