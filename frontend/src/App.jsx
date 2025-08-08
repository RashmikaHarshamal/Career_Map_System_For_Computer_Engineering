// import './App.css';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import React, {useState} from 'react';
import Home from './Home/Home';
import LogIn from './LogIn/LogIn';
import DashBoard from "./DashBoard/DashBoard";
import CareerPath from "./CareerPath/CareerPath";
import SkillTracker from "./SkillTracker/SkillTracker";
import AboutUs from "./AboutUs/AboutUs";
import RoadMap from "./RoadMap/RoadMap";
import Course from "./Course/Course";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<DashBoard />} />
        <Route path="/Login" element={<LogIn />} />
        <Route path="/dashboard" element={<DashBoard />} />
        <Route path="/careerpath" element={<CareerPath />} />
        <Route path="/skilltracker" element={<SkillTracker />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/roadmap" element={<RoadMap />} />
        <Route path="/course" element={<Course />} />
      </Routes>
    </BrowserRouter>
    
  );
};

export default App;
