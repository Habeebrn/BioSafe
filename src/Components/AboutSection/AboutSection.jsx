

"use client";
import React from 'react';
import { LuSettings, LuGlobe, LuFactory, LuDownload } from 'react-icons/lu';
import './AboutSection.scss';

import { motion } from 'framer-motion';
import About from './About';

const AboutSection = () => {


  const rotateAnimation = {
  animate: {
    rotate: [0, 360],
    transition: {
      duration: 3, // Speed of rotation
      ease: 'linear',
      repeat: Infinity,
    },
  },
};


  return (
    <section className="about-wrapper">
      {/* Top Stats Box - Overlapping Hero */}
      {/* <div className="stats-overlap-card">
        <div className="stats-content-left">
          <h3>Biosafe delivers end-to-end compliant solutions for healthcare and advanced manufacturing facilities worldwide
</h3>
          <p>Biosafe provides strategic consulting, facility planning, compliance support, and operational readiness for healthcare and manufacturing projects worldwide.
</p>
        </div>
        <div className="stats-grid-right">
          <div className="stat-item">
            <div className="itmeImg">
           
            <img src="/images/projectIcon.png" alt="" />

                </div>
            <span className="stat-title">Project Integration</span>
          </div>
          <div className="stat-item">
            <div className="itmeImg">
            <img src="/images/globalNetworkkkk.png" alt="" />
            </div>
            <span className="stat-title">Global Network</span>
          </div>
          <div className="stat-item">
            <div className="itmeImg">
            <img src="/images/industryexpert.png" alt="" />
            </div>
            <span className="stat-title">Industry Expertise</span>
          </div>
        </div>
      </div> */}

      <About/>

      {/* <div className="about-main-card">
        <div className="about-grid">
          
          <div className="images-stack-container">
            <div className="brochure-overlap-row">
              <div className="brochure-card">
                <div className="image-frame">
                   <img src="/images/aboutMain.jpg" alt="Certification" />
                </div>
              </div>
              
              <div className="brochure-card">
                <p className="brochure-label">Download Brochures</p>
                <div className="image-frame">
                   <img src="/images/aboutMain.jpg" alt="Brochure Thumbnail" />
                </div>
                <button className="download-btn"><LuDownload /></button>
              </div>
            </div>

            <div className="big-image-card">
               <img src="/images/aboutMain.jpg" alt="Laboratory Facility" />
            </div>
          </div>

          <div className="content-side">

          
           <div className="decorationAbout">
        
      
                   <motion.img 
                    src="/images/Union.png" 
                    alt="Molecular Structure" 
                    className="Hero-decor-bottomAbout"
                    variants={rotateAnimation}
                    animate="animate"
                  />
                </div>
  

      

            <span className="sub-tag">BIOSAFE FACILITY SOLUTIONS PARTNER</span>
            <p className="description">
             Biosafe is a comprehensive solution provider supporting manufacturers and healthcare organizations across pharmaceuticals, hospitals, medical devices, laboratories, food & beverage manufacturing, and microelectronics.
            </p>

                  <p className="description">
             We deliver end-to-end project solutions—from concept development and feasibility to infrastructure 
setup, commissioning, and operational readiness—ensuring clients achieve long-term, compliant, and profitable growth.
            </p>

                              <p className="description">
Backed by a global network of qualified consultants, strategic partners, and certified manufacturers, Biosafe helps clients select the most suitable and cost-effective solutions tailored to their region, budget, and regulatory needs.
            </p>

            <span className="sub-tag">Complete Solutions. One Accountable Partner.</span>

            <ul className="solutions-list">
              <li><strong>Concept & Feasibility:</strong> Scope, budget, timeline, ROI, risk mapping</li>
              <li><strong>Compliance & Licensing</strong>Approvals, documentation, regulatory readiness
</li>
              <li><strong>Infrastructure Setup:</strong> Facility design, cleanrooms, MEP, procurement coordination
</li>
<li><strong>Operations Planning:</strong> Manpower, SOP structure, workflow design, resource planning
</li>
<li><strong>Branding & Market :</strong> Go-to-market, product positioning, launch planning

</li>
<li><strong>Ongoing Support :</strong> Audits, optimization, expansion strategy

</li>
            </ul>
          </div>
        </div>
      </div> */}
    </section>
  );
};

export default AboutSection;