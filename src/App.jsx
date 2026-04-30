
import {Footer}  from "./components/Footer"
import Navbar from "./components/Navbar"
import About from "./sections/About"
import Contact from "./sections/Contact"
import Experience from "./sections/Experience"
import Hero from "./sections/Hero"
import Projects from "./sections/Projects"

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
     <Navbar/>
     <Hero/>
     <About/>
     <Projects/>
     <Experience/>
     <Contact/>
     <Footer/>
    </div>
  )
}
export default App
