import "./Projects.css";
import { motion } from "framer-motion";

import {
  FaRobot,
  FaChartLine,
  FaPython,
  FaGithub,
} from "react-icons/fa";

function Projects() {
  const projects = [
    {
      title: "AI Resume Screening System",
      icon: <FaRobot />,
      description:
        "AI-powered resume screening system using NLP and ML for candidate filtering.",
      tech: "Python • NLP • Machine Learning",
    },

    {
      title: "Student Performance Prediction",
      icon: <FaChartLine />,
      description:
        "ML model to predict student academic performance using study data.",
      tech: "Python • ML • Data Analysis",
    },

    {
      title: "Python Data Analytics Project",
      icon: <FaPython />,
      description:
        "Performed analytics and visualization using Pandas, NumPy and Matplotlib.",
      tech: "Python • Pandas • NumPy",
    },
  ];

  return (
    <section className="projects" id="projects">
      <h2 className="section-title">Projects</h2>

      <div className="project-grid">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="project-card"
            whileHover={{ y: -10 }}
          >
            <div className="project-icon">
              {project.icon}
            </div>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <span>{project.tech}</span>

            <button>
              <FaGithub />
              View Project
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;