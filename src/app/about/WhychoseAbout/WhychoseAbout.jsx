// "use client";
// import React from 'react';
// import { motion } from 'framer-motion';
// import './WhychoseAbout.scss';

// const WhychoseAbout = () => {
//   return (
//     <section className="why-choose-about">
//       <div className="container">


//                 {/* Right Side: Image touches the side wall */}
//         <div className="visual-side">

//           <div className="visualSideImgWrapper">

        
        
//           <img 
//             src="/images/aboutIMg.png" 
//             alt="Strategic Partner" 
//             className="right-wall-img"
//           />

//             </div>
//         </div>

        
        
//         {/* Left Side: Content stays within padding */}
//         <div className="content-side">
//           <div className="badge">Why Choose BIOSAFE</div>
          
//           <motion.h2
//             initial={{ opacity: 0, x: -30 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.6 }}
//           >
//             Your Strategic Partner in <br />
//             Regulated Industry Success
//           </motion.h2>
          
//           <p className="description">
//             We don't just deliver projects—we create value, ensure compliance, and 
//             build long-term partnerships. Whether you're a client or an associate, 
//             working with Biosafe gives you unmatched access to expertise, 
//             opportunity, and efficiency.
//           </p>

//           <motion.h3
//              initial={{ opacity: 0, x: -30 }}
//              whileInView={{ opacity: 1, x: 0 }}
//              transition={{ duration: 0.6, delay: 0.2 }}
//           >
//             Leadership & Team
//           </motion.h3>
          
//           <p className="description">
//             Our strength lies in a multidisciplinary team of over 20+ experienced 
//             industry experts who bring deep knowledge across manufacturing, 
//             healthcare infrastructure, regulatory compliance, engineering, and 
//             market development.
//           </p>
//         </div>



//       </div>
//     </section>
//   );
// };

// export default WhychoseAbout;


"use client";
import React from 'react';
import { motion } from 'framer-motion';
import './WhychoseAbout.scss';

const WhychoseAbout = () => {
  // Rubberband Spring Physics configured safely from Right to Left
  const rubberBandVariants = {
    hidden: { 
      opacity: 0, 
      x: "100%" // Safely waiting hidden out on the right side
    },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { 
        type: "spring",
        stiffness: 95,   // Rushes onto the screen quickly
        damping: 12,     // Gives that crisp rubberband "giggle" snap back and forth
        mass: 1.2,
        duration: 0.8
      }
    }
  };

  return (
    // FIX: We put the scroll listener on the parent section element.
    // This element is already sitting inside the normal page flow, 
    // so the browser instantly detects when the user scrolls to it!
    <motion.section 
      className="why-choose-about"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }} // Fires immediately when 15% of the section is visible
    >
      {/* The inner container inherits the "visible" state and executes the spring animation flawlessly */}
      <motion.div 
        className="container"
        variants={rubberBandVariants}
      >
        {/* Right Side: Image touches the side wall */}
        <div className="visual-side">
          <div className="visualSideImgWrapper">
            <img 
              src="/images/aboutIMg.png" 
              alt="Strategic Partner" 
              className="right-wall-img"
            />
          </div>
        </div>

        {/* Left Side: Content stays within padding */}
        <div className="content-side">
          <div className="badge">Why Choose BIOSAFE</div>
          
          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            Your Strategic Partner in <br />
            Regulated Industry Success
          </motion.h2>
          
          <p className="description">
            We don't just deliver projects—we create value, ensure compliance, and 
            build long-term partnerships. Whether you're a client or an associate, 
            working with Biosafe gives you unmatched access to expertise, 
            opportunity, and efficiency.
          </p>

          <motion.h3
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.6, delay: 0.2 }}
          >
            Leadership & Team
          </motion.h3>
          
          <p className="description">
            Our strength lies in a multidisciplinary team of over 20+ experienced 
            industry experts who bring deep knowledge across manufacturing, 
            healthcare infrastructure, regulatory compliance, engineering, and 
            market development.
          </p>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default WhychoseAbout;