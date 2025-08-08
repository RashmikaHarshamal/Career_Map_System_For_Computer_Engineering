import React from "react";
import "./CareerPath.css";
import { FaArrowRight } from "react-icons/fa";
import NavigationBarLogged from "../NavigationBarLogged/NavigationBarLogged";
import Footer from "../Footer/Footer";
import softwaredevelopment from './50.png';

const CareerPath = () => {
  return (
    <div>

        <NavigationBarLogged />

      <div>
          <div className="career-path">
      <h2 className="title">1. Software Development</h2>
      <p className="description">
        Software development is one of the most versatile and in-demand fields in computer engineering.
        It involves building applications, websites, tools, and platforms that people use every day—from
        mobile apps to large-scale systems.
      </p>

      <div className="specialization-section">
        <ul className="specializations">
          <li>Front-End Development (user interface, UI/UX)</li>
          <li>Back-End Development (server-side logic, databases)</li>
          <li>Full-Stack Development (both front-end and back-end)</li>
          <li>Mobile App Development (iOS/Android apps)</li>
          <li>Game Development (Interactive experiences using game engines)</li>
        </ul>

      <img
        className="career-image"
        src={softwaredevelopment}
        alt="Developer illustration"
      />
    </div>

      <p className="tags">
        <strong>Key Skills:</strong>{" "}
        <span className="keywords">JavaScript, Python, Java, React, Node.js, Git</span>
      </p>
      <p className="tags">
        <strong>Tools:</strong>{" "}
        <span className="keywords">VS Code, GitHub, Figma, Postman</span>
      </p>
      <p className="tags">
        <strong>Ideal For:</strong>{" "}
        <span className="green-highlight">
          Students who enjoy building, problem-solving, and seeing immediate results
        </span>
      </p>

      <div className="career-grid">
        <div className="grid-column">
          <h4>Real Job Titles:</h4>
          <ul>
            <li>Front-End Developer</li>
            <li>Back-End Developer</li>
            <li>Full-Stack Engineer</li>
            <li>Mobile App Developer (iOS/Android)</li>
            <li>Software Engineer</li>
          </ul>
        </div>

        <div className="grid-column">
          <h4>Further Studies / Certifications:</h4>
          <ul>
            <li>MSc in Computer Science / Software Engineering</li>
            <li>Certifications: Microsoft Azure Dev, Google Android Dev, React.js, Java</li>
          </ul>
        </div>

        <div className="grid-column">
          <h4>Starting Salary (Sri Lanka/South Asia estimate):</h4>
          <ul>
            <li>Entry-level: LKR 80,000 – 150,000/month</li>
            <li>Global: $60,000 – $90,000/year</li>
          </ul>
        </div>

        <div className="grid-column">
          <h4>Community Projects / Competitions:</h4>
          <ul>
            <li>IEEEXtreme Coding Competition</li>
            <li>Local hackathons (e.g., IEE SL Hack, HackX)</li>
            <li>Open-source contributions on GitHub</li>
          </ul>
        </div>
      </div>

      <button className="learn-more">
        Learn More <FaArrowRight style={{ marginLeft: "0.5rem" }} />
      </button>

      {/* <img
        className="career-image"
        src={softwaredevelopment}
        alt="Developer illustration"
      /> */}
    </div>

        <div className="career-path">
      <h2 className="title">1. Software Development</h2>
      <p className="description">
        Software development is one of the most versatile and in-demand fields in computer engineering.
        It involves building applications, websites, tools, and platforms that people use every day—from
        mobile apps to large-scale systems.
      </p>

      <div className="specialization-section">
        <ul className="specializations">
          <li>Front-End Development (user interface, UI/UX)</li>
          <li>Back-End Development (server-side logic, databases)</li>
          <li>Full-Stack Development (both front-end and back-end)</li>
          <li>Mobile App Development (iOS/Android apps)</li>
          <li>Game Development (Interactive experiences using game engines)</li>
        </ul>

      <img
        className="career-image"
        src={softwaredevelopment}
        alt="Developer illustration"
      />
    </div>

      <p className="tags">
        <strong>Key Skills:</strong>{" "}
        <span className="keywords">JavaScript, Python, Java, React, Node.js, Git</span>
      </p>
      <p className="tags">
        <strong>Tools:</strong>{" "}
        <span className="keywords">VS Code, GitHub, Figma, Postman</span>
      </p>
      <p className="tags">
        <strong>Ideal For:</strong>{" "}
        <span className="green-highlight">
          Students who enjoy building, problem-solving, and seeing immediate results
        </span>
      </p>

      <div className="career-grid">
        <div className="grid-column">
          <h4>Real Job Titles:</h4>
          <ul>
            <li>Front-End Developer</li>
            <li>Back-End Developer</li>
            <li>Full-Stack Engineer</li>
            <li>Mobile App Developer (iOS/Android)</li>
            <li>Software Engineer</li>
          </ul>
        </div>

        <div className="grid-column">
          <h4>Further Studies / Certifications:</h4>
          <ul>
            <li>MSc in Computer Science / Software Engineering</li>
            <li>Certifications: Microsoft Azure Dev, Google Android Dev, React.js, Java</li>
          </ul>
        </div>

        <div className="grid-column">
          <h4>Starting Salary (Sri Lanka/South Asia estimate):</h4>
          <ul>
            <li>Entry-level: LKR 80,000 – 150,000/month</li>
            <li>Global: $60,000 – $90,000/year</li>
          </ul>
        </div>

        <div className="grid-column">
          <h4>Community Projects / Competitions:</h4>
          <ul>
            <li>IEEEXtreme Coding Competition</li>
            <li>Local hackathons (e.g., IEE SL Hack, HackX)</li>
            <li>Open-source contributions on GitHub</li>
          </ul>
        </div>
      </div>

      <button className="learn-more">
        Learn More <FaArrowRight style={{ marginLeft: "0.5rem" }} />
      </button>

      {/* <img
        className="career-image"
        src={softwaredevelopment}
        alt="Developer illustration"
      /> */}
    </div>

        <div className="career-path">
      <h2 className="title">1. Software Development</h2>
      <p className="description">
        Software development is one of the most versatile and in-demand fields in computer engineering.
        It involves building applications, websites, tools, and platforms that people use every day—from
        mobile apps to large-scale systems.
      </p>

      <div className="specialization-section">
        <ul className="specializations">
          <li>Front-End Development (user interface, UI/UX)</li>
          <li>Back-End Development (server-side logic, databases)</li>
          <li>Full-Stack Development (both front-end and back-end)</li>
          <li>Mobile App Development (iOS/Android apps)</li>
          <li>Game Development (Interactive experiences using game engines)</li>
        </ul>

      <img
        className="career-image"
        src={softwaredevelopment}
        alt="Developer illustration"
      />
    </div>

      <p className="tags">
        <strong>Key Skills:</strong>{" "}
        <span className="keywords">JavaScript, Python, Java, React, Node.js, Git</span>
      </p>
      <p className="tags">
        <strong>Tools:</strong>{" "}
        <span className="keywords">VS Code, GitHub, Figma, Postman</span>
      </p>
      <p className="tags">
        <strong>Ideal For:</strong>{" "}
        <span className="green-highlight">
          Students who enjoy building, problem-solving, and seeing immediate results
        </span>
      </p>

      <div className="career-grid">
        <div className="grid-column">
          <h4>Real Job Titles:</h4>
          <ul>
            <li>Front-End Developer</li>
            <li>Back-End Developer</li>
            <li>Full-Stack Engineer</li>
            <li>Mobile App Developer (iOS/Android)</li>
            <li>Software Engineer</li>
          </ul>
        </div>

        <div className="grid-column">
          <h4>Further Studies / Certifications:</h4>
          <ul>
            <li>MSc in Computer Science / Software Engineering</li>
            <li>Certifications: Microsoft Azure Dev, Google Android Dev, React.js, Java</li>
          </ul>
        </div>

        <div className="grid-column">
          <h4>Starting Salary (Sri Lanka/South Asia estimate):</h4>
          <ul>
            <li>Entry-level: LKR 80,000 – 150,000/month</li>
            <li>Global: $60,000 – $90,000/year</li>
          </ul>
        </div>

        <div className="grid-column">
          <h4>Community Projects / Competitions:</h4>
          <ul>
            <li>IEEEXtreme Coding Competition</li>
            <li>Local hackathons (e.g., IEE SL Hack, HackX)</li>
            <li>Open-source contributions on GitHub</li>
          </ul>
        </div>
      </div>

      <button className="learn-more">
        Learn More <FaArrowRight style={{ marginLeft: "0.5rem" }} />
      </button>

      {/* <img
        className="career-image"
        src={softwaredevelopment}
        alt="Developer illustration"
      /> */}
    </div>

        <div className="career-path">
      <h2 className="title">1. Software Development</h2>
      <p className="description">
        Software development is one of the most versatile and in-demand fields in computer engineering.
        It involves building applications, websites, tools, and platforms that people use every day—from
        mobile apps to large-scale systems.
      </p>

      <div className="specialization-section">
        <ul className="specializations">
          <li>Front-End Development (user interface, UI/UX)</li>
          <li>Back-End Development (server-side logic, databases)</li>
          <li>Full-Stack Development (both front-end and back-end)</li>
          <li>Mobile App Development (iOS/Android apps)</li>
          <li>Game Development (Interactive experiences using game engines)</li>
        </ul>

      <img
        className="career-image"
        src={softwaredevelopment}
        alt="Developer illustration"
      />
    </div>

      <p className="tags">
        <strong>Key Skills:</strong>{" "}
        <span className="keywords">JavaScript, Python, Java, React, Node.js, Git</span>
      </p>
      <p className="tags">
        <strong>Tools:</strong>{" "}
        <span className="keywords">VS Code, GitHub, Figma, Postman</span>
      </p>
      <p className="tags">
        <strong>Ideal For:</strong>{" "}
        <span className="green-highlight">
          Students who enjoy building, problem-solving, and seeing immediate results
        </span>
      </p>

      <div className="career-grid">
        <div className="grid-column">
          <h4>Real Job Titles:</h4>
          <ul>
            <li>Front-End Developer</li>
            <li>Back-End Developer</li>
            <li>Full-Stack Engineer</li>
            <li>Mobile App Developer (iOS/Android)</li>
            <li>Software Engineer</li>
          </ul>
        </div>

        <div className="grid-column">
          <h4>Further Studies / Certifications:</h4>
          <ul>
            <li>MSc in Computer Science / Software Engineering</li>
            <li>Certifications: Microsoft Azure Dev, Google Android Dev, React.js, Java</li>
          </ul>
        </div>

        <div className="grid-column">
          <h4>Starting Salary (Sri Lanka/South Asia estimate):</h4>
          <ul>
            <li>Entry-level: LKR 80,000 – 150,000/month</li>
            <li>Global: $60,000 – $90,000/year</li>
          </ul>
        </div>

        <div className="grid-column">
          <h4>Community Projects / Competitions:</h4>
          <ul>
            <li>IEEEXtreme Coding Competition</li>
            <li>Local hackathons (e.g., IEE SL Hack, HackX)</li>
            <li>Open-source contributions on GitHub</li>
          </ul>
        </div>
      </div>

      <button className="learn-more">
        Learn More <FaArrowRight style={{ marginLeft: "0.5rem" }} />
      </button>

      {/* <img
        className="career-image"
        src={softwaredevelopment}
        alt="Developer illustration"
      /> */}
    </div>

        <div className="career-path">
      <h2 className="title">1. Software Development</h2>
      <p className="description">
        Software development is one of the most versatile and in-demand fields in computer engineering.
        It involves building applications, websites, tools, and platforms that people use every day—from
        mobile apps to large-scale systems.
      </p>

      <div className="specialization-section">
        <ul className="specializations">
          <li>Front-End Development (user interface, UI/UX)</li>
          <li>Back-End Development (server-side logic, databases)</li>
          <li>Full-Stack Development (both front-end and back-end)</li>
          <li>Mobile App Development (iOS/Android apps)</li>
          <li>Game Development (Interactive experiences using game engines)</li>
        </ul>

      <img
        className="career-image"
        src={softwaredevelopment}
        alt="Developer illustration"
      />
    </div>

      <p className="tags">
        <strong>Key Skills:</strong>{" "}
        <span className="keywords">JavaScript, Python, Java, React, Node.js, Git</span>
      </p>
      <p className="tags">
        <strong>Tools:</strong>{" "}
        <span className="keywords">VS Code, GitHub, Figma, Postman</span>
      </p>
      <p className="tags">
        <strong>Ideal For:</strong>{" "}
        <span className="green-highlight">
          Students who enjoy building, problem-solving, and seeing immediate results
        </span>
      </p>

      <div className="career-grid">
        <div className="grid-column">
          <h4>Real Job Titles:</h4>
          <ul>
            <li>Front-End Developer</li>
            <li>Back-End Developer</li>
            <li>Full-Stack Engineer</li>
            <li>Mobile App Developer (iOS/Android)</li>
            <li>Software Engineer</li>
          </ul>
        </div>

        <div className="grid-column">
          <h4>Further Studies / Certifications:</h4>
          <ul>
            <li>MSc in Computer Science / Software Engineering</li>
            <li>Certifications: Microsoft Azure Dev, Google Android Dev, React.js, Java</li>
          </ul>
        </div>

        <div className="grid-column">
          <h4>Starting Salary (Sri Lanka/South Asia estimate):</h4>
          <ul>
            <li>Entry-level: LKR 80,000 – 150,000/month</li>
            <li>Global: $60,000 – $90,000/year</li>
          </ul>
        </div>

        <div className="grid-column">
          <h4>Community Projects / Competitions:</h4>
          <ul>
            <li>IEEEXtreme Coding Competition</li>
            <li>Local hackathons (e.g., IEE SL Hack, HackX)</li>
            <li>Open-source contributions on GitHub</li>
          </ul>
        </div>
      </div>

      <button className="learn-more">
        Learn More <FaArrowRight style={{ marginLeft: "0.5rem" }} />
      </button>

      {/* <img
        className="career-image"
        src={softwaredevelopment}
        alt="Developer illustration"
      /> */}
    </div>

        <div className="career-path">
      <h2 className="title">1. Software Development</h2>
      <p className="description">
        Software development is one of the most versatile and in-demand fields in computer engineering.
        It involves building applications, websites, tools, and platforms that people use every day—from
        mobile apps to large-scale systems.
      </p>

      <div className="specialization-section">
        <ul className="specializations">
          <li>Front-End Development (user interface, UI/UX)</li>
          <li>Back-End Development (server-side logic, databases)</li>
          <li>Full-Stack Development (both front-end and back-end)</li>
          <li>Mobile App Development (iOS/Android apps)</li>
          <li>Game Development (Interactive experiences using game engines)</li>
        </ul>

      <img
        className="career-image"
        src={softwaredevelopment}
        alt="Developer illustration"
      />
    </div>

      <p className="tags">
        <strong>Key Skills:</strong>{" "}
        <span className="keywords">JavaScript, Python, Java, React, Node.js, Git</span>
      </p>
      <p className="tags">
        <strong>Tools:</strong>{" "}
        <span className="keywords">VS Code, GitHub, Figma, Postman</span>
      </p>
      <p className="tags">
        <strong>Ideal For:</strong>{" "}
        <span className="green-highlight">
          Students who enjoy building, problem-solving, and seeing immediate results
        </span>
      </p>

      <div className="career-grid">
        <div className="grid-column">
          <h4>Real Job Titles:</h4>
          <ul>
            <li>Front-End Developer</li>
            <li>Back-End Developer</li>
            <li>Full-Stack Engineer</li>
            <li>Mobile App Developer (iOS/Android)</li>
            <li>Software Engineer</li>
          </ul>
        </div>

        <div className="grid-column">
          <h4>Further Studies / Certifications:</h4>
          <ul>
            <li>MSc in Computer Science / Software Engineering</li>
            <li>Certifications: Microsoft Azure Dev, Google Android Dev, React.js, Java</li>
          </ul>
        </div>

        <div className="grid-column">
          <h4>Starting Salary (Sri Lanka/South Asia estimate):</h4>
          <ul>
            <li>Entry-level: LKR 80,000 – 150,000/month</li>
            <li>Global: $60,000 – $90,000/year</li>
          </ul>
        </div>

        <div className="grid-column">
          <h4>Community Projects / Competitions:</h4>
          <ul>
            <li>IEEEXtreme Coding Competition</li>
            <li>Local hackathons (e.g., IEE SL Hack, HackX)</li>
            <li>Open-source contributions on GitHub</li>
          </ul>
        </div>
      </div>

      <button className="learn-more">
        Learn More <FaArrowRight style={{ marginLeft: "0.5rem" }} />
      </button>

      {/* <img
        className="career-image"
        src={softwaredevelopment}
        alt="Developer illustration"
      /> */}
    </div>

        <div className="career-path">
      <h2 className="title">1. Software Development</h2>
      <p className="description">
        Software development is one of the most versatile and in-demand fields in computer engineering.
        It involves building applications, websites, tools, and platforms that people use every day—from
        mobile apps to large-scale systems.
      </p>

      <div className="specialization-section">
        <ul className="specializations">
          <li>Front-End Development (user interface, UI/UX)</li>
          <li>Back-End Development (server-side logic, databases)</li>
          <li>Full-Stack Development (both front-end and back-end)</li>
          <li>Mobile App Development (iOS/Android apps)</li>
          <li>Game Development (Interactive experiences using game engines)</li>
        </ul>

      <img
        className="career-image"
        src={softwaredevelopment}
        alt="Developer illustration"
      />
    </div>

      <p className="tags">
        <strong>Key Skills:</strong>{" "}
        <span className="keywords">JavaScript, Python, Java, React, Node.js, Git</span>
      </p>
      <p className="tags">
        <strong>Tools:</strong>{" "}
        <span className="keywords">VS Code, GitHub, Figma, Postman</span>
      </p>
      <p className="tags">
        <strong>Ideal For:</strong>{" "}
        <span className="green-highlight">
          Students who enjoy building, problem-solving, and seeing immediate results
        </span>
      </p>

      <div className="career-grid">
        <div className="grid-column">
          <h4>Real Job Titles:</h4>
          <ul>
            <li>Front-End Developer</li>
            <li>Back-End Developer</li>
            <li>Full-Stack Engineer</li>
            <li>Mobile App Developer (iOS/Android)</li>
            <li>Software Engineer</li>
          </ul>
        </div>

        <div className="grid-column">
          <h4>Further Studies / Certifications:</h4>
          <ul>
            <li>MSc in Computer Science / Software Engineering</li>
            <li>Certifications: Microsoft Azure Dev, Google Android Dev, React.js, Java</li>
          </ul>
        </div>

        <div className="grid-column">
          <h4>Starting Salary (Sri Lanka/South Asia estimate):</h4>
          <ul>
            <li>Entry-level: LKR 80,000 – 150,000/month</li>
            <li>Global: $60,000 – $90,000/year</li>
          </ul>
        </div>

        <div className="grid-column">
          <h4>Community Projects / Competitions:</h4>
          <ul>
            <li>IEEEXtreme Coding Competition</li>
            <li>Local hackathons (e.g., IEE SL Hack, HackX)</li>
            <li>Open-source contributions on GitHub</li>
          </ul>
        </div>
      </div>

      <button className="learn-more">
        Learn More <FaArrowRight style={{ marginLeft: "0.5rem" }} />
      </button>

      {/* <img
        className="career-image"
        src={softwaredevelopment}
        alt="Developer illustration"
      /> */}
    </div>

    
      </div>

     <Footer />

    </div>
    
  );
};

export default CareerPath;
