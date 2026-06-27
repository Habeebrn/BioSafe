"use client";

import React from 'react';
import { motion } from 'framer-motion';
import './ContactCatogories.scss';

const categories = [
  {
    title: "General Inquiries",
    description: "For project discussions, service inquiries, or business guidance.",
    icon: "🎧",
    message: "Hello Biosafe Team, I would like to discuss General Inquiries."
  },
  {
    title: "Partnerships",
    description: "For global vendors, consultants, investors, or strategic collaborations.",
    icon: "👥",
    message: "Hello Biosafe Team, I am interested in Partnership opportunities."
  },
  {
    title: "Project & Compliance",
    description: "For facility planning, regulatory compliance, validation, and execution.",
    icon: "🏛️",
    message: "Hello Biosafe Team, I would like to discuss Project & Compliance requirements."
  },
  {
    title: "Technical Support",
    description: "For operational support, technical consultation, or implementation assistance.",
    icon: "⚙️",
    message: "Hello Biosafe Team, I need Technical Support."
  }
];

const ContactCategories = () => {


  const handleWhatsApp = (message) => {
  const phoneNumber = "971XXXXXXXXX"; // your WhatsApp number
  const encodedMessage = encodeURIComponent(message);

  window.open(
    `https://wa.me/${phoneNumber}?text=${encodedMessage}`,
    "_blank"
  );
};



  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    },
  };

  return (
    <section className="contact-categories">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="badge">Categories</span>
          <h2>Connect with Us Based on Your Needs</h2>
          <p>Whether it's general inquiries, support, partnerships, or media, we're here to help.</p>
        </motion.div>

        <motion.div 
          className="categories-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {categories.map((item, index) => (
            <motion.div 

             onClick={() => handleWhatsApp(item.message)}
  style={{ cursor: "pointer" }}

  
              key={index} 
              className="category-card"
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
            >
              <div className="icon-box">
                {item.icon}
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ContactCategories;