
import "./Services.css";

import {
  FaTools,
  FaRocket,
  FaCode,
} from "react-icons/fa";

const servicesData = [
  {
    id: 1,
    icon: <FaTools />,
    title: "Web Design",
    description:
      "Creating modern, responsive, and user-friendly website interfaces that provide a great experience across all devices.",
  },
  {
    id: 2,
    icon: <FaRocket />,
    title: "Fast Performance",
    description:
      "Building optimized web applications with smooth interactions, efficient loading, and reliable performance.",
  },
  {
    id: 3,
    icon: <FaCode />,
    title: "Clean Code",
    description:
      "Writing clean, organized, and maintainable code using modern development practices and reusable components.",
  },
];

function Services() {
  return (
    <section className="services section" id="services">
      <div className="container">
        {/* Section Heading */}
        <div className="services_heading">
          <span>What I Offer</span>
          <h2>Services</h2>
        </div>

        {/* Services Cards */}
        <div className="services_grid">
          {servicesData.map((service) => (
            <div className="service_card" key={service.id}>
              <div className="service_icon">
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
