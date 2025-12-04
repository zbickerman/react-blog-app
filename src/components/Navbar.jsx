import React from "react";
import { NavLink } from "react-router-dom";
import { useTheme } from "./context/ThemeContext";

function Navbar() {
  const { theme, toggle } = useTheme();

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="brand">My Blog</div>
        <nav className="nav">
          <NavLink to="/posts" end>Posts</NavLink>
          <NavLink to="/posts/1">Latest Post</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
        <button className="theme-toggle" onClick={toggle}>
          {theme === "dark" ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
