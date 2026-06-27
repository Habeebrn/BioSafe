"use client";
import React from 'react';
import { motion } from 'framer-motion';
import './CoreValues.scss';

const CoreValues = () => {

  const services = [
    {
      id: 1,
      // title: "Concept & Feasibility",
      // desc: "Scope, budget, timeline, ROI, risk mapping",
      position: "top-left",
      icon: "/images/ourServiceIcons/conseptIcon.png", // Replace with your icon path
    },
    {
      id: 2,
      // title: "Compliance & Licensing",
      // desc: "Approvals, documentation, regulatory readiness",
      position: "top-right",
      icon: "/images/ourServiceIcons/complainsIcon.png", 
    },
    {
      id: 3,
      // title: "Infrastructure Setup",
      // desc: "Facility design, cleanrooms, MEP, procurement coordination",
      position: "mid-left",
      icon:"/images/ourServiceIcons/infrastructureIcon.png", 
    },
    {
      id: 4,
      // title: "Operations Planning",
      // desc: "Manpower, SOP structure, workflow design, resource planning",
      position: "mid-right",
      icon: "/images/ourServiceIcons/operationPlanningIocn1.png", 
    },
    {
      id: 5,
      // title: "Branding & Market",
      // desc: "Go-to-market, product positioning, launch planning",
      position: "bottom-left",
      icon: "/images/ourServiceIcons/bradingIcon.png", 
    },
    {
      id: 6,
      // title: "Ongoing Support",
      // desc: "• Audits • Optimization • Expansion strategy",
      position: "bottom-right",
      icon: "/images/ourServiceIcons/ongoingIcon.png", 
    },
  ];



  return (
    <section className="core-values-section">
      <div className="section-title">
        <span>OUR SERVICES</span>
      </div>

      {/* <div className="values-container">
  
        <img src="/images/corevalues3.png" alt="Structure" className="structure-bg" />

 

<div className="center-logo">


  <motion.img
    src="/images/ourServiceIcons/outer_circles.png"
    alt="outer rotation"
    className="outer-rotating-circle"
    animate={{
      rotate: -360,
    }}
    transition={{
      duration: 35,
      repeat: Infinity,
      ease: "linear",
    }}
  />


  <motion.img
    src="/images/ourServiceIcons/inner_circle.png"
    alt="inner rotation"
    className="rotating-circle"
    animate={{
      rotate: 360,
    }}
    transition={{
      duration: 18,
      repeat: Infinity,
      ease: "linear",
    }}
  />


  <img
    src="/images/bioSafeICon.png"
    alt="logo"
    className="main-logo"
  />

</div>



   

        {services.map((item) => (
          <div key={item.id} className={`branch-content ${item.position}`}>
            <div className="icon-wrapper">
              <img src={item.icon}  />
            </div>
            <div className="text-box">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div> */}


      <div className="values-container">
  {/* The Center Logo & Rotating Circles */}
  <div className="center-logo">
    {/* This is now the furthest back */}
    <motion.img
      src="/images/ourServiceIcons/outer_circles.png"
      alt="outer rotation"
      className="outer-rotating-circle"
      animate={{ rotate: -360 }}
      transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
    />

    <motion.img
      src="/images/ourServiceIcons/inner_circle.png"
      alt="inner rotation"
      className="rotating-circle"
      animate={{ rotate: 360 }}
      transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
    />

    <img
      src="/images/bioSafeICon.png"
      alt="logo"
      className="main-logo"
    />
  </div>

  {/* Background Structure Image - Now placed to sit over the outer circle */}
  <img src="/images/corevalues3.png" alt="Structure" className="structure-bg" />

  {/* Mapping the content branches */}
  {services.map((item) => (
    <div key={item.id} className={`branch-content ${item.position}`}>
      <div className="icon-wrapper">
        <img src={item.icon} alt={item.position} />
      </div>
      <div className="text-box">
        <h3>{item.title}</h3>
        <p>{item.desc}</p>
      </div>
    </div>
  ))}
</div>


    </section>
  );
};

export default CoreValues;


