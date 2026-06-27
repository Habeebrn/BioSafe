// "use client";

// import React from 'react';
// import { motion } from 'framer-motion';
// import './ContactConnect.scss';

// const ContactConnect = () => {
//   return (
//     <section className="contact-connect-section">
//       <div className="container">
//         <motion.div 
//           className="connect-content"
//           initial={{ opacity: 0, y: 40 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8, ease: "easeOut" }}
//         >
//           <h2 className="connect-title">Turn your goals into reality</h2>
//           <p className="connect-subtitle">
//             With just a few clicks, get the financial support you need to grow and succeed
//           </p>

//           <div className="button-group">
//             <motion.button 
//               className="btn btn-primary"
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//             >
//               Get funding
//             </motion.button>
//             <motion.button 
//               className="btn btn-secondary"
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//             >
//               Learn more
//             </motion.button>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default ContactConnect;

"use client";

import React from 'react';
import { motion } from 'framer-motion';
import './ContactConnect.scss';

const ContactConnect = () => {

  const openWhatsApp = () => {
    const message = encodeURIComponent(
      "Hello Biosafe Team, I would like to discuss my project requirements."
    );

    window.open(
      `https://wa.me/971XXXXXXXXX?text=${message}`, // replace with your number
      "_blank"
    );
  };

  const goToAbout = () => {
    window.location.href = "/about";
  };

  return (
    <section className="contact-connect-section">
      <div className="container">
        <motion.div
          className="connect-content"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >

          <h2 className="connect-title">
            Turn Your Vision Into a Compliant Reality
          </h2>

          <p className="connect-subtitle">
            From concept planning to commissioning, Biosafe helps industries
            build compliant, efficient, and future-ready facilities worldwide.
          </p>

          <div className="button-group">

            <motion.button
              className="btn btn-primary"
              onClick={openWhatsApp}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Your Project
            </motion.button>

            <motion.button
              className="btn btn-secondary"
              onClick={goToAbout}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Learn About Biosafe
            </motion.button>

          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default ContactConnect;