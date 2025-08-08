import React from 'react';
import './RoadMap.css';
import Footer from '../Footer/Footer';
import NavigationBarLogged from '../NavigationBarLogged/NavigationBarLogged';

const steps = [
  {
    id: '01',
    title: 'Choose your Computer Engineering field',
    description:
      'Start by selecting your area of interest within Computer Engineering—such as Software Development, AI & ML, Cybersecurity, Embedded Systems, or Data Science.\n\nYour current qualification (e.g., BSc in Computer Engineering) and job role (e.g., Junior Developer) are shown, with a recommended next position (e.g., Software Engineer, System Analyst).',
  },
  {
    id: '02',
    title: 'Track required skills and courses',
    description:
      'Identify the technical skills, tools, and certifications needed to grow in your chosen field.\n\nExamples include:\n• Data Structures & Algorithms\n• Python, Java, or C++ Programming\n• Cloud Platforms (AWS, Azure)\n• Cybersecurity Fundamentals\n• AI & Machine Learning Essentials',
  },
  {
    id: '03',
    title: 'Build your personalized career roadmap',
    description:
      'Create a custom learning path based on your goals, current skills, and desired job role.\n\nThis includes:\n• Certification plans (e.g., AWS Certified Developer, Google Data Engineer)\n• Online courses and training programs\n• Internship or project milestones',
  },
  {
    id: '04',
    title: 'Land internships and jobs',
    description:
      'Explore real-world opportunities to apply your skills through internships and entry-level jobs.\n\nYou’ll find partnerships with universities and companies offering:\n• Software Engineer Internships\n• R&D Assistant Roles\n• Graduate Trainee Programs\n• Hackathons and Coding Bootcamps',
  },
  {
    id: '05',
    title: 'Land internships and jobs',
    description:
      'Explore real-world opportunities to apply your skills through internships and entry-level jobs.\n\nYou’ll find partnerships with universities and companies offering:\n• Software Engineer Internships\n• R&D Assistant Roles\n• Graduate Trainee Programs\n• Hackathons and Coding Bootcamps',
  },
  {
    id: '06',
    title: 'Land internships and jobs',
    description:
      'Explore real-world opportunities to apply your skills through internships and entry-level jobs.\n\nYou’ll find partnerships with universities and companies offering:\n• Software Engineer Internships\n• R&D Assistant Roles\n• Graduate Trainee Programs\n• Hackathons and Coding Bootcamps',
  },
];

const RoadMap = () => {
  return (
    <div>

    <NavigationBarLogged />

        <div className="roadmap-container">
      <h2 className="roadmap-title">
        Career Path <span>Mapping</span>
      </h2>
      <div className="roadmap-steps">
        {steps.map((step) => (
          <div key={step.id} className={`roadmap-card step-${step.id}`}>
            <div className="step-number">{step.id}</div>
            <h3 className="step-title">{step.title}</h3>
            <p className="step-description">
              {step.description.split('\n').map((line, idx) => (
                <span key={idx}>
                  {line}
                  <br />
                </span>
              ))}
            </p>
          </div>
        ))}
      </div>
    </div>

    <Footer />

    </div>
  );
};

export default RoadMap;
