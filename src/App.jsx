import Home from "./components/home/Home"
import NavBar from "./components/navbar/NavBar"
import {useState} from 'react'
import Contacts from "./sections/contacts/Contacts"
function App() {

const [isDark,setIsDark]=useState(false)
const toggleTheme=()=>{
  setIsDark(!isDark)
}  
return (
    <div className={isDark? "bg-slate-900 flex flex-col flex-nowrap min-h-screen text-white":"bg-white min-h-screen flex flex-col flex-nowrap text-slate-900"}>
    <NavBar isDark={isDark} toggleTheme={toggleTheme}/>
    <Home/>
    <Contacts/>

    </div>
  )
}

export default App


