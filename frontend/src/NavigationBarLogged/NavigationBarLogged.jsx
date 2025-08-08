import React, { useRef, useEffect } from "react";
import './NavigationBarLogged.css'; // ✅ plain CSS
import {Link, useNavigate} from 'react-router-dom';

function NavigationBar() {
    const menu = useRef();
    const navbar = useRef();

    const menuHandler = () => {
        menu.current.classList.toggle("shownNav");
    };

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 100) {
                navbar.current.classList.add("navbarScroll");
            } else {
                navbar.current.classList.remove("navbarScroll");
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const Navigate = useNavigate();

    return (
        <div className="nav_wrapper" ref={navbar}>
            <div className="logo">
                <span>CAREER </span>MAP
            </div>

            <ul ref={menu}>
                <li><Link to="/home">Home</Link></li>
                <li><Link to="/careerpath">Career Path</Link></li>
                <li>Resourses</li>
                <li><Link to ="/course">Courses</Link></li>
                <li><Link to="/skilltracker">Skill Tracker</Link></li>
                <li><Link to="/roadmap">My RoadMap</Link></li>
                <li><Link to="/aboutus">About Us</Link></li>
            </ul>

            <div className="Nav_btns">
                <button onClick={()=>Navigate('/home')}>LogOut</button>
                {/* <i
                    className="ri-menu-4-line"
                    id="bars"
                    onClick={menuHandler}
                ></i> */}
            </div>
        </div>
    );
}

export default NavigationBar;
