import profileImg from "../assets/aboutimg.png";
import {
  FaReact,
  FaLaravel,
  FaDownload,
  FaEnvelope,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaBootstrap,
  FaPhp,
} from "react-icons/fa";
import { SiJquery, SiMysql } from "react-icons/si";

const About = () => {
  return (
<div 
  id="about" 
  data-aos="fade-up" 
  className="d-flex flex-column justify-content-center align-items-center min-vh-100 abouts"
>
  <h2 className="fw-bold mb-4 text-center text-white" data-aos="fade-up">
    About Me
  </h2>

  {/* البوكس */}
  <section className="container py-5 about text-white">
    <div className="row align-items-center">
      {/* Profile Image */}
      <div className="col-md-5 text-center mb-4 mb-md-0">
        <img
          src={profileImg}
          alt="Ayman Mohamed"
          className="img-fluid rounded-4 shadow"
          style={{ maxHeight: "400px", objectFit: "cover" }}
        />
      </div>

      {/* Content */}
      <div className="col-md-7">
        <p className="lead">
          I'm <span className="fw-bold ">Ayman Mohamed </span>, a passionate{" "}
          <span className="fw-bold ">Full Stack Developer</span> specialized
          in building modern, scalable, and user-friendly web applications.
        </p>

        <p>
          I hold a{" "}
          <span className="fw-bold">
            Bachelor's Degree in Computer Science & Management Information
            Systems
          </span>{" "}
          from Alexandria University with a{" "}
          <span className="fw-bold">Good</span> grade, along with a{" "}
          <span className="fw-bold">Full Stack Diploma (220 hours)</span>{" "}
          with an excellent grade of <span className="fw-bold">95%</span>.
          The diploma covered modern web development technologies including
          HTML, CSS, JavaScript, React.js, PHP, Laravel, and MySQL.
        </p>

        {/* Skills */}
        <h5 className="fw-bold mt-4 mb-3">Technical Skills</h5>
        <div className="d-flex flex-wrap gap-3 mt-3 mb-3 fs-4 skill-icons">
          <FaHtml5 className="skill-icon html" title="HTML" />
          <FaCss3Alt className="skill-icon css" title="CSS" />
          <FaJs className="skill-icon js" title="JavaScript" />
          <FaBootstrap className="skill-icon bootstrap" title="Bootstrap" />
          <SiJquery className="skill-icon jquery" title="jQuery" />
          <FaReact className="skill-icon react" title="React.js" />
          <FaPhp className="skill-icon php" title="PHP" />
          <SiMysql className="skill-icon mysql" title="MySQL" />
          <FaLaravel className="skill-icon laravel" title="Laravel" />
        </div>

        {/* Buttons */}
        <div className="mt-4 d-flex gap-3 flex-wrap-wrap">
          <a
            href="/CV-Ayman-Mohamed.pdf"
            download
            className="btn btn-primary d-flex align-items-center gap-2"
          >
            <FaDownload /> Download CV
          </a>
          <a
            target="blank"
            href="mailto:ayman.mohamed.ebaid@gmail.com"
            className="btn btn-outline-primary d-flex align-items-center gap-2"
          >
            <FaEnvelope /> Contact Me
          </a>
        </div>
      </div>
    </div>
  </section>
</div>


  );
};

export default About;
