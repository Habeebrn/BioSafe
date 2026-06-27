"use client";
import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { motion, AnimatePresence } from 'framer-motion';
import { LuChevronDown } from 'react-icons/lu';

// Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import './Blog.scss';

const AccordionItem = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="accordion-item">
      <button className="accordion-header" onClick={() => setIsOpen(!isOpen)}>
        <span className={`icon-box ${isOpen ? 'open' : ''}`}>
          <LuChevronDown />
        </span>
        <span className="accordion-title">{title}</span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="accordion-content"
          >
            <p>{content}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Blog = () => {
  const blogData = [
    {
      title: "WORLD-CLASS AUTOMATED FACILITY FOR MOLECULAR DIAGNOSTICS MANUFACTURING",
      description: "At ubio, we are revolutionizing contract manufacturing for molecular diagnostics with our cutting-edge automated facility, engineered for high precision, scalability, and compliance with global quality standards.",
      points: [
        { title: "Key Highlights:", content: "Fully automated production lines, ISO 13485 compliance, and real-time quality monitoring systems." },
        { title: "Unparalleled Manufacturing Capacity", content: "Our facility is designed to handle high-volume demands with 24/7 automated operations." }
      ]
    },
    {
      title: "COMING SOON: POCT FOR THE VETERINARY SEGMENT!!",
      description: "ubio is set to transform veterinary diagnostics with the upcoming launch of our Point-of-Care Testing (POCT) platform a game-changer for rapid, on-site molecular testing in animal healthcare.",
      points: [
        { title: "Why Choose ubio's Veterinary POCT?", content: "Delivers lab-quality results in minutes, portable design, and easy-to-use interface for clinic environments." },
        { title: "Global Reach", content: "Expanding our diagnostic excellence to help veterinary professionals worldwide." }
      ]
    },
    // Add more objects here to see the slider in action
  ];

  return (
    <section className="blog-section">
      <div className="section-header">
        <span className="badge">Upcoming Events & News</span>
      </div>

      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={30}
        slidesPerView={1}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        breakpoints={{
          1024: { slidesPerView: 2 }
        }}
        className="blog-swiper"
      >
        {blogData.map((blog, index) => (
          <SwiperSlide key={index}>
            <div className="blog-card">
              <h2 className="card-main-title">{blog.title}</h2>
              <p className="card-main-desc">{blog.description}</p>
              
              <div className="accordion-group">
                {blog.points.map((point, idx) => (
                  <AccordionItem key={idx} title={point.title} content={point.content} />
                ))}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Blog;