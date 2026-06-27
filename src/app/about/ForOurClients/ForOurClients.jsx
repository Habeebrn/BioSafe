


// "use client";

// import React from 'react';
// import { motion } from 'framer-motion';
// import './ForOurClients.scss';

// const ForOurClients = () => {
//   const clientSteps = [
//     {
//       id: "01",
//       title: "We Listen First",
//       desc: "Every project begins by deeply understanding your goals, needs, market dynamics, and regulatory challenges. Your vision becomes our blueprint.",
//       icon: "/images/oneIcon.png",
//       contentIcon: "/images/listenIcon.png" // Replace with your target vector image path
//     },
//     {
//       id: "02",
//       title: "We Design Smart Solutions",
//       desc: "We offer strategic planning, budgeting, compliance support, and infrastructure design customized to your industry—be it Pharma, Hospitals, Medical Devices, Labs, F&B, or Microelectronics.",
//       icon: "/images/twoIcon.png",
//       contentIcon: "/images/designFirst.png" // Replace with your target vector image path
//     },
//     {
//       id: "03",
//       title: "We Execute with Precision",
//       desc: "From facility setup to market launch, our team ensures timely execution, cost-efficiency, and regulatory compliance across all stages.",
//       icon: "/images/threeIcon.png",
//       contentIcon: "/images/precision.png" // Replace with your target vector image path
//     },
//     {
//       id: "04",
//       title: "We Stay with You",
//       desc: "From facility setup to market launch, our team ensures timely execution, cost-efficiency, and regulatory compliance across all stages.",
//       icon: "/images/fouricon.png",
//       contentIcon: "/images/staywithIcon.png" // Replace with your target vector image path
//     }
//   ];

//   // Flower Petal Reveal Orchestration Math
//   const cardVariants = {
//     hidden: (index) => {
//       const xVector = index % 2 === 0 ? -80 : 80; // Sweeps left/right based on column
//       const yVector = index < 2 ? -50 : 50;       // Sweeps top/bottom based on row
//       return {
//         opacity: 0,
//         scale: 0.5,
//         x: xVector,
//         y: yVector,
//         filter: "blur(4px)"
//       };
//     },
//     visible: {
//       opacity: 1,
//       scale: 1,
//       x: 0,
//       y: 0,
//       filter: "blur(0px)",
//       transition: {
//         type: "spring",
//         stiffness: 70,
//         damping: 15,
//         mass: 1.1
//       }
//     }
//   };

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.15,
//         delayChildren: 0.1
//       }
//     }
//   };

//   return (
//     <section className="for-clients-section">
//       <motion.div 
//         className="container"
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true, margin: "-10% 0px" }}
//         variants={containerVariants}
//       >
//         <motion.div 
//           className="section-header"
//           variants={{
//             hidden: { opacity: 0, y: -20 },
//             visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
//           }}
//         >
//           <div className="title-badge">For Our Clients</div>
//         </motion.div>

//         <div className="clients-grid">
//           {clientSteps.map((step, index) => (
//             <motion.div 
//               key={step.id}
//               className="client-card"
//               custom={index}
//               variants={cardVariants}
//               whileHover={{ 
//                 y: -6,
//                 scale: 1.015,
//                 boxShadow: "0 20px 40px rgba(36, 122, 112, 0.18)",
//                 transition: { duration: 0.3, ease: "easeOut" }
//               }}
//             >
//               {/* Target Top-Left Content Context Icon */}
//               <div className="card-icon-wrapper">
//                 <img src={step.contentIcon} alt={`${step.title} icon`} />
//               </div>

//               <div className="card-content">
//                 <h3>{step.title}</h3>
//                 <p>{step.desc}</p>
//               </div>
              
//               {/* Fixed Cut-Out Watermark Background Numbers */}
//               <div className="number-bg">
//                 <img src={step.icon} alt={step.id} />
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </motion.div>
//     </section>
//   );
// };

// export default ForOurClients;



"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './ForOurClients.scss';

