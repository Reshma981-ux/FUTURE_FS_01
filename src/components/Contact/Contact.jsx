import "./Contact.css";
import {
  FaEnvelope,
  FaPhone,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function Contact() {
  return (
    <section className="contact" id="contact">
      <h2 className="section-title">
        Contact Me
      </h2>

      <div className="contact-container">

        {/* LEFT SIDE */}
        <div className="contact-info">
          <h3>Let's Connect</h3>

          <p>
            Open to internships,
            collaborations, and exciting
            tech opportunities.
          </p>

          {/* EMAIL */}
          <a
            href="mailto:reshmaappala981@gmail.com"
            className="info-box"
          >
            <FaEnvelope />
            <span>
              reshmaappala981@gmail.com
            </span>
          </a>

          {/* PHONE */}
          <a
            href="tel:+919390209863"
            className="info-box"
          >
            <FaPhone />
            <span>
              +91 9390209863
            </span>
          </a>

          {/* SOCIAL LINKS */}
          <div className="social-links">
            <a
              href="https://github.com/Reshma981-ux"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/reshma-appala/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <form
          className="contact-form"
          action="mailto:reshmaappala981@gmail.com"
          method="POST"
          encType="text/plain"
        >
          <input
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            required
          />

          {/* SUBJECT FIELD */}
          <input
            type="text"
            placeholder="Subject"
            required
          />

          <textarea
            rows="6"
            placeholder="Write your message..."
            required
          ></textarea>

          <button type="submit">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;