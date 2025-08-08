import React from "react";
import "./SkillTracker.css";
import womanImage from "./woman.png"; // Replace with actual image path
import Footer from "../Footer/Footer";
import NavigationBarLogged from "../NavigationBarLogged/NavigationBarLogged";

const SkillTracker = () => {
  return (
    <div>

        <NavigationBarLogged />

        <div className="skill-tracker">
      {/* Left image section */}
      <div className="skill-tracker-image">
        <img src={womanImage} alt="Thinking woman" />
      </div>

      {/* Right content section */}
      <div className="skill-tracker-content">
        <span className="tag">Career Paths 📊</span>
        <h2>
          Guiding your path to <span className="highlight-success">success</span> in{" "}
          <span className="highlight-title">CareerMap</span> System
        </h2>
        <p className="description">
          Track your current skills, find what you need to improve, and get course
          suggestions—all tailored to your career path.
        </p>

        {/* Four feature cards */}
        <div className="feature-grid">
          <div className="feature-card">
            <span className="icon">💡</span>
            <p>Skill Status</p>
          </div>
          <div className="feature-card">
            <span className="icon">💡</span>
            <p>Gap Finder</p>
          </div>
          <div className="feature-card">
            <span className="icon">💡</span>
            <p>Course Picks</p>
          </div>
          <div className="feature-card">
            <span className="icon">💡</span>
            <p>Progress Log</p>
          </div>
        </div>
      </div>
    </div>

    <Footer />

    </div>
  );
};

export default SkillTracker;
