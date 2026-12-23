import brandImage from '../../assets/brandImage/brandImage.jpg'
import {Sun,Moon} from 'lucide-react'
function NavBar({isDark,toggleTheme}) {

  return (
    <div className='text-center w-full flex sticky  justify-between top-0 pr-2 backdrop-blur-md   items-center  bg-slate-800 my-3 text-white capitalize font-serif p-2 bounded-xl '>
{/* the branding image section */}
<div className='text-center flex items-center flex-col '>
    {/* The Brand Icon  */}
    <div><img src={brandImage} className='text-sm w-10' alt="This is my Brand Image on the first" /></div>
    <div className='text-sm'><p className='text-yellow-500 text-lg'>Dev Bekam B.</p>
</div>
</div>
{/* The Sections */}
<div>
    {/* the NavBar Sections example about ,contacts ... */}
    <ul className='text-center flex gap-4'>
        <a href="" className='text-lg hover:underline  hover:scale-102  cursor-pointer'>Home</a>
        <a href=""  className='text-lg hover:underline  hover:scale-102  cursor-pointer'>Projects</a>
        <a href=""  className='text-lg hover:underline  hover:scale-102  cursor-pointer'>About</a>
        <a href=""  className='text-lg hover:underline  hover:scale-102  cursor-pointer'>Contacts</a>
        <a href=""  className='text-lg hover:underline  hover:scale-102  cursor-pointer'>Skills</a>
    </ul>
</div>
{/* the #3 section the Hire me section */}
<div className='text-center flex gap-2 '>
    {/* Hire me section */}
    <button className='text-center rounded-xl bg-blue-800 text-white font-bold p-1 text-red-600  border-2 border-blue-800 cursor-pointer scale-102 hover:underline gap-2 flex text-lg'>Hire Me</button>
   <button className='text-center text-4xl r-4 sticky top-4  cursor-pointer' onClick={toggleTheme}>{isDark?  <Sun className='text-center font-bold text-yellow-600 text-4xl hover:scale-102 '/>:<Moon className='text-center  text-4xl hover:scale-102 font-bold text-yellow-600 fill-yellow-600'/>}</button>
</div>

</div>
  )
}

export default NavBar