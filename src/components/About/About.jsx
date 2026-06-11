import "./About.css";
import { motion } from "framer-motion";

function About() {
  return (
    <section className="about" id="about">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="section-title">About Me</h2>

        <div className="about-card">
          <p>
            I am a passionate Computer Science student specializing in
            Artificial Intelligence & Machine Learning at VIT-AP University.
            I enjoy building intelligent systems, web applications, and
            solving real-world problems using technology.
          </p>

          <p>
            My interests include Full Stack Development, Machine Learning,
            Data Analytics, NLP, and AI-powered applications.
          </p>

          <div className="about-stats">
            <div>
              <h3>9.05</h3>
              <span>CGPA</span>
            </div>

            <div>
              <h3>3+</h3>
              <span>Projects</span>
            </div>

            <div>
              <h3>2028</h3>
              <span>Graduation</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default About;