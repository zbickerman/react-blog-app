import React from "react";
import { Link } from "react-router-dom";
import "./HomePage.css";

function HomePage() {
  return (
    <div className="home-container">
      <h1>Welcome to My Blog</h1>

      <p>Discover posts, insights, and thoughts — built with React!</p>

      <div className="home-buttons">
        <Link to="/login" className="btn btn-login">Login</Link>
        <Link to="/posts" className="btn btn-explore">Explore Blog</Link>
      </div>
    </div>
  );
}

export default HomePage;
