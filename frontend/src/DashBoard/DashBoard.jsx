import React from "react";
import "./DashBoard.css";
import NavigationBarLogged from "../NavigationBarLogged/NavigationBarLogged";
import LaptopUser from './LaptopUser.jpg';
import Footer from "../Footer/Footer";

const DashBoard = () => {
  return (
    <div>

      <NavigationBarLogged />

      <div className="dashboard">
      <div className="header-banner">
        <span className="tag">High Growth 🚀</span>
        <h1>
          Shape Your <span className="highlight">Computer Engineering</span> Future
        </h1>
        <h2>
          One <span className="highlight">Skill</span> at a Time.
        </h2>
        <p className="description">
          <span className="bold">📘 Build Your Future in Computer Engineering — </span>
          <a href="#">Step by Step</a>
          <br />
          Not sure whether to become a software engineer, embedded systems expert, or AI specialist?
          This platform helps Computer Engineering students like you explore career paths, learn the right
          skills, and build a clear roadmap to success. Whether you're just starting or looking to level up,
          your personalized journey begins here.
        </p>
        <div className="button-group">
          <button className="btn primary">How It Works</button>
          <button className="btn secondary">Courses</button>
        </div>
        <img
          className="banner-image"
          src={LaptopUser}
          alt="Laptop user"
        />
      </div>

      <div className="section">
        <h3 className="section-title">Career Categories</h3>
        <div className="grid">
          {[
            "Software Development",
            "AI / Machine Learning",
            "Embedded Systems",
            "Cybersecurity",
            "Cloud / DevOps",
            "Networking & Systems",
          ].map((title, idx) => (
            <div key={idx} className="card">
              <div className="icon">👥</div>
              <div className="card-title">{title}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="section">
        <h3 className="section-title">Featured Career Paths</h3>
        <div className="grid">
          {[
            "Embedded Systems Engineer",
            "AI Engineer",
            "Cybersecurity Analyst",
            "DevOps Engineer",
            "Full-Stack Developer",
          ].map((title, idx) => (
            <div key={idx} className="card">
              <div className="icon">👥</div>
              <div className="card-title">{title}</div>
            </div>
          ))}
        </div>
      </div>

        <div className="Centerr">
          <h1>
           Choose your <span className="highlight">path</span>, track your<span className="highlight">progress</span>, and <span className="highlight"> grow </span>your<span className="highlight"> grow </span>skills. 
          </h1>
        </div>


      <div className="section">
        <h3 className="section-title">Choose your path According to</h3>
        <div className="grid">
          {[
            "Embedded Systems Engineer",
            "AI Engineer",
            "Cybersecurity Analyst",
            "DevOps Engineer",
            "Full-Stack Developer",
          ].map((title, idx) => (
            <div key={idx} className="card">
              <div className="icon">👥</div>
              <div className="card-title">{title}</div>
            </div>
          ))}
        </div>
      </div>
    </div>

    <Footer />

    </div>
  );
};

export default DashBoard;
