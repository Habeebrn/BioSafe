"use client";
import React from 'react';
import { motion } from 'framer-motion';
import './ServiceDetail2.scss';

const ServiceDetail6 = () => {
  return (
    <section className="service-detail-section">
      <div className="container">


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
                    src="/images/serviceDetail/Microelectronics.png" 
                    alt="Microelectronics" 
                    className="main-service-img"
                  />
                </div>
             {/* </div> */}
          </div>
        </div>


        
        {/* Left Column: Content */}
        <div className="content-side">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            Microelectronics
          </motion.h2>
          
          <p>
            Microelectronics manufacturing requires ultra-clean environments, strict particulate control, stable temperature and humidity conditions. Facilities must maintain high-precision contamination control, reliable utilities, and advanced cleanroom infrastructure.
          </p>
          
          <button className="view-more-btn">View More</button>
        </div>

        {/* Right Column: Visuals */}
      

      </div>
    </section>
  );
};

export default ServiceDetail6;