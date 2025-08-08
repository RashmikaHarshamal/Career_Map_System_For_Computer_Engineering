import React from 'react';
import './LogIn.css';
import girlImage from './girl.png';
import { Link, useNavigate } from 'react-router-dom';

export default function LogIn() {

    const Navigate = useNavigate();

    return (
        <div className="login-container">
            <div className="login-box">
                <div className="left-section">
                    <img src={girlImage} alt="Student" className="girl-image" />
                </div>
                <div className="right-section">
                    <h2>
                        <span className="dark">Log</span>
                        <span className="green">In</span>
                    </h2>

                    <form>
                        <label>
                            User ID<br />
                        </label>
                        <input type="text" placeholder="Enter User ID" />

                        <label>
                            Password<br />
                        </label>
                        <input type="password" placeholder="Enter Password" />

                        <button type="submit" onClick={()=>Navigate('/dashboard')}>Log In</button>
                    </form>

                    <div className="links">
                        <a href="#">Forgot Your Password?</a>
                        <br />
                        <span>If you haven't an account, <a href="#">Click here</a></span>
                    </div>
                </div>
            </div>
        </div>
    );
}
