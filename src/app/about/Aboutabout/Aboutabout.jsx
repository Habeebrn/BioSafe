"use client";
import React from 'react';
import { motion } from 'framer-motion';
import './Aboutabout.scss';

const Aboutabout = () => {
  return (
    <section className="about-details-section">
      <div className="container_about_about">
        
        {/* Top Cards Section: Vision & Mission */}
        <div className="vision-mission-grid">
          <motion.div 
            className="info-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="icon-circle">
              <img src="/images/vionsIcon.png" alt="Vision" />
            </div>
            <h2>VISION</h2>
            <p>
              To be the most trusted global partner for compliance-driven industrial 
              and healthcare facilities—enabling faster launches, safer operations, 
              and sustainable growth.
            </p>
          </motion.div>

          <motion.div 
            className="info-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="icon-circle">
              <img src="/images/missionIcon.png" alt="Mission" />
            </div>
            <h2>MISSION</h2>
            <p>
              Our mission is to empower industries to establish strong, credible brands 
              through clear strategic direction and market-focused planning. Biosafe 
              is committed to supporting organizations in developing efficient, 
              compliant, and cost-effective infrastructure while implementing 
              systematic processes that enable sustainable growth, operational 
              excellence, and long-term success in competitive global markets.
            </p>
          </motion.div>
        </div>

        {/* Bottom Statement Section */}


      </div>
    </section>
  );
};

export default Aboutabout;