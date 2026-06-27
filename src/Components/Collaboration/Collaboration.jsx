"use client";
import React from 'react';
import { motion } from 'framer-motion';
import './Collaboration.scss';

const Collaboration = () => {
  return (
    <section className="collaboration-section">
      <div className="collaboration-container">
        
        {/* Content Box (Teal Box) */}
        <motion.div 
          className="content-box"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>Strategic Collaboration Network</h2>
          <p>
            We believe exceptional projects are built through strong partnerships and proven expertise. 
            We carefully select industry-leading consultants, certified manufacturers, and specialized 
            technical partners based on their experience, quality standards, innovation, and regulatory 
            knowledge. This trusted collaboration network enables Biosafe to deliver reliable, compliant, 
            and cost-effective solutions while ensuring our clients benefit from world-class expertise 
            and efficient project execution.
          </p>
          <button className="view-more-btn">View More</button>
        </motion.div>

        {/* Handshake & City Image */}
        <div className="image-wrapper">
          <img 
            src="/images/collaboration.png" 
            alt="Strategic Collaboration Handshake" 
            className="collab-image"
          />
        </div>

      </div>
    </section>
  );
};

export default Collaboration;