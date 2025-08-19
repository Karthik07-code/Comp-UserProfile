import React, { useState } from "react";
import "./Navbar.css"; 
import {
  FaSearch,
  FaBell,
  FaUserCircle,
  FaCog,
  FaSignOutAlt,
  FaBars,
} from "react-icons/fa"; // Import icons

// The Navbar component receives the 'user' object as a prop
export default function Navbar({ user }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // A simple check to see if we have user data to display
  const isLoggedIn = user && user.personalInfo;

  return (
    <nav className="navbar">
      <div className="navbar__content">
        <div className="navbar__left">
          <a href="#" className="navbar__logo">
            JobPortal
          </a>
          <ul className="navbar__links">
            <li>
              <a href="#" className="active">
                Dashboard
              </a>
            </li>
            <li>
              <a href="#">Jobs</a>
            </li>
            <li>
              <a href="#">Companies</a>
            </li>
          </ul>
        </div>

        <div className="navbar__search">
          <FaSearch className="navbar__search-icon" />
          <input type="text" placeholder="Search for jobs..." />
        </div>

        <div className="navbar__right">
          <div className="navbar__icons">
            <button className="navbar__icon-btn">
              <FaBell />
            </button>
          </div>

          {isLoggedIn && (
            <div
              className="navbar__profile"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              <img
                src={user.personalInfo.profilePictureUrl}
                alt={user.personalInfo.name}
                className="navbar__profile-avatar"
              />
              {dropdownOpen && (
                <div className="navbar__dropdown">
                  <div className="navbar__dropdown-header">
                    <h4>{user.personalInfo.name}</h4>
                    <p>{user.personalInfo.headline}</p>
                  </div>
                  <a href="#">
                    <FaUserCircle /> View Profile
                  </a>
                  <a href="#">
                    <FaCog /> Settings
                  </a>
                  <a href="#">
                    <FaSignOutAlt /> Logout
                  </a>
                </div>
              )}
            </div>
          )}

          <div className="navbar__hamburger">
            <FaBars />
          </div>
        </div>
      </div>
    </nav>
  );
}
