
import { useEffect, useState } from "react";
import {
  FaHome,
  FaUser,
  FaCode,
  FaBriefcase,
  FaFolderOpen,
  FaEnvelope,
  FaSun,
  FaMoon,
} from "react-icons/fa";

import { useTheme } from "./../ThemeContext";
import "./BottomNav.css";

const navItems = [
  { id: "home", label: "Home", icon: <FaHome /> },
  { id: "about", label: "About", icon: <FaUser /> },
  { id: "skills", label: "Skills", icon: <FaCode /> },
  { id: "services", label: "Services", icon: <FaBriefcase /> },
  { id: "projects", label: "Projects", icon: <FaFolderOpen /> },
  { id: "contact", label: "Contact", icon: <FaEnvelope /> },
];

const BottomNav = () => {
  const [activeSection, setActiveSection] = useState("home");
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      let currentSection = "home";

      navItems.forEach((item) => {
        const section = document.getElementById(item.id);

        if (section) {
          const sectionTop = section.getBoundingClientRect().top;

          if (sectionTop <= window.innerHeight * 0.45) {
            currentSection = item.id;
          }
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="bottom_nav" aria-label="Mobile navigation">
      {navItems.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className={`bottom_nav_item ${
            activeSection === item.id ? "active" : ""
          }`}
          aria-label={item.label}
          aria-current={activeSection === item.id ? "location" : undefined}
          title={item.label}
          onClick={() => setActiveSection(item.id)}
        >
          <span className="bottom_nav_icon">{item.icon}</span>
          <span className="bottom_nav_label">{item.label}</span>
        </a>
      ))}

      <button
        className="bottom_nav_item bottom_nav_theme"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        title={theme === "dark" ? "Light Mode" : "Dark Mode"}
      >
        <span className="bottom_nav_icon">
          {theme === "dark" ? <FaSun /> : <FaMoon />}
        </span>
        <span className="bottom_nav_label">
          {theme === "dark" ? "Light" : "Dark"}
        </span>
      </button>
    </nav>
  );
};

export default BottomNav;
