import { useState } from 'react';
import { FiDownload } from 'react-icons/fi';
import "C:/Users/reshm/OneDrive/Desktop/portofolio/portofolio/src/components/Resume/Resume.css";

function Resume() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section>
      <h2 style={{ color: 'aliceblue' }}>Resume</h2>

      <center>
        <a href="/Reshma__Resume.pdf" download>
          <button
            style={{
              color: 'aliceblue',
              backgroundColor: isHovered ? '#1e90ff' : 'transparent',
              border: `2px solid ${isHovered ? '#1e90ff' : 'aliceblue'}`,
              cursor: 'pointer',
              padding: '10px 15px',
              borderRadius: '5px',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <FiDownload style={{ marginRight: '5px' }} />
            Download Resume
          </button>
        </a>
      </center>
    </section>
  );
}

export default Resume;