import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => (
  <nav className="navbar">
    <NavLink to="/" className="navbar-brand">
      ◈ Moodify<span>.</span>
    </NavLink>
    <ul className="navbar-links">
      <li>
        <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""} end>
          Discover
        </NavLink>
      </li>
      <li>
        <NavLink to="/history" className={({ isActive }) => isActive ? "active" : ""}>
          History
        </NavLink>
      </li>
    </ul>
  </nav>
);

export default Navbar;
