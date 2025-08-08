import React from 'react';
import './Course.css';
import courseimg from './course.jpg';
import Footer from '../Footer/Footer';
import NavigationBarLogged from '../NavigationBarLogged/NavigationBarLogged';

const courseData = [
  {
    title: 'Recommended Courses',
    description: 'Personalized course suggestions based on your career goals and skill gaps.',
    icon: '📚',
  },
  {
    title: 'Featured Certifications',
    description: 'Top industry-recognized certifications that boost your job prospects and credibility.',
    icon: '🏅',
  },
  {
    title: 'My Learning Path',
    description: 'A custom list of courses aligned with your selected career role—track and manage your progress.',
    icon: '🌿',
  },
  {
    title: 'Course Categories',
    description: 'Browse courses by topic, like Programming, AI, Cloud, and more, to focus your learning.',
    icon: '📖',
  },
  {
    title: 'Sample Course Card',
    description: 'A preview of each course with key details like title, platform, duration, level, and skill tags.',
    icon: '💡',
  },
  {
    title: 'Design Tips',
    description: 'Use clean card layouts, color-coded tags, and progress indicators to make navigation intuitive and engaging.',
    icon: '🧠',
  },
];

export default function Course() {
  return (
    <div>

    <NavigationBarLogged />
    
        <div className="course-page1">
      <div className="hero-section">
        <div className="hero-text">
          <span className="badge">Career Paths 📈</span>
          <h2>Courses that move you <span className="highlight">forward</span></h2>
          <h1>Upskill.<br />Reskill.<br />Succeed</h1>
        </div>
        <div className="hero-image">
          <img src={courseimg} alt="Coding session" />
        </div>
      </div>
    </div>
    <div className="course-page2">
      <div className="cards-container">
        {courseData.map((course, index) => (
          <div key={index} className="course-card">
            <h3>{course.icon} {course.title}</h3>
            <p>{course.description}</p>
            <a href="#">Readmore →</a>
          </div>
        ))}
      </div>
    </div>

    <Footer />

    </div>
  );
}
