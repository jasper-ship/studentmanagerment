
import { NavLink } from "react-router-dom";
import React from "react";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="brand">
        <span className="brand-icon">S</span> STUDENT MS
      </div>

      <nav>
        <NavLink to="/" end>Dashboard</NavLink>
        <NavLink to="/students">Students</NavLink>
        <NavLink to="/courses">Courses</NavLink>
        <NavLink to="/assistant">AI Assistant</NavLink>
      </nav>
    </header>
  );
}
