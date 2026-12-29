import "./Home.css";
import me from "../../images/me1.png";
import cv from "../../images/cv.pdf";
import { FaGithub, FaLinkedinIn, FaDownload } from "react-icons/fa";

import { SiLinktree } from "react-icons/si";
import { HiArrowRight } from "react-icons/hi";
import TypingText from "../TypingText";

function Home() {
  return (
    <section className="home" id="home">
      <div className="container">
        <div className="home_content">
          {/* Home Information */}
          <div className="home_info">
            <span className="home_subtitle">Welcome to my portfolio</span>

            <h1>
              Hi, I'm <span>Mohamed Salah</span>
            </h1>

            <TypingText />

            <p>
              I'm a passionate Web Developer focused on building modern,
              responsive, and user-friendly web applications. I work with
              Front-End technologies and I'm continuously expanding my knowledge
              in Back-End development to build complete and scalable web
              solutions.
            </p>

            {/* Home Buttons */}
            <div className="home_buttons">
              <a href="#projects" className="btn btn-primary">
                View My Work
                <HiArrowRight />
              </a>

              <a href="#contact" className="btn btn-outline">
                Contact Me
              </a>
            </div>

            {/* Social Links */}
            <div className="home_social">
              <a
                href="https://github.com/MohamedAlsheikh15"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/mohamedsalahalsheikh"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="https://linktr.ee/mohamedalsheikh"
                target="_blank"
                rel="noreferrer"
                aria-label="Linktree"
              >
                <SiLinktree />
              </a>
            </div>
          </div>

          {/* Home Image */}
          <div className="home_image">
            <div className="image_shape">
              <div className="image_placeholder">
                <img src={me} alt="" />
              </div>
            </div>

            <div className="home_badge">
              <span></span>
              Open to Opportunities
            </div>

            {/* Image Buttons */}
            <div className="home_image_buttons">
              <a href={cv} download className="btn btn-primary">
                <FaDownload />
                Download CV
              </a>

              <a href="#contact" className="btn btn-outline">
                Let's Talk
                <HiArrowRight />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
