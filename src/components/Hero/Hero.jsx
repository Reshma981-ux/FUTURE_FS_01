import React from "react";
import "./Hero.css";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="hero" id="home">

      {/* LEFT SIDE */}
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h3>Hello, I'm</h3>

        <h1>Reshma Appala</h1>

        <h2 className="typing-text">
          <TypeAnimation
            sequence={[
              "Software Developer",
              2000,
              "AI & ML Enthusiast",
              2000,
              "Full Stack Learner",
              2000,
              "Problem Solver",
              2000,
            ]}
            speed={50}
            repeat={Infinity}
          />
        </h2>

        <p>
          Passionate Computer Science student
          specializing in AI & ML, building
          intelligent systems and modern web
          applications.
        </p>

        <div className="hero-buttons">
          <a href="/resume.pdf" download>
            Download Resume
          </a>

          <a href="#contact">
            Contact Me
          </a>
        </div>
      </motion.div>

      {/* RIGHT SIDE */}
      <motion.div
        className="hero-animation"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <img
          src="https://media.giphy.com/media/f3iwJFOVOwuy7K6FFw/giphy.gif"
          alt="AI Tech"
          className="tech-animation"
        />
      </motion.div>

    </section>
  );
}

export default Hero;