import "./Certificates.css";
import { useState } from "react";
import {
  FaCertificate,
  FaExternalLinkAlt,
} from "react-icons/fa";

// IMPORT CERTIFICATES
import ComputerVision from "./ComputerVision.jpeg";
import DLForDevelopers from "./DLForDevelopers.jpeg";
import GenAIUnleashing from "./GenAIUnleashing.jpeg";
import GenModelsFoeDevelopers from "./GenModelsFoeDevelopers.jpeg";
import intForNLP from "./intForNLP.jpeg";
import IntroductionToopenAIGPTModels from "./IntroductionToopenAIGPTModels.jpeg";
import IntroForAI from "./IntroForAI.jpeg";
import IntroForDS from "./IntroForDS.jpeg";
import IntroForRPA from "./IntroForRPA.jpeg";
import IntroToDL from "./IntroToDL.jpeg";
import PretrainedTransformers from "./PretrainedTransformers.jpeg";
import PrinciplesOfGenAI from "./PrinciplesOfGenAI.jpeg";
import PromptEngineering from "./PromptEngineering.jpeg";
import QuantumComputing from "./QuantumComputing.jpeg";
function Certificates() {
  const [selectedCert, setSelectedCert] =
    useState(null);

  const certificates = [
    {
      title: "Introduction for Data Science",
      image: IntroForDS,
    },

    {
      title: "Computer Vision",
      image: ComputerVision,
    },

    {
      title: "Introduction for RPA",
      image: IntroForRPA,
    },

    {
      title: "Introduction to Deep Learning",
      image: IntroToDL,
    },

    {
      title: "Introduction for AI",
      image: IntroForAI,
    },

    {
      title: "Prompt Engineering",
      image: PromptEngineering,
    },

    {
      title: "Deep Learning for Developers",
      image: DLForDevelopers,
    },

    {
      title: "Principles of Generative AI",
      image: PrinciplesOfGenAI,
    },

    {
      title: "Introduction for NLP",
      image: intForNLP,
    },

    {
      title: "Pretrained Transformers",
      image: PretrainedTransformers,
    },

    {
      title: "Gen AI Unleashing",
      image: GenAIUnleashing,
    },

    {
      title: "Generative Models for Developers",
      image: GenModelsFoeDevelopers,
    },

    {
      title: "Introduction to OpenAI GPT Models",
      image: IntroductionToopenAIGPTModels,
    },

    // ADD LATER

    {
      title: "Quantum Computing",
      image: QuantumComputing,
    },
  ];

  return (
    <section
      className="certificates"
      id="certificates"
    >
      <h2 className="section-title">
        Certifications
      </h2>

      <p className="certificate-subtitle">
        Professional certifications
        showcasing my AI, Data Science,
        and Development journey.
      </p>

      <div className="certificate-grid">
        {certificates.map((cert, index) => (
          <div
            className="certificate-card"
            key={index}
            onClick={() =>
              setSelectedCert(cert.image)
            }
          >
            <div className="certificate-overlay">
              <FaCertificate className="cert-icon" />
            </div>

            <img
              src={cert.image}
              alt={cert.title}
            />

            <div className="certificate-content">
              <h3>{cert.title}</h3>

              <button className="view-btn">
                View Certificate
                <FaExternalLinkAlt />
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedCert && (
        <div
          className="modal"
          onClick={() =>
            setSelectedCert(null)
          }
        >
          <div className="modal-content">
            <img
              src={selectedCert}
              alt="certificate"
            />
          </div>
        </div>
      )}
    </section>
  );
}

export default Certificates;