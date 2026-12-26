import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaCheckCircle,
  FaExclamationCircle,
} from "react-icons/fa";

import "./Contact.css";
import { MdOutlineEmail } from "react-icons/md";
import { BsWhatsapp } from "react-icons/bs";
import { RiMessengerLine } from "react-icons/ri";

// Replace these values with your EmailJS dashboard details
const SERVICE_ID = "service_abc123";
const TEMPLATE_ID = "template_kgbxo1r";
const PUBLIC_KEY = "f12wbL4lyFW9qsytu";

const contactInfo = [
  {
    icon: <BsWhatsapp />,
    title: "WhatsApp",
    value: "Connect with me",
    link: "https://wa.me/201015130790",
  },
  {
    icon: <RiMessengerLine />,
    title: "Messenger",
    value: "Connect with me",
    link: "https://m.me/mohamed.salah.751607/",
  },

  {
    icon: <MdOutlineEmail />,
    title: "Email",
    value: "Send me a message",
    link: "#contact-form",
  },
  {
    icon: <FaLinkedinIn />,
    title: "LinkedIn",
    value: "Connect with me",
    link: "https://linkedin.com/in/mohamedsalahalsheikh",
  },
  {
    icon: <FaGithub />,
    title: "GitHub",
    value: "Explore my projects",
    link: "https://github.com/MohamedAlsheikh15",
  },
];

function Contact() {
  const formRef = useRef(null);

  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSending) return;

    if (
      [SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY].some((value) =>
        value.startsWith("YOUR_"),
      )
    ) {
      setStatus({
        type: "error",
        message: "Email service is not configured yet.",
      });
      return;
    }

    setIsSending(true);
    setStatus({ type: "", message: "" });

    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, {
        publicKey: PUBLIC_KEY,
      });

      setStatus({
        type: "success",
        message: "Your message has been sent successfully!",
      });

      formRef.current.reset();
    } catch (error) {
      console.error("EmailJS Error:", error);

      setStatus({
        type: "error",
        message: "Something went wrong. Please try again later.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <div className="contact_heading">
          <span className="text-light">Get In Touch</span>
          <h2>Contact Me</h2>
        </div>

        <div className="contact_container">
          {/* Contact Information */}
          <div className="contact_info">
            <h3>Let's Talk</h3>

            <p className="text-light contact_description">
              Have a project in mind or looking for a developer? Feel free to
              contact me. I'd be happy to hear from you.
            </p>

            <div className="contact_cards">
              {contactInfo.map((item, index) => (
                <a
                  className="contact_card"
                  key={index}
                  href={item.link}
                  aria-label={item.title}
                  title={item.title}
                  target={item.link.startsWith("http") ? "_blank" : undefined}
                  rel={
                    item.link.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                >
                  <div className="contact_card_icon">{item.icon}</div>

                  <div className="contact_card_content">
                    <h4>{item.title}</h4>
                    <span>{item.value}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact_form_container">
            <h3>Send Me a Message</h3>

            <form
              ref={formRef}
              id="contact-form"
              className="contact_form"
              onSubmit={handleSubmit}
            >
              <div className="contact_form_group">
                <input
                  type="text"
                  id="from_name"
                  name="from_name"
                  placeholder="Enter your name"
                  minLength={2}
                  maxLength={100}
                  autoComplete="name"
                  required
                />
              </div>

              <div className="contact_form_group">
                <input
                  type="email"
                  id="reply_to"
                  name="reply_to"
                  placeholder="Enter your email"
                  maxLength={254}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="contact_form_group">
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="What is this about?"
                  minLength={3}
                  maxLength={150}
                  required
                />
              </div>

              <div className="contact_form_group">
                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  placeholder="Write your message here..."
                  minLength={10}
                  maxLength={3000}
                  required
                />
              </div>

              <button
                type="submit"
                className="contact_submit_btn"
                disabled={isSending}
              >
                {isSending ? (
                  <>
                    Sending...
                    <span className="contact_spinner" />
                  </>
                ) : (
                  <>
                    Send Message
                    <FaPaperPlane />
                  </>
                )}
              </button>

              {status.message && (
                <div
                  className={`contact_status ${status.type}`}
                  role="status"
                  aria-live="polite"
                >
                  {status.type === "success" ? (
                    <FaCheckCircle />
                  ) : (
                    <FaExclamationCircle />
                  )}

                  <span>{status.message}</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
