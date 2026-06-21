import { useState, useEffect } from "react";
import "./Navbar.css";
import { FaBars, FaTimes, FaPhoneAlt } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav className={`navbar ${isScrolled ? "scrolled" : ""}`}>
        <div className="logo">
          <span className="logo-icon">💊</span>
          <span className="logo-text">MAA MEDICINE STORE</span>
        </div>

        <div className={`nav-menu-wrapper ${isOpen ? "active" : ""}`}>
          <ul className="nav-links">
            <li><a href="#" onClick={() => setIsOpen(false)}>Home</a></li>
            <li><a href="#about" onClick={() => setIsOpen(false)}>About</a></li>
            <li><a href="#services" onClick={() => setIsOpen(false)}>Services</a></li>
            <li><a href="#doctors" onClick={() => setIsOpen(false)}>Doctors</a></li>
            <li><a href="#gallery" onClick={() => setIsOpen(false)}>Gallery</a></li>
            <li><a href="#contact" onClick={() => setIsOpen(false)}>Contact</a></li>
          </ul>
          
          <a 
            href="tel:9861182055" 
            className="nav-call-btn mobile-call"
            onClick={() => setIsOpen(false)}
          >
            <FaPhoneAlt /> Call Now
          </a>
        </div>

        <div className="nav-actions">
          <a href="tel:9861182055" className="nav-call-btn desktop-call">
            <FaPhoneAlt /> Call Now
          </a>

          <button className="menu-toggle" onClick={toggleMenu} aria-label="Toggle menu">
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>
      {isOpen && (
        <div className="nav-overlay animate-fade-in" onClick={() => setIsOpen(false)}></div>
      )}
    </>
  );
};

export default Navbar;