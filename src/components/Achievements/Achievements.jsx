import "./Achievements.css";
import { motion } from "framer-motion";
import { FaTrophy, FaLightbulb } from "react-icons/fa";

function Achievements() {
  const achievements = [
    {
      icon: <FaTrophy />,
      title: "POST-ATHON Hackathon 2025",
      description:
        "Secured Top 5 position among 150 teams at VIT-AP 24-Hour Hackathon.",
    },

    {
      icon: <FaLightbulb />,
      title: "FYRSTGEN Ideation Challenge",
      description:
        "Secured Top 15 position for startup idea in agriculture using seed coating technology.",
    },
  ];

  return (
    <section className="achievements" id="achievements">
      <h2 className="section-title">Achievements</h2>

      <div className="achievement-grid">
        {achievements.map((item, index) => (
          <motion.div
            key={index}
            className="achievement-card"
            whileHover={{ scale: 1.05 }}
          >
            <div className="achievement-icon">
              {item.icon}
            </div>

            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Achievements;