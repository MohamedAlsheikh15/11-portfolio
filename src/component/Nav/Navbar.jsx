
import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import "./Navbar.css";
import me from "../../images/me1.png";
import ThemeToggle from "./../ThemeToggle";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [activeLink, setActiveLink] = useState("#home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = navLinks
        .map((link) => document.querySelector(link.href))
        .filter(Boolean);

      let currentSection = "#home";

      sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 180) {
          currentSection = `#${section.id}`;
        }
      });

      setActiveLink(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (href) => {
    setActiveLink(href);
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? "navbar_scrolled" : ""}`}>
      <div className="navbar_container">
        <a
          href="#home"
          className="navbar_logo"
          onClick={() => handleLinkClick("#home")}
        >
          <img src={me} alt="Mohamed Salah" />
        </a>

        <ul className={`navbar_links ${menuOpen ? "navbar_links_open" : ""}`}>
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className={activeLink === link.href ? "active" : ""}
                onClick={() => handleLinkClick(link.href)}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar_actions">
          <ThemeToggle />

          <button
            className="navbar_menu_btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
