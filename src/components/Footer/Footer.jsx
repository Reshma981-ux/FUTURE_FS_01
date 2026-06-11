import "./Footer.css";
import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <h2>Reshma Appala</h2>

      <p>
        Passionate about AI, Full Stack
        Development, and solving real-world
        problems.
      </p>

      <div className="footer-icons">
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

      <p className="copyright">
        © 2026 Reshma Appala | All Rights
        Reserved
      </p>
    </footer>
  );
}

export default Footer;