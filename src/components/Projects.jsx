import { useState } from "react";
import "../stile/Projects.css";
import factoryimage from "../assets/Screenshot-home.png";
import resturantimg from "../assets/restaurantImg.png";
import backendimg from "../assets/backend.jpg";
import blacklion from "../assets/Screenshot 2025-06-01 163602.png";
import glasses from "../assets/glasses.png";
import ecommerce from "../assets/ecommerce.png";
import {
  FaEye,
  FaCode,
  FaReact,
  FaLaravel,
  FaPhp,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaBootstrap,
} from "react-icons/fa";
import { SiMysql, SiJquery, SiTailwindcss, SiRedis } from "react-icons/si";

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const projects = [
    {
      id: 1,
      title: "Clothing Factory System",
      description:
        "A complete management system for a clothing factory with Laravel and Blade templates.",
      image: factoryimage,
      category: ["fullstack", "laravel", "backend"],
      technologies: ["Laravel", "Blade", "MySQL", "Bootstrap"],
      liveUrl: "#",
      codeUrl: "https://github.com/AymanEbaid/black-lion-laravel-blade-",
    },
    {
      id: 2,
      title: "Restaurant Management System",
      description:
        "A complete restaurant website with menu, booking system, user and admin roles. Backend with Laravel API and frontend with React.",
      image: resturantimg,
      category: ["frontend", "react"],
      technologies: ["React", "Bootstrap", "CSS3", "API"],
      liveUrl: "#",
      codeUrl: "https://github.com/AymanEbaid/resturant-react",
    },
    {
      id: 3,
      title: "Complete API System",
      description:
        "A secure and fast API system with advanced authentication, permission management, and performance optimization.",
      image: backendimg,
      category: ["backend", "laravel"],
      technologies: ["Laravel", "Sanctum", "MySQL", "REST API"],
      liveUrl: "#",
      codeUrl: "https://github.com/AymanEbaid/resturant-api",
    },
    {
      id: 4,
      title: "E-commerce Store (Vanilla JS)",
      description:
        "An interactive online store built with HTML, CSS, and JavaScript only (no frameworks). Features include product browsing, category and price filtering, search functionality, and a shopping cart using LocalStorage.",
      image: blacklion,
      category: ["frontend"],
      technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
      codeUrl: "https://github.com/AymanEbaid/-",
    },
    {
      id: 5,
      title: "Restaurant  System",
      description:
        "A full blogging platform with content management, comments, and user system.",
      image: resturantimg,

      category: ["fullstack", "react", "laravel" ,"backend"],
      technologies: ["Laravel", "React", "MySQL", "Tailwind"],
      liveUrl: "#",
      codeUrl: "https://github.com/AymanEbaid/resturant-api",
    },

    {
      id: 6,
      title: "Optica Eyewear Store",
      description:
        "A modern, responsive eyewear store website built with HTML, CSS, and JavaScript. Users can browse products, filter by category, and explore top brands.",
      image: glasses,
      category: ["frontend"],
      technologies: ["HTML", "CSS", "JavaScript"],
      codeUrl: "https://github.com/AymanEbaid/glasses-website",
    },
    {
      id: 7,
      title: "Store Web Application for Furniture",
      description:
        "A responsive e-commerce platform for browsing and purchasing furniture items.",
      image: ecommerce ,
      category: ["frontend", "react"],
      technologies: ["React", "Vite", "ESLint", "HTML", "CSS"],
      liveUrl: "https://github.com/AymanEbaid/Store-Project",
      codeUrl: "https://github.com/AymanEbaid/Store-Project",
    },
  ];

  const filters = [
    { key: "all", label: "All" },
    { key: "frontend", label: "Frontend" },
    { key: "backend", label: "Backend" },
    { key: "fullstack", label: "Full Stack" },
    { key: "laravel", label: "Laravel" },
    { key: "react", label: "React" },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category.includes(activeFilter));

  const getTechIcon = (tech) => {
    switch (tech) {
      case "React":
        return <FaReact />;
      case "Laravel":
        return <FaLaravel />;
      case "PHP":
        return <FaPhp />;
      case "HTML5":
        return <FaHtml5 />;
      case "CSS3":
        return <FaCss3Alt />;
      case "JavaScript":
        return <FaJs />;
      case "Bootstrap":
        return <FaBootstrap />;
      case "MySQL":
        return <SiMysql />;
      case "JWT":
        return <FaCode />;
      case "Redis":
        return <SiRedis />;
      case "Tailwind":
        return <SiTailwindcss />;
      default:
        return <FaCode />;
    }
  };

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="projects-header">
          <h2>My Projects</h2>
          <p>
            Here are some of the projects I've developed using the latest
            technologies
          </p>
        </div>

        <div className="projects-filter">
          {filters.map((filter) => (
            <button
              key={filter.key}
              className={`filter-btn ${
                activeFilter === filter.key ? "active" : ""
              }`}
              onClick={() => setActiveFilter(filter.key)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className="project-card">
              <span className="project-category">
                {project.category.includes("fullstack")
                  ? "Full Stack"
                  : project.category.includes("frontend")
                  ? "Frontend"
                  : "Backend"}
              </span>

              <div className="project-img">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <div className="project-actions">
                    <a
                      href={project.codeUrl}
                      className="project-btn"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaCode />
                    </a>
                  </div>
                </div>
              </div>

              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>

                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {getTechIcon(tech)}
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{``}</style>
    </section>
  );
};

export default Projects;
