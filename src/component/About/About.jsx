import "./About.css";
import meAbout from "../../images/meAbout.png";
import { FaCode, FaGraduationCap, FaLaptopCode, FaLightbulb } from "react-icons/fa";

import { HiArrowRight } from "react-icons/hi";

function About() {
  return (
    <section className="about section" id="about">
      <div className="container">
        {/* Section Heading */}
        <div className="about_heading">
          <span className="about_subtitle">Get To Know Me</span>

          <h2>
            About <span>Me</span>
          </h2>

          <p>A little introduction about myself and my journey.</p>
        </div>

        <div className="about_content">
          {/* About Information */}
          <div className="about_info">
            <h3>
              I'm Mohamed Salah,
              <span> Full-Stack Developer</span>
            </h3>

            <p>
              I'm a Computer Science graduate with a strong interest in web
              development and building modern digital experiences. I enjoy
              turning ideas into responsive, user-friendly web applications
              using modern technologies. My journey started with Front-End
              development, and I'm currently expanding my skills in Back-End
              development to become a well-rounded Full-Stack Developer.
            </p>

            <p>
              I believe in continuous learning, practical experience, and
              writing clean, maintainable code. I'm always looking for
              opportunities to improve my skills and work on meaningful
              projects.
            </p>

            {/* About Highlights */}
            <div className="about_cards">
              <div className="about_card">
                <FaGraduationCap />

                <div>
                  <h4>Education</h4>
                  <span>IT & Computing Graduate</span>
                </div>
              </div>

              <div className="about_card">
                <FaCode />

                <div>
                  <h4>Development</h4>
                  <span>Web Development</span>
                </div>
              </div>

              <div className="about_card">
                <FaLaptopCode />

                <div>
                  <h4>Current Focus</h4>
                  <span>Full-Stack Development</span>
                </div>
              </div>
              <div className="about_card">
                <FaLightbulb />

                <div>
                  <h4>Problem Solving</h4>
                  <span>Logical Thinking & Solutions</span>
                </div>
              </div>
            </div>

            {/* Contact Button */}
            <a href="#contact" className="btn btn-primary about_btn">
              Let's Talk
              <HiArrowRight />
            </a>
          </div>

          {/* About Image */}
          <div className="about_image">
            <div className="about_image_frame">
              <div className="about_image_bg"></div>

              <img
                src={meAbout}
                alt="Mohamed Salah - Full-Stack Developer"
                className="profile_img"
              />
            </div>

            <div className="about_image_badge">
              <span></span>
              Always Learning
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
