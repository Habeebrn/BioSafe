"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './ContactFaq.scss';

const faqData = [
  {
    id: 1,
    question: "Which industries does Biosafe support?",
    answer: "Biosafe supports pharmaceutical manufacturing, hospitals, medical devices, laboratories, food processing, cleanroom facilities, and advanced industrial infrastructure projects."
  },
  {
    id: 2,
    question: "What does Concept to Commissioning mean?",
    answer: "It means Biosafe supports your project from initial feasibility, budgeting, compliance planning, infrastructure design, procurement coordination, execution, validation, and final operational commissioning."
  },
  {
    id: 3,
    question: "Does Biosafe support regulatory compliance?",
    answer: "Yes. Our team supports GMP compliance, regulatory documentation, licensing support, validation planning, and operational readiness based on industry and regional requirements."
  },
  {
    id: 4,
    question: "Does Biosafe handle international projects?",
    answer: "Yes. Biosafe operates from Abu Dhabi and India, with global support networks and manufacturing partnerships across the UK, USA, Germany, and China."
  },
  {
    id: 5,
    question: "Can Biosafe support startups as well as large enterprises?",
    answer: "Yes. We work with startups, expanding businesses, industrial groups, healthcare operators, consultants, and multinational organizations."
  },
  {
    id: 6,
    question: "How do I start a project with Biosafe?",
    answer: "You can contact our team through WhatsApp, email, or the inquiry form. We begin by understanding your goals, market requirements, compliance needs, and project scope."
  }
];

const ContactFaq = () => {
  const [activeId, setActiveId] = useState(1);

  const toggleAccordion = (id) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <section className="contact-faq-section">
      <div className="container">
        <div className="faq-wrapper">
          
          {/* Left Content */}
          <motion.div 
            className="faq-content-left"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="badge">FAQs</span>
            <h2>Still have questions?</h2>
            <p>Explore common questions about Biosafe’s consulting, compliance, facility development, and global project execution services.
</p>
            
            {/* Decorative Color Bars */}
            <div className="color-bars">
              {[...Array(12)].map((_, i) => (
                <span key={i} className={`bar bar-${i + 1}`}></span>
              ))}
            </div>
          </motion.div>

          {/* Right Accordion */}
          <div className="faq-accordion-right">
            {faqData.map((item) => (
              <div 
                key={item.id} 
                className={`faq-item ${activeId === item.id ? 'active' : ''}`}
              >
                <button 
                  className="faq-question" 
                  onClick={() => toggleAccordion(item.id)}
                  aria-expanded={activeId === item.id}
                >
                  <span className="q-text">{item.id}. {item.question}</span>
                  <span className="toggle-icon">
                    {activeId === item.id ? '−' : '+'}
                  </span>
                </button>

                <AnimatePresence>
                  {activeId === item.id && (
                    <motion.div 
                      className="faq-answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="answer-inner">
                        <p>{item.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactFaq;