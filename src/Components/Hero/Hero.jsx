

"use client";
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import './Hero.scss';

const Hero = () => {

  /* ONLY NEW CODE */
  const [heroImg, setHeroImg] = useState("/images/heroIcon.png");

  useEffect(() => {
    const updateHeroImage = () => {
      if (window.innerWidth <= 430) {
        setHeroImg("/images/heroIconMobile.png"); // mobile image
      } else {
        setHeroImg("/images/heroIcon.png"); // desktop image
      }
    };

    updateHeroImage();
    window.addEventListener("resize", updateHeroImage);

    return () => window.removeEventListener("resize", updateHeroImage);
  }, []);

  // Animation Variants
  const rotateAnimation = {
    animate: {
      rotate: [0, 360],
      transition: {
        duration: 3,
        ease: 'linear',
        repeat: Infinity,
      },
    },
  };

  const floatAnimation = {
    animate: {
      y: [0, -20, 0],
      transition: {
        duration: 2,
        ease: "easeInOut",
        repeat: Infinity,
      },
    },
  };

  return (
    <section className="hero-section">
      <div className="hero-container">

        <div className="hero-content">

          {/* <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="welcome-badge"
          >
            WELCOME TO BIOSAFE
          </motion.div> */}

          <motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  className="welcome-badge"
>
  <span className="badge-left">WELCOME TO</span>
  <span className="badge-right">BIOSAFE</span>
</motion.div>

          <motion.h1
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            CONCEPT TO <br />
            COMMISIONING <br />
            SOLUTION PARTNER
          </motion.h1>
        </div>

        <div className="hero_icon_section">
          <div className="heroIconWrapper">
            <img src={heroImg} alt="" />
          </div>
        </div>

      </div>

      <div className="hex-shape shape-1"></div>
      <div className="hex-shape shape-2"></div>
    </section>
  );
};

export default Hero;