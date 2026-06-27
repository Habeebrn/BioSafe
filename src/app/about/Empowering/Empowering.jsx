// "use client";

// import React from "react";
// import { motion } from "framer-motion";
// import "./Empowering.scss";

// const Empowering = () => {
//   return (
//     <section className="empowering-section">
//       <motion.div
//         className="empowering-card"
//         initial={{ opacity: 0, y: 40 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         transition={{ duration: 0.7 }}
//       >
//         {/* LEFT CONTENT */}
//         <div className="content-side">
//           <h2>
//             Empowering Clients.
//             <br />
//             Enabling Partners.
//             <br />
//             Executing Excellence.
//           </h2>

//           <p>
//             We follow a collaborative, transparent, and value-driven
//             approach that ensures successful outcomes for both our
//             clients and associated members. Whether you're an
//             industry leader, a startup, a technical consultant,
//             or a global vendor—our approach is designed to create
//             synergy, trust, and long-term growth.
//           </p>
//         </div>

//         {/* RIGHT IMAGE */}
//         <div className="image-side">
//           <img
//             src="/images/empoweringImg.jpeg"
//             alt="Empowering"
//           />
//         </div>
//       </motion.div>
//     </section>
//   );
// };

// export default Empowering;


"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import "./Empowering.scss";

// Sub-component using a Ghost Layout to preserve text wrap boundaries across responsive breakpoints
const TypewriterTitle = ({ isHovered }) => {
  const line1 = Array.from("Empowering Clients.");
  const line2 = Array.from("Enabling Partners.");
  const line3 = Array.from("Executing Excellence.");

  const containerVariants = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.025, // Controls typewriter speed per letter
      }
    }
  };

  const letterVariants = {
    initial: { opacity: 0 },
    animate: { 
      opacity: 1,
      transition: { duration: 0.01 } 
    }
  };

  // Standard fallback layout when not active
  if (!isHovered) {
    return (
      <h2>
        Empowering Clients.
        <br />
        Enabling Partners.
        <br />
        Executing Excellence.
      </h2>
    );
  }

  return (
    <h2 className="typewriter-container" style={{ position: "relative" }}>
      {/* 1. Ghost Text Layer: Invisible but maintains exact multi-line space constraints */}
      <span style={{ opacity: 0, pointerEvents: "none", userSelect: "none", display: "block" }} aria-hidden="true">
        Empowering Clients.
        <br />
        Enabling Partners.
        <br />
        Executing Excellence.
      </span>

      {/* 2. Active Text Layer: Absolutely positioned over the ghost blueprint to animate letters seamlessly */}
      <motion.span
        variants={containerVariants}
        initial="initial"
        animate="animate"
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "block" }}
      >
        {line1.map((char, index) => (
          <motion.span key={`l1-${index}`} variants={letterVariants}>{char}</motion.span>
        ))}
        <br />
        {line2.map((char, index) => (
          <motion.span key={`l2-${index}`} variants={letterVariants}>{char}</motion.span>
        ))}
        <br />
        {line3.map((char, index) => (
          <motion.span key={`l3-${index}`} variants={letterVariants}>{char}</motion.span>
        ))}
      </motion.span>
    </h2>
  );
};

const Empowering = () => {
  const [isHovered, setIsHovered] = useState(false);

  // Rubberband Spring Physics configured from LEFT to RIGHT
  const leftToRightRubberBand = {
    hidden: { 
      opacity: 0, 
      x: "-100%" // Safely waiting off-screen on the LEFT side
    },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { 
        type: "spring",
        stiffness: 95,   // Snaps container forward fast
        damping: 12,     // Generates the elastic rubberband wiggle
        mass: 1.2,
        duration: 0.8
      }
    }
  };

  return (
    // We attach the intersection viewport listener directly to the outer section stream
    <motion.section 
      className="empowering-section"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }} // Triggers immediately when 15% of the section is visible
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => setIsHovered(true)} // Support touch devices without native hover states
    >
      <motion.div
        className="empowering-card"
        variants={leftToRightRubberBand}
      >
        {/* LEFT CONTENT */}
        <div className="content-side">
          {/* Managed via isolated ghost typewriter layout tracking card state context */}
          <TypewriterTitle isHovered={isHovered} />

          <p>
            We follow a collaborative, transparent, and value-driven
            approach that ensures successful outcomes for both our
            clients and associated members. Whether you're an
            industry leader, a startup, a technical consultant,
            or a global vendor—our approach is designed to create
            synergy, trust, and long-term growth.
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="image-side">
          <img
            src="/images/empoweringImg.jpeg"
            alt="Empowering"
          />
        </div>
      </motion.div>
    </motion.section>
  );
};

export default Empowering;