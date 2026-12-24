import Home from "./components/home/Home"
import NavBar from "./components/navbar/NavBar"
import {useState} from 'react'
import Contacts from "./sections/contacts/Contacts"
import About from "./sections/about/About"
import Skills from "./sections/skills/Skills"
import Projects from "./sections/projects/Projects"
import Footer from "./components/footer/Footer"
function App() {

const [isDark,setIsDark]=useState(false)
const toggleTheme=()=>{
  setIsDark(!isDark)
}  
return (
    <div className={isDark? "bg-slate-900 flex flex-col flex-nowrap min-h-screen text-white":"bg-white min-h-screen flex flex-col flex-nowrap text-slate-900"}>
    <NavBar isDark={isDark} toggleTheme={toggleTheme}/>
    <Home isDark={isDark} />
    <About isDark={isDark} />
    <Skills isDark={isDark} />
    <Projects isDark={isDark} />
    <Contacts isDark={isDark} />
    <Footer/>
    </div>
  )
}

export default App


