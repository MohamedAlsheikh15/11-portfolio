import { useState } from "react";
import "./Projects.css";

import { FaGithub, FaExternalLinkAlt, FaCode } from "react-icons/fa";
// تحميل كل صور المشاريع
const images = import.meta.glob("../../images/projects/*.png", {
  eager: true,
  import: "default",
});
const GITHUB_URL = "https://github.com/MohamedAlsheikh15";

const projectsData = [
  {
    id: 1,
    title: "1-Coffee Shop",
    category: "Front-End",
    description:
      "A landing page for a specialty coffee shop, showing its story, roasts, and featured products.",
    technologies: ["HTML", "CSS"],
    image: "src/images/projects/project-1.png",
    github: `${GITHUB_URL}/project-1`,
    live: "https://mohamedalsheikh15.github.io/project-1/",
  },
  {
    id: 2,
    title: "2-HTML & CSS Fundamentals Showcase",
    category: "Front-End",
    description:
      "A simple and comprehensive HTML & CSS project showcasing essential web development concepts, including HTML elements, forms, CSS styling, layouts, positioning, and hover effects.",
    technologies: ["HTML", "CSS"],
    image: "src/images/projects/project-2.png",
    github: `${GITHUB_URL}/project-2`,
    live: "https://mohamedalsheikh15.github.io/project-2/",
  },
  {
    id: 3,
    title: "2-Elegant Suits",
    category: "Front-End",
    description:
      "A fashion store landing page with collections for men, women, and children, plus offers and trending items.",
    technologies: ["HTML", "CSS"],
    image: "src/images/projects/project-3.png",
    github: `${GITHUB_URL}/project-3`,
    live: "https://mohamedalsheikh15.github.io/project-3/",
  },
  {
    id: 4,
    title: "4-Furniture Landing Page",
    category: "Front-End",
    description:
      "An Arabic right-to-left landing page for a home furniture business, presenting its services and strengths.",
    technologies: ["HTML", "Tailwind CSS"],
    image: "src/images/projects/project-4.png",
    github: `${GITHUB_URL}/project-4`,
    live: "https://mohamedalsheikh15.github.io/project-4/",
  },
  {
    id: 5,
    title: "5-Interactive Calculator",
    category: "Front-End",
    description:
      "A simple and interactive calculator web application designed to perform basic arithmetic operations with a clean, modern, and user-friendly interface.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: "src/images/projects/Calculator.png",
    github: `${GITHUB_URL}/Calculator-Project/`,
    live: "https://mohamedalsheikh15.github.io/Calculator-Project/",
  },
  {
    id: 6,
    title: "6-Phone Store with Accounts",
    category: "Front-End",
    description:
      "A smartphone store with sign up, login, and a cart page, keeping user data in the browser.",
    technologies: ["HTML", "CSS", "JavaScript", "Local Storage"],
    image: "src/images/projects/project-6.png",
    github: `${GITHUB_URL}/project-6`,
    live: "https://mohamedalsheikh15.github.io/project-6/",
  },

  {
    id: 7,
    title: "7-Fruit & Juice Store",
    category: "Front-End",
    description:
      "An Arabic online store for fruits and juices with search, favorites, a shopping cart, and login pages.",
    technologies: ["HTML", "CSS", "JavaScript", "Local Storage"],
    image: "src/images/projects/project-7.png",
    github: `${GITHUB_URL}/project-7`,
    live: "https://mohamedalsheikh15.github.io/project-7/",
  },
  {
    id: 8,
    title: "8-Salah Store",
    category: "Front-End",
    description:
      "A modern e-commerce application with product browsing, search, shopping cart, favorites, and theme switching.",
    technologies: [
      "React",
      "Redux Toolkit",
      "RTK Query",
      "CSS",
      "Responsive Design",
      "API",
      "Change mode",
    ],
    image: "src/images/projects/project-8.png",
    github: `${GITHUB_URL}/project-10`,
    live: "https://mohamedalsheikh15.github.io/project-10/",
  },
  {
    id: 9,
    title: "9-Personal Portfolio",
    category: "Front-End",
    description:
      "A personal project website showcasing my skills, services, projects, and professional journey.",
    technologies: ["React", "JavaScript", "CSS", "Responsive Design"],
    image: "src/images/projects/personal-project.png",
    github: `${GITHUB_URL}/project-10`,
    live: "#",
    comingSoon: true,
  },
  {
    id: 10,
    title: "Road Rescue",
    category: "Full-Stack",
    description:
      "A road assistance platform that helps drivers find nearby workshops, send help requests, and chat with them.",
    technologies: ["Python", "Django", "REST API", "JavaScript", "Bootstrap"],
    image: "src/images/projects/road-rescue.png",
    github: `${GITHUB_URL}/road-rescue`,
    live: "",
  },
];

const categories = ["Front-End", "Back-End", "Full-Stack"];

function Projects() {
  const [activeCategory, setActiveCategory] = useState("Front-End");

  const filteredProjects = projectsData.filter(
    (project) => project.category === activeCategory,
  );

  return (
    <section className="project section" id="projects">
      <div className="container">
        {/* عنوان القسم */}
        <div className="project_heading">
          <span>My Recent Work</span>
          <h2>
            My <span>Projects</span>
          </h2>
          <p>
            Explore my work across Front-End, Back-End, and Full-Stack
            development.
          </p>
        </div>

        {/* أزرار التصنيفات */}
        <div className="project_filters">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`project_filter ${
                activeCategory === category ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* شبكة المشاريع */}
        <div className="project_grid">
          {filteredProjects.map((project) => (
            <article className="project_card" key={project.id}>
              {/* صورة المشروع */}
              <div className="project_image">
                {project.image ? (
                  <img
                    src={images[`../../${project.image.replace("src/", "")}`]}
                    alt={`${project.title} project screenshot`}
                    loading="lazy"
                  />
                ) : (
                  <div className="project_image_placeholder">
                    <FaCode />
                    <span>{project.title}</span>
                  </div>
                )}

                {project.comingSoon && (
                  <span className="project_status">Coming Soon</span>
                )}
              </div>

              {/* بيانات المشروع */}
              <div className="project_content">
                <h3>{project.title}</h3>

                <p className="project_description">{project.description}</p>

                {/* التقنيات المستخدمة */}
                <div className="project_technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                {/* أزرار المشروع */}
                <div className="project_buttons">
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project_btn github_btn"
                    >
                      <FaGithub />
                      GitHub
                    </a>
                  ) : (
                    <span className="project_btn disabled_btn">
                      <FaGithub />
                      Coming Soon
                    </span>
                  )}

                  {project.live ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project_btn live_btn"
                    >
                      <FaExternalLinkAlt />
                      Live Demo
                    </a>
                  ) : (
                    <span className="project_btn disabled_btn">
                      <FaExternalLinkAlt />
                      Coming Soon
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}

          {filteredProjects.length === 0 && (
            <div className="projects_empty">
              <FaCode />
              <h3>No Projects Yet</h3>
              <p>
                New projects are currently being developed. Check back soon!
              </p>
            </div>
          )}
        </div>

        {/* رابط حساب جيت هاب */}
        <div className="project_github">
          <a
            href={`${GITHUB_URL}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <FaGithub />
            View All Projects on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;
