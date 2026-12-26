
import "./Skills.css";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaGitAlt,
  FaGithub,
  FaNodeJs,
  FaDatabase,
  FaServer,
  FaCode,
  FaTools,
  FaLaptopCode,
} from "react-icons/fa";

import {
  SiTypescript,
  SiTailwindcss,
  SiSass,
  SiRedux,
  SiExpress,
  SiMongodb,
  SiMongoose,
  SiPostman,
  SiVite,
  SiNpm,
} from "react-icons/si";

const skillGroups = [
  {
    id: 1,
    title: "Front-End Development",
    description: "Building responsive and interactive user interfaces.",
    icon: <FaLaptopCode />,
    skills: [
      { name: "HTML5", icon: <FaHtml5 /> },
      { name: "CSS3", icon: <FaCss3Alt /> },
      { name: "JavaScript", icon: <FaJs /> },
      { name: "TypeScript", icon: <SiTypescript /> },
      { name: "React.js", icon: <FaReact /> },
      { name: "Redux Toolkit", icon: <SiRedux /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
      { name: "Bootstrap", icon: <FaBootstrap /> },
      { name: "SASS / SCSS", icon: <SiSass /> },
    ],
  },
  {
    id: 2,
    title: "Back-End Development",
    description: "Developing server-side applications and RESTful APIs.",
    icon: <FaServer />,
    skills: [
      { name: "Node.js", icon: <FaNodeJs /> },
      { name: "Express.js", icon: <SiExpress /> },
      { name: "RESTful APIs", icon: <FaCode /> },
      { name: "Authentication", icon: <FaCode /> },
      { name: "JWT", icon: <FaCode /> },
      { name: "CRUD Operations", icon: <FaDatabase /> },
    ],
  },
  {
    id: 3,
    title: "Database Management",
    description: "Managing application data and database operations.",
    icon: <FaDatabase />,
    skills: [
      { name: "MongoDB", icon: <SiMongodb /> },
      { name: "Mongoose", icon: <SiMongoose /> },
      { name: "Data Modeling", icon: <FaDatabase /> },
      { name: "Database Design", icon: <FaDatabase /> },
    ],
  },
  {
    id: 4,
    title: "Tools & Technologies",
    description: "Using modern tools for efficient development workflows.",
    icon: <FaTools />,
    skills: [
      { name: "Git", icon: <FaGitAlt /> },
      { name: "GitHub", icon: <FaGithub /> },
      { name: "VS Code", icon: <FaCode /> },
      { name: "Postman", icon: <SiPostman /> },
      { name: "Vite", icon: <SiVite /> },
      { name: "NPM", icon: <SiNpm /> },
    ],
  },
];

function Skills() {
  return (
    <section className="skills section" id="skills">
      <div className="container">
        {/* Section Heading */}
        <div className="skills_heading">
          <span className="skills_subtitle">My Technical Skills</span>

          <h2>
            Technical <span>Expertise</span>
          </h2>

          <p>
            Technologies and tools I use to build modern,
            scalable, and user-friendly web applications.
          </p>
        </div>

        {/* Skills Cards */}
        <div className="skills_grid">
          {skillGroups.map((group) => (
            <div className="skills_card" key={group.id}>
              <div className="skills_card_header">
                <div className="skills_card_icon">
                  {group.icon}
                </div>

                <div>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                </div>
              </div>

              <div className="skills_list">
                {group.skills.map((skill) => (
                  <div className="skill_item" key={skill.name}>
                    <span className="skill_icon">
                      {skill.icon}
                    </span>

                    <span className="skill_name">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Message */}
        <div className="skills_footer">
          <div className="skills_footer_icon">
            <FaCode />
          </div>

          <div>
            <h3>Always Learning, Always Building</h3>

            <p>
              Focused on writing clean code, solving problems,
              and building complete web applications.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
