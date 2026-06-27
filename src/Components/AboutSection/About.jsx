"use client";
import React from 'react';
import { motion } from 'framer-motion';
import './About.scss';
import Link from 'next/link';

const About = () => {
  const features = [
    {
      id: 1,
      title: "Project Integration",
      icon: "/images/valuesIcon1.png", // Update with your icon path
    },
    {
      id: 2,
      title: "Global Network",
      icon: "/images/globalNetwork.png", // Update with your icon path
    },
    {
      id: 3,
      title: "Industry Expertise",
      icon: "/images/industryexpert.png", // Update with your icon path
    },
  ];

  return (
    <section className="about-section">
      <div className="about-container">
        
        {/* Left Content Column */}
        <div className="about-left">
          <h2>
            Biosafe supports manufacturers and healthcare organizations across 
            pharmaceuticals, medical devices, laboratories, and food industries 
            with reliable project solutions.
          </h2>
          <p>
            We deliver end-to-end support—from concept and feasibility to 
            infrastructure setup and operational readiness - ensuring compliant 
            and efficient operations.
          </p>
     <Link href="/about">  <button className="btn-what-we-do">What we do</button> </Link>  
        </div>

        {/* Right Card Column */}
        <div className="about-right">
          <div className="green-card">
            <h3>
              Biosafe delivers end-to-end compliant solutions for healthcare 
              and advanced manufacturing facilities worldwide
            </h3>
            <p className="card-subtext">
              Biosafe provides strategic consulting, facility planning, 
              compliance support, and operational readiness for healthcare 
              and manufacturing projects worldwide.
            </p>

            <div className="features-grid">
              {features.map((item) => (
                <div key={item.id} className="feature-item">
                  <div className="icon-box">
                    <img src={item.icon} alt={item.title} />
                  </div>
                  <span>{item.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;