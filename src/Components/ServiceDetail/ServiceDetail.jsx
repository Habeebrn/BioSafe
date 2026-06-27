"use client";
import React from 'react';
import { motion } from 'framer-motion';
import './ServiceDetail.scss';

const ServiceDetail = () => {
  return (
    <section className="service-detail-section">
      <div className="container">
        
        {/* Left Column: Content */}
        <div className="content-side">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            Pharmaceutical <br /> Manufacturing
          </motion.h2>
          
          <p>
            Pharmaceutical facilities must follow strict GMP standards, 
            contamination control, validated processes, and regulatory 
            compliance. Industries must ensure product safety, quality 
            consistency, cleanroom environments, controlled utilities, 
            documentation, and reliable production systems meeting 
            international pharmaceutical regulations.
          </p>

          
          
          <button className="view-more-btn">View More</button>
        </div>

        {/* Right Column: Visuals */}
        <div className="visual-side">
          {/* Molecular Grid Background */}
          <div className="net-background">
            <img src="/images/serviceBg.png" alt="Net Decoration" />
          </div>

          {/* Shield Image Container */}
          <div className="shield-container">
             {/* <div className="shield-border"> */}
                <div className="shield-inner">
                  <img 
                    src="/images/serviceDetail/PharmaceuticalManufacturing.png"
                    alt="Pharmaceutical Manufacturing" 
                    className="main-service-img"
                  />
                </div>
             {/* </div> */}
          </div>
        </div>

      </div>
    </section>
  );
};

export default ServiceDetail;