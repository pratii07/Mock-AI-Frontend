import { useState } from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";
import SignUp from "../pages/SignUp";
import Login from "../pages/Login";

function Navbar() {
  const [showSignup, setShowSignup] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      <nav className="navbar">
        <div className="navbar-logo">InterviewApp</div>

        <ul className="navbar-links">
          <Link to="/interview" className="nav-link">Interview</Link>
          <li>FAQ</li>
          <li>About</li>
          <Link to="/instruction" className="nav-link">Instruction</Link>
        </ul>

        <div className="navbar-actions">
          <input type="text" placeholder="Search..." />
          <button onClick={() => setShowLogin(true)}>Login</button>
          <button onClick={() => setShowSignup(true)}>Sign Up</button>
        </div>
      </nav>

      {showSignup && <SignUp onClose={() => setShowSignup(false)} />}
      {showLogin && <Login onClose={() => setShowLogin(false)} />}
    </>
  );
}

export default Navbar;
