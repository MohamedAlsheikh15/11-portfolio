import me from "../../images/me1.png";
import {
  FaGithub,
  FaLinkedinIn,
  FaArrowUp,
  FaExternalLinkAlt,
} from "react-icons/fa";
import "./Footer.css";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    name: "GitHub",
    icon: <FaGithub />,
    url: "https://github.com/MohamedAlsheikh15",
  },
  {
    name: "LinkedIn",
    icon: <FaLinkedinIn />,
    url: "https://linkedin.com/in/mohamedsalahalsheikh",
  },
  {
    name: "Linktree",
    icon: <FaExternalLinkAlt />,
    url: "https://linktr.ee/mohamedalsheikh",
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer_container">
        {/* Brand */}
        <div className="footer_brand">
          <a href="#home" className="footer_logo">
            <div className="image_shape">
              <div className="image_placeholder">
                <img src={me} alt="" />
              </div>
            </div>
          </a>

          <h3>Mohamed Salah</h3>

          <p>
            Full-Stack Developer passionate about building modern, responsive,
            and user-friendly web applications.
          </p>
        </div>

        {/* Navigation */}
        <div className="footer_navigation">
          <h4>Quick Links</h4>

          <ul>
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href}>{link.name}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Social Links */}
        <div className="footer_social">
          <h4>Connect With Me</h4>

          <p>Let's connect and build something great together.</p>

          <div className="footer_social_links">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                title={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer_bottom">
        <p>
          © {currentYear} <span>Mohamed Salah</span>. All Rights Reserved.
        </p>

        <a href="#home" className="footer_back_to_top" aria-label="Back to top">
          <FaArrowUp />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
