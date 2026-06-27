"use client";
import React from 'react';
import { motion } from 'framer-motion';
import './AboutHero.scss';

const AboutHero = () => {
  return (
    <section className="about-hero-section">
      <div className="about-hero-container">
        
        {/* Header Section */}
        <div className="about-header-wrapper">
          <div className="line-container">
            <img 
              src="/images/lineAbout.png" 
              alt="Decorative Line" 
              className="full-width-line" 
            />
            <span className="about-label">ABOUT US</span>
          </div>
        </div>

        {/* Content Card */}
        <motion.div 
          className="about-hero-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h1>Welcome To Biosafe</h1>
          <p>
            Biosafe is a subsidiary of <strong>Safe care Holding Company</strong>, established in <strong>2016</strong> by the <strong>Bin Ali Group</strong>, with a mission to transform the pharma and medical industry in the Middle East. Headquartered in <strong>Abu Dhabi, UAE</strong>, Biosafe also operates actively in <strong>India</strong>, with subsidiary offices and manufacturing partnerships across the <strong>UK, USA, Germany, and China.</strong> Our team ensures seamless coordination and project management at every stage—from concept development to commissioning—delivering reliable outcomes and value-driven growth for clients worldwide.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutHero;