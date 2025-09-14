import "./App.css";
import About from "./components/About";
import Certificates from "./components/Certificates";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);
  return (
    <>
      <div className="header">
        <Navbar />
        <Hero />
      </div>
      <About />
      <Certificates />
      <Skills />
      <Projects />
      <Contact />
    </>
  );
}

export default App;