// Sub-component using a Ghost Layout to preserve text wrap boundaries on mobile
const TypewriterTitle = ({ text, isHovered }) => {
  const letters = Array.from(text);

  const containerVariants = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.03, // Controls typewriter speed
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

  // Standard fallback when not active
  if (!isHovered) {
    return <h3 className="client-card-title">{text}</h3>;
  }

  return (
    <h3 className="client-card-title typewriter-container">
      {/* 1. Ghost Text: Invisible but preserves exact multi-line space on mobile */}
      <span className="ghost-text" aria-hidden="true">
        {text}
      </span>

      {/* 2. Active Text: Animated layer absolutely positioned directly over the ghost layout */}
      <motion.span
        className="typing-text"
        variants={containerVariants}
        initial="initial"
        animate="animate"
      >
        {letters.map((char, index) => (
          <motion.span key={index} variants={letterVariants}>
            {char}
          </motion.span>
        ))}
      </motion.span>
    </h3>
  );
};

const ForOurClients = () => {
  const [activeCard, setActiveCard] = useState(null);

  const clientSteps = [
    {
      id: "01",
      title: "We Listen First",
      desc: "Every project begins by deeply understanding your goals, needs, market dynamics, and regulatory challenges. Your vision becomes our blueprint.",
      icon: "/images/oneIcon.png",
      contentIcon: "/images/listenIcon.png"
    },
    {
      id: "02",
      title: "We Design Smart Solutions",
      desc: "We offer strategic planning, budgeting, compliance support, and infrastructure design customized to your industry—be it Pharma, Hospitals, Medical Devices, Labs, F&B, or Microelectronics.",
      icon: "/images/twoIcon.png",
      contentIcon: "/images/designFirst.png"
    },
    {
      id: "03",
      title: "We Execute with Precision",
      desc: "From facility setup to market launch, our team ensures timely execution, cost-efficiency, and regulatory compliance across all stages.",
      icon: "/images/threeIcon.png",
      contentIcon: "/images/precision.png"
    },
    {
      id: "04",
      title: "We Stay with You",
      desc: "From facility setup to market launch, our team ensures timely execution, cost-efficiency, and regulatory compliance across all stages.",
      icon: "/images/fouricon.png",
      contentIcon: "/images/staywithIcon.png"
    }
  ];

  const cardVariants = {
    hidden: (index) => {
      const xVector = index % 2 === 0 ? -80 : 80;
      const yVector = index < 2 ? -50 : 50;
      return {
        opacity: 0,
        scale: 0.5,
        x: xVector,
        y: yVector,
        filter: "blur(4px)"
      };
    },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      y: 0,
      filter: "blur(0px)",
      transition: {
        type: "spring",
        stiffness: 70,
        damping: 15,
        mass: 1.1
      }
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  return (
    <section className="for-clients-section">
      <motion.div 
        className="container"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10% 0px" }}
        variants={containerVariants}
      >
        <motion.div 
          className="section-header"
          variants={{
            hidden: { opacity: 0, y: -20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
          }}
        >
          <div className="title-badge">For Our Clients</div>
        </motion.div>

        <div className="clients-grid">
          {clientSteps.map((step, index) => (
            <motion.div 
              key={step.id}
              className="client-card"
              custom={index}
              variants={cardVariants}
              onMouseEnter={() => setActiveCard(index)}
              onMouseLeave={() => setActiveCard(null)}
              onTouchStart={() => setActiveCard(index)}
              whileHover={{ 
                y: -6,
                scale: 1.015,
                boxShadow: "0 20px 40px rgba(36, 122, 112, 0.18)",
                transition: { duration: 0.3, ease: "easeOut" }
              }}
            >
              <div className="card-icon-wrapper">
                <img src={step.contentIcon} alt={`${step.title} icon`} />
              </div>

              <div className="card-content">
                <TypewriterTitle text={step.title} isHovered={activeCard === index} />
                <p>{step.desc}</p>
              </div>
              
              <div className="number-bg">
                <img src={step.icon} alt={step.id} />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default ForOurClients;