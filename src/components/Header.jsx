import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import ThemeToggle from "./ThemeToggle";
import "../styles/header.scss";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isMenuOpenRef = useRef(false);
  const headerRef = useRef(null);

  const setMenuOpen = (value) => {
    setIsMenuOpen(value);
    isMenuOpenRef.current = value;
  };

  const closeMenu = () => setMenuOpen(false);
  const toggleMenu = () => setMenuOpen(!isMenuOpenRef.current);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    // Initial check
    handleScroll();

    // Add scroll listener
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Header animation on load (smaller offset to avoid jump)
    if (headerRef.current) {
      gsap.from(headerRef.current, {
        y: -20,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
        delay: 0.05,
      });
    }

    // Close menu when clicking outside on mobile
    const handleClickOutside = (e) => {
      if (
        isMenuOpenRef.current &&
        !e.target.closest("nav") &&
        !e.target.closest(".nav-toggle")
      ) {
        closeMenu();
      }
    };

    document.addEventListener("click", handleClickOutside);

    // Cleanup
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className={`site-header ${isScrolled ? "scrolled" : ""}`}
      role="banner"
    >
      <div className="container">
        <a href="#hero" className="brand" onClick={closeMenu}>
          <span className="brand-text">Digital</span>
          <span className="brand-highlight">Studio</span>
        </a>
        <nav aria-label="Main navigation">
          <ul className={`nav ${isMenuOpen ? "active" : ""}`}>
            <li>
              <a href="#services" className="nav-link" onClick={closeMenu}>
                <span className="nav-text">Services</span>
              </a>
            </li>
            <li>
              <a href="#cases" className="nav-link" onClick={closeMenu}>
                <span className="nav-text">Work</span>
              </a>
            </li>
            <li>
              <a href="#about" className="nav-link" onClick={closeMenu}>
                <span className="nav-text">About</span>
              </a>
            </li>
            <li>
              <a href="#contact" className="nav-link" onClick={closeMenu}>
                <span className="nav-text">Contact</span>
              </a>
            </li>
          </ul>
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <button
            className={`nav-toggle ${isMenuOpen ? "active" : ""}`}
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}

