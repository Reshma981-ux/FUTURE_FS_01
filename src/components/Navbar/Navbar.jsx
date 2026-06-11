import "./Navbar.css";
import { Link } from "react-scroll";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Reshma.</h2>

      <ul className="nav-links">
        <li>
          <Link to="home" smooth duration={500}>
            Home
          </Link>
        </li>

        <li>
          <Link to="about" smooth duration={500}>
            About
          </Link>
        </li>

        <li>
          <Link to="skills" smooth duration={500}>
            Skills
          </Link>
        </li>

        <li>
          <Link to="projects" smooth duration={500}>
            Projects
          </Link>
        </li>

        <li>
          <Link to="contact" smooth duration={500}>
            Contact
          </Link>
        </li>
      </ul>

      <div className="social-icons">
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
    </nav>
  );
}

export default Navbar;