import React from 'react'
import bekamProfile from '../../assets/profile/bekamProf.jpg'
import {useState} from 'react'
import {motion} from 'motion/react'
import {Contact} from 'lucide-react'
import {Typewriter} from 'react-simple-typewriter'
function Home() {

  return (
    <div className=' flex flex-col flex-nowrap'>
<div className='flex w-full  items-center gap-6 m-3 justify-around'>

    {/* The introduction part which is name and profile */}
    <div>
<h2 className='font-bold mx-2 text-3xl backdrop-blur-red'>Bekam Bayizar</h2>
<h2 className="text-2xl capitalize font-bold text-yellow-700">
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
<p className='text-lg font-serif mx-2'>Hi There I am  <span className=' text-center font-serif text-xl font-bold'>Bekam Bayizar</span>  Who Solves 
the Problem or Give the Solution Using Different Stack and Feel Free to work with
 me anyhow what expected from you is "Saying Hi and Dude I have this Problem in my ... please do this"  and I am Happy to do that and work kind of you</p>    
</div>

{/* My Portfolio Photo is Here */}
<div>
    <motion.img src={bekamProfile} className='text-center text-unwrap rounded-2xl m-3' initial={{opacity:0 ,x:80}} transition={{duration:.8,delay:.4}} animate={{opacity:1,x:0}} alt="This is Me My photo (Bekam Bayizar)" />
</div>
</div>
{/* The CV and the Contact Part */}
<div className='text-center flex gap-6 m-6 items-center justify-center'>
<div>
    {/* The CV Part */}
<a href="/bekam-bayizar-cv.pdf" download="bekam-bayizar-cv.pdf"  className='text-center bg-yellow-400 rounded-xl hover:scale-102 p-2 text-3xl  capitalize font-bold font-serif  cursor-pointer border-2 border-yellow-600 flex items-center gap-2'>
Download CV
</a>
</div >
<div >
    <button  className='text-center bg-yellow-400 rounded-xl hover:scale-102 p-2 text-3xl  capitalize font-bold font-serif  cursor-pointer border-2 border-yellow-600 flex items-center gap-2 text-red-700'><Contact size={30} className='text-center hover:text-green-700 text-green-600'/>Contact Me</button>

</div>
</div>
    </div>
  )
}

export default Home