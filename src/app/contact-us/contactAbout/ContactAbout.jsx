"use client"; // <--- Add this line first


import React from 'react';
import { motion } from 'framer-motion';
import './ContactAbout.scss';

const ContactAbout = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  return (
    <section className="contact-about-section">
      <div className="container">
        <motion.div 
          className="header-content"
          {...fadeInUp}
        >
          {/* <h2>Have any question?</h2>
          <p>Whether it's a question, suggestion, or feedback, we're just a message away</p> */}
           <h2>Let’s Discuss Your Project</h2>

  <p>
    Whether you're planning a pharmaceutical facility, healthcare infrastructure, 
    regulatory expansion, or industrial setup—our team is ready to guide you 
    from concept to commissioning with clarity, compliance, and confidence.
  </p>

        </motion.div>

        <div className="content-grid">
          <motion.div 
            className="image-container"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img src="/images/contactAbout/contactAboutImg.jpg" alt="Contact Us" />
          </motion.div>

          <motion.div 
            className="form-container"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="input-group">
                <label>Full name</label>
                <div className="input-wrapper">
                  <span className="icon">👤</span>
                  <input type="text" placeholder="Enter your full name" />
                </div>
              </div>

              <div className="input-group">
                <label>Email address</label>
                <div className="input-wrapper">
                  <span className="icon">✉️</span>
                  <input type="email" placeholder="Enter your business email" />
                </div>
              </div>

              <div className="input-group">
                <label>Drop a quick message</label>
                <div className="input-wrapper textarea-wrapper">
                  <span className="icon">✏️</span>
                  <textarea placeholder="Tell us about your project requirements..."></textarea>
                </div>
              </div>

              <button type="submit" className="submit-btn">
                Send message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactAbout;