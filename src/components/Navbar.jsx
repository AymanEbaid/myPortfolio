import React, { useState, useEffect } from "react";
import { FaLinkedin, FaGithub, FaWhatsapp, FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // إغلاق القائمة عند النقر على رابط
  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <nav className={`navbar fixed-top ${scrolled ? "navbar-scrolled" : ""}`}>
        <div className="navbar-container">
          <a className="navbar-brand" href="#">
            <span className="brand-highlight">Div</span> Ayman
          </a>

          <ul className="navbar-links">
            {["Home", "About","Certificates", "Skills" , "Projects", "Contact"].map((item) => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`} className="nav-link">
                  {item}
                </a>
              </li>
            ))}
          </ul>

          <ul className="navbar-icons">
            {[
              { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/ayman-mohamed-711031357" },
              { icon: <FaGithub />, link: "https://github.com/AymanEbaid" },
              { icon: <FaWhatsapp />, link: "https://wa.me/201228805144" },
            ].map((social, idx) => (
              <li key={idx}>
                <a href={social.link} target="_blank" rel="noopener noreferrer" className="icon-link">
                  {social.icon}
                </a>
              </li>
            ))}
          </ul>

          {/* زر القائمة للهواتف */}
          <button 
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {/* القائمة المنبثقة للهواتف */}
      <div className={`mobile-menu ${isMenuOpen ? "active" : ""}`}>
        <ul className="mobile-nav-links">
          {["Home", "About", "Certificates" , "Skills" , "Projects", "Contact"].map((item) => (
            <li key={item}>
              <a 
                href={`#${item.toLowerCase()}`} 
                className="mobile-nav-link"
                onClick={handleLinkClick}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        <ul className="mobile-nav-icons">
          {[
            { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/ayman-mohamed-711031357" },
            { icon: <FaGithub />, link: "https://github.com/AymanEbaid" },
            { icon: <FaWhatsapp />, link: "https://wa.me/201228805144" },
          ].map((social, idx) => (
            <li key={idx}>
              <a 
                href={social.link} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="mobile-icon-link"
                onClick={handleLinkClick}
              >
                {social.icon}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* خلفية معتمة عند فتح القائمة */}
      {isMenuOpen && (
        <div 
          className="menu-backdrop"
          onClick={() => setIsMenuOpen(false)}
        ></div>
      )}
    </>
  );
};

export default Navbar;