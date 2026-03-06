import Navbar from "./Components/Navbar"
import ProjectsSection from "./Components/ProjectsSection"
import About from "./Components/About"
import Contact from "./Components/Contact"
import Hero from "./Components/Hero"


import './App.css'

function App() {


  return (

    <div>
      <Navbar />

      <div style={{ paddingTop: "70px" }}>
        <Hero/>
        <About/>
      <ProjectsSection/>
      <Contact/>

      </div>

    </div>
  )
}

export default App
