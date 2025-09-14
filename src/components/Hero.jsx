import React, { useEffect, useState } from "react";
import { Typewriter } from "react-simple-typewriter";
import profileImg from "../assets/aymanimage.png";
const Hero = () => {
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    setTimeout(() => setFadeIn(true), 100);
  }, []);

  return (
    <section
      id="home"
      className="hero-section"
    >

      <div
        className={`hero-content ${fadeIn ? "fade-in" : ""}`}
      >
        <h1 className="hero-title">Hi, I'm Ayman Mohamed</h1>
        <h3 className="hero-subtitle">
          <Typewriter
            words={["Front-End Developer", "React Developer", "Full Stack Developer"]}
            loop={Infinity}
            cursor
            cursorStyle="|"
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={1000}
          />
        </h3>

        <div className="hero-buttons">
          <a href="#projects" className="hero-btn">View Projects</a>
          <a href="/public/CV-Ayman-Mohamed.pdf" download className="hero-btn hero-btn-secondary">
            Download CV
          </a>
        </div>
      </div>
      <div className="heroimg">
<img src={profileImg} alt="Ayman Mohamed" />
      </div>
    </section>
  );
};

export default Hero;
