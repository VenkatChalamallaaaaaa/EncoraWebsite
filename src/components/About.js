// src/pages/About.js
import React from "react";
import "../styles/About.css";

import heroBg from "../assets/about-hero.png";
import workspace from "../assets/workspace.jpg";

import team1 from "../assets/innovation.png";
import team2 from "../assets/mission.png";
import team3 from "../assets/team.png";

const About = () => {
  return (
    <div className="about-fullpage">

      {/* HERO */}
      <header
        className="about-hero-outer animate-fade"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="about-hero-inner">
          <h1 className="hero-title animate-up">About Encora Innovations Lab</h1>

          <p className="hero-sub animate-up-delay">
            We design and build enterprise-grade, AI-first software that accelerates business impact.
          </p>

          {/* STATS */}
          <div className="hero-stats animate-fade-delay">
            <div className="stat">
              <div className="stat-number">520+</div>
              <div className="stat-label">Projects Delivered</div>
            </div>

            <div className="stat">
              <div className="stat-number">120+</div>
              <div className="stat-label">Active Clients</div>
            </div>

            <div className="stat">
              <div className="stat-number">95+</div>
              <div className="stat-label">NPS Score</div>
            </div>
          </div>
        </div>
      </header>

      {/* WHO WE ARE */}
      <section className="section animate-reveal">
        <div className="container two-col">
          <div className="col text-col animate-fade">
            <h2>Who we are</h2>

            <p>
              Encora Innovations Lab is an engineering studio specializing in cloud, ML,
              security-first architecture and enterprise-grade product development.
            </p>

            <ul className="feature-list">
              <li>Cloud-native engineering & DevOps</li>
              <li>AI, ML & data platforms</li>
              <li>Product design & UX</li>
              <li>Security-first architecture</li>
            </ul>
          </div>

          <div className="col media-col animate-fade-delay">
            <div className="media-card">
              <img src={workspace} alt="workspace" />
              <div className="media-caption">Our Chennai workspace</div>
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="section animate-reveal">
        <h2>Our Journey</h2>
        <p className="muted">Milestones that shaped Encora Innovations Lab.</p>

        <div className="timeline">
          <div className="timeline-item animate-left">
            <div className="timeline-year">2018</div>
            <div className="timeline-body">
              <h4>Founded</h4>
              <p>Started as a cloud-native engineering team.</p>
            </div>
          </div>

          <div className="timeline-item animate-right">
            <div className="timeline-year">2020</div>
            <div className="timeline-body">
              <h4>Expanded to AI</h4>
              <p>Launched our first ML production pipeline.</p>
            </div>
          </div>

          <div className="timeline-item animate-left">
            <div className="timeline-year">2023</div>
            <div className="timeline-body">
              <h4>Global Delivery</h4>
              <p>Scaled to 3 countries and 100+ engineers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* TEAM SECTION */}
      <section className="section animate-reveal">
        <h2>Meet the Team</h2>
        <p className="muted">A glimpse of our engineering & design leaders.</p>

        <div className="team-grid">
          <div className="team-card hover-grow">
            <img src={team1} alt="team member" />
            <div className="team-info">
              <div className="name">Ananya R.</div>
              <div className="role">Lead ML Engineer</div>
            </div>
          </div>

          <div className="team-card hover-grow">
            <img src={team2} alt="team member" />
            <div className="team-info">
              <div className="name">Rohit K.</div>
              <div className="role">Product Architect</div>
            </div>
          </div>

          <div className="team-card hover-grow">
            <img src={team3} alt="team member" />
            <div className="team-info">
              <div className="name">Priya S.</div>
              <div className="role">Design Lead</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section animate-reveal">
        <h2>Ready to build together?</h2>
        <p>Let’s partner to design and build enterprise-grade solutions.</p>

        <div className="cta-actions">
          <a className="btn btn-primary" href="/contact">Get in touch</a>
          <a className="btn btn-outline" href="/services">Our services</a>
        </div>
      </section>

    </div>
  );
};

export default About;
