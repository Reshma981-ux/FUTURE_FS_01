import React from "react";
import "./Skills.css";

import {
  FaPython,
  FaJava,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";

import {
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiTensorflow,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiOpencv,
  SiPostman,
  SiExpress,
  SiGooglecolab,
  SiTailwindcss,
} from "react-icons/si";

import {
  MdOutlinePsychology,
  MdGroups,
  MdOutlineAccessTime,
} from "react-icons/md";

import { BsChatDotsFill } from "react-icons/bs";
import { GiBrain } from "react-icons/gi";

function Skills() {
  const technicalSkills = [
    {
      title: "Languages",
      skills: [
        { name: "Python", icon: <FaPython /> },
        { name: "Java", icon: <FaJava /> },
        {
          name: "JavaScript",
          icon: <SiJavascript />,
        },
        { name: "HTML", icon: <FaHtml5 /> },
        { name: "CSS", icon: <FaCss3Alt /> },
        { name: "SQL", icon: <SiMysql /> },
      ],
    },

    {
      title: "Frontend",
      skills: [
        {name:"HTML", icon: <FaHtml5 />},
        {name:"CSS", icon: <FaCss3Alt />},
        {name: "JavaScript", icon: <SiJavascript /> },
        { name: "React.js", icon: <FaReact /> },
        {
          name: "Tailwind CSS",
          icon: <SiTailwindcss />,
        },
      ],
    },

    {
      title: "Backend",
      skills: [
        { name: "Node.js", icon: <FaNodeJs /> },
        {
          name: "Express.js",
          icon: <SiExpress />,
        },
      ],
    },

    {
      title: "Databases",
      skills: [
        { name: "MongoDB", icon: <SiMongodb /> },
        { name: "MySQL", icon: <SiMysql /> },
      ],
    },

    {
      title: "AI / ML",
      skills: [
        {
          name: "Machine Learning",
          icon: <GiBrain />,
        },
        {
          name: "Deep Learning",
          icon: <SiTensorflow />,
        },
        {
          name: "Computer Vision",
          icon: <SiOpencv />,
        },
        {
          name: "NLP",
          icon: <MdOutlinePsychology />,
        },
        {
          name: "Generative AI",
          icon: <GiBrain />,
        },
        {
          name: "Prompt Engineering",
          icon: <MdOutlinePsychology />,
        },
      ],
    },

    {
      title: "Libraries",
      skills: [
        { name: "NumPy", icon: <SiNumpy /> },
        { name: "Pandas", icon: <SiPandas /> },
        {
          name: "Scikit-Learn",
          icon: <SiScikitlearn />,
        },
        {
          name: "TensorFlow",
          icon: <SiTensorflow />,
        },
        { name: "OpenCV", icon: <SiOpencv /> },
      ],
    },

    {
      title: "Tools & Platforms",
      skills: [
        { name: "Git", icon: <FaGitAlt /> },
        { name: "GitHub", icon: <FaGithub /> },
        {
          name: "Google Colab",
          icon: <SiGooglecolab />,
        },
        {
          name: "Postman",
          icon: <SiPostman />,
        },
      ],
    },
  ];

  const softSkills = [
    {
      name: "Communication",
      icon: <BsChatDotsFill />,
    },
    {
      name: "Teamwork",
      icon: <MdGroups />,
    },
    {
      name: "Problem Solving",
      icon: <GiBrain />,
    },
    {
      name: "Time Management",
      icon: <MdOutlineAccessTime />,
    },
    {
      name: "Leadership",
      icon: <MdGroups />,
    },
    {
      name: "Adaptability",
      icon: <MdOutlinePsychology />,
    },
  ];

  return (
    <section className="skills" id="skills">
      <h2 className="section-title">
        Skills & Expertise
      </h2>

      {/* TECHNICAL SKILLS */}
      <div className="skills-container">
        {technicalSkills.map(
          (category, index) => (
            <div
              className="skill-card"
              key={index}
            >
              <h3>{category.title}</h3>

              <div className="skills-grid">
                {category.skills.map(
                  (skill, idx) => (
                    <div
                      className="skill-item"
                      key={idx}
                    >
                      <span className="skill-icon">
                        {skill.icon}
                      </span>

                      <p>{skill.name}</p>
                    </div>
                  )
                )}
              </div>
            </div>
          )
        )}
      </div>

      {/* SOFT SKILLS */}
      <div className="soft-skills-section">
        <h3>Professional Skills</h3>

        <div className="soft-skills">
          {softSkills.map(
            (skill, index) => (
              <div
                className="soft-skill"
                key={index}
              >
                {skill.icon}
                <span>{skill.name}</span>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}

export default Skills;