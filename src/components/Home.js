import React from "react";
import "../styles/Home.css";
import laptopImage from "../assets/encoraImage.jpg";

const Home = () => {
  return (
    <div className="home-container">

      <div className="left-section">
        <h1 className="title">Encora Innovations Lab</h1>

        <h2 className="subtitle">Smart, Secure & Scalable Digital Solutions</h2>

        <p className="description">
          We engineer modern, intelligent, and future-ready systems that empower
          businesses to innovate with confidence. Our expertise spans cloud-native
          development, AI-driven intelligence, and seamless digital transformation.
        </p>

        <div className="card">
          <h3>What We Do</h3>
          <ul>
            <li>Cloud & Infrastructure Engineering</li>
            <li>AI / ML & Data Intelligence</li>
            <li>Enterprise Web & Mobile Applications</li>
            <li>UI/UX & Product Design</li>
            <li>Secure, Scalable Architecture Solutions</li>
          </ul>
        </div>

        <p className="footer-text">
          Modern • Creative • Reliable • Future-Ready
        </p>
      </div>

      <div className="right-section">
        <img src={laptopImage} alt="Developer Workspace" className="right-image" />
      </div>
    </div>
  );
};

export default Home;
