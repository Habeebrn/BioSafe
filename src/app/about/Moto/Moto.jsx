"use client";
import React from 'react';
import { motion } from 'framer-motion';
import './Moto.scss';

const Moto = () => {
  return (
    <section className="moto-section">
      <div className="container">
        <motion.div 
          className="moto-content"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>
            We are a solution partner for our clients and a <br />
            growth platform for our associates.
          </h2>
          <div className="decorative-circle"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Moto;