"use client";
import React from 'react';
import { motion } from 'framer-motion';
import './ServiceDetail.scss';

const ServiceDetail3 = () => {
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
            Medical Devices <br /> Manufacturing
          </motion.h2>
          
          <p>
            
           Medical device manufacturing demands ISO and GMP compliant environments ensuring precision, product safety, and traceability. Facilities must maintain controlled production areas, strict quality management systems, validated processes, documentation accuracy, and global regulatory compliance.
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
                    src="/images/serviceDetail/MedicalDevicesManufacturing.png" 
                    alt=" MedicalDevicesManufacturing" 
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

export default ServiceDetail3;