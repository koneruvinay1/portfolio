import React, { useState, useEffect } from "react";
import "../Navbar/Nabar.css";

const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setMobileMenu(!mobileMenu);
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-container">
        {/* Logo - Portfolio */}
        <div className="nav-logo">
          <h2>Portfolio</h2>
        </div>

        {/* Desktop Navigation Menu */}
        <ul className="nav-menu">
          <li className="nav-item">
            <a href="#home" className="nav-link">Home</a>
          </li>
          <li className="nav-item">
            <a href="#services" className="nav-link">Services</a>
          </li>
          <li className="nav-item">
            <a href="#about" className="nav-link">About me</a>
          </li>
          <li className="nav-item">
            <a href="#portfolio" className="nav-link">Projects</a>
          </li>
          <li className="nav-item">
            <a href="#contact" className="nav-link">Contact me</a>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <div className={`mobile-menu-btn ${mobileMenu ? "active" : ""}`} onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileMenu ? "active" : ""}`}>
        <ul className="mobile-nav-menu">
          <li className="mobile-nav-item">
            <a href="#home" className="mobile-nav-link" onClick={toggleMenu}>Home</a>
          </li>
          <li className="mobile-nav-item">
            <a href="#services" className="mobile-nav-link" onClick={toggleMenu}>Services</a>
          </li>
          <li className="mobile-nav-item">
            <a href="#about" className="mobile-nav-link" onClick={toggleMenu}>About me</a>
          </li>
          <li className="mobile-nav-item">
            <a href="#portfolio" className="mobile-nav-link" onClick={toggleMenu}>Portfolio</a>
          </li>
          <li className="mobile-nav-item">
            <a href="#contact" className="mobile-nav-link" onClick={toggleMenu}>Contact me</a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;