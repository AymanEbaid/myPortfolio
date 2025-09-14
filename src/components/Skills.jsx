import React, { useEffect } from "react";
import "../stile/slkils.css";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaPhp,
  FaLaravel,
  FaDatabase,
  FaCode,
  FaServer,
  FaMobileAlt,
  FaPuzzlePiece,
  FaLanguage,
  FaUsers,
  FaGitAlt,
  FaGithub,
  FaNpm,
  FaTerminal,
  FaFigma,
  FaCloud,
  FaCodeBranch,
} from "react-icons/fa";

const Skills = () => {
  useEffect(() => {
    const progressBars = document.querySelectorAll(".progress");
    progressBars.forEach((bar) => {
      const width = bar.style.width;
      bar.style.width = "0";
      setTimeout(() => {
        bar.style.width = width;
      }, 500);
    });
  }, []);

  return (
    <div id="skills" data-aos="fade-up" className="skils">
      <div className="skills-header  " data-aos="fade-up">
        <h2>Technical Skills</h2>
        <p>
          I have experience with a wide range of modern web development
          technologies and tools.
        </p>
        <div className="animated-border">wellcome</div>
      </div>
      <section className="skills-container">
        <div className="skills-grid">
          {/* Frontend Skills */}
          <div className="skill-card">
            <div className="card-header">
              <div className="card-icon">
                <FaCode />
              </div>
              <h3 className="card-title">Frontend Development</h3>
            </div>

            <SkillItem name="HTML5" icon={<FaHtml5 />} percentage="95%" />
            <SkillItem name="CSS3" icon={<FaCss3Alt />} percentage="90%" />
            <SkillItem name="JavaScript" icon={<FaJs />} percentage="85%" />
            <SkillItem name="React.js" icon={<FaReact />} percentage="80%" />
            <SkillItem
              name="Bootstrap"
              icon={<FaBootstrap />}
              percentage="88%"
            />
          </div>

          {/* Backend Skills */}
          <div className="skill-card">
            <div className="card-header">
              <div className="card-icon">
                <FaServer />
              </div>
              <h3 className="card-title">Backend Development</h3>
            </div>

            <SkillItem name="PHP" icon={<FaPhp />} percentage="90%" />
            <SkillItem name="Laravel" icon={<FaLaravel />} percentage="85%" />
            <SkillItem name="MySQL" icon={<FaDatabase />} percentage="87%" />
            <SkillItem name="RESTful APIs" icon={<FaCode />} percentage="82%" />
          </div>

          {/* Other Skills */}
          <div className="skill-card">
            <div className="card-header">
              <div className="card-icon">
                <FaPuzzlePiece />
              </div>
              <h3 className="card-title">Other Skills</h3>
            </div>

            <SkillItem
              name="Responsive Design"
              icon={<FaMobileAlt />}
              percentage="92%"
            />
            <SkillItem
              name="Problem Solving"
              icon={<FaPuzzlePiece />}
              percentage="88%"
            />
            <SkillItem
              name="English Language"
              icon={<FaLanguage />}
              percentage="75%"
            />
            <SkillItem name="Teamwork" icon={<FaUsers />} percentage="85%" />

            <div className="certificate-badge">
              Full Stack Diploma - Grade: 95%
            </div>
          </div>
        </div>
      </section>
      {/* Tools Section */}
      <div className="tools-section">
        <div className="tools-header">
          <h3>Tools & Technologies</h3>
          <p>The main tools and technologies I use in my projects</p>
        </div>

        <div className="tools-grid">
          <ToolItem name="Git" icon={<FaGitAlt />} />
          <ToolItem name="GitHub" icon={<FaGithub />} />
          <ToolItem name="NPM" icon={<FaNpm />} />
          <ToolItem name="Command Line" icon={<FaTerminal />} />
          <ToolItem name="Figma" icon={<FaFigma />} />
          <ToolItem name="jQuery" icon={<FaCodeBranch />} />
          <ToolItem name="OOP" icon={<FaCode />} />
          <ToolItem name="APIs" icon={<FaCloud />} />
        </div>
      </div>
    </div>
  );
};

const SkillItem = ({ name, icon, percentage }) => (
  <div className="skill-item">
    <div className="skill-info">
      <div className="skill-name">
        {icon} {name}
      </div>
      <div className="skill-percentage">{percentage}</div>
    </div>
    <div className="progress-bar">
      <div className="progress" style={{ width: percentage }}></div>
    </div>
  </div>
);

const ToolItem = ({ name, icon }) => (
  <div className="tool-item">
    {icon}
    <span>{name}</span>
  </div>
);

export default Skills;
