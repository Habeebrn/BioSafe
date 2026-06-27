

"use client";

import React, { useState } from "react";
import { FiArrowUpRight, FiPhone, FiMessageSquare } from "react-icons/fi";
import styles from "./ForAssociatedPartners.module.scss";


  const partnersData = [
    {
      id: 1,
      title: "We Value Expertise",
      tagline: "We partner with qualified consultants, engineers, vendors, and solution providers who bring specialized knowledge to each project.",
      image: "/images/b-01.png",
    },
    {
      id: 2,
      title: "We Offer Opportunities",
      tagline: "Through Biosafe's network, our partners gain regular project opportunities, technical exposure, and cross-regional collaboration.",
      image: "/images/b-02.jpg",
    },
    {
      id: 3,
      title: "We Work as One Team",
      tagline: "Transparent communication, mutual respect, and efficient coordination are at the heart of our project delivery model.",
      image: "/images/b-03.jpg",
    },
    {
      id: 4,
      title: "We Grow Together",
      tagline: "We believe in building relationships—not transactions. We empower our associates to grow alongside us as we expand into new regions and industries.",
      image: "/images/b-04.jpg",
    },
  ];






export default function ForAssociatedPartners() {
  // Set the 4th item (index 3, "Technology Transfer") as active by default to match the video start
  const [activeIndex, setActiveIndex] = useState(3);

  return (
    <section className={styles.sectionContainer}>


      <div className= {styles.sectionHeader}>
          <div className= {styles.titleBadge} >For Our Associated Partners</div>
        </div>
        

      <div className={styles.accordionWrapper}>
        {partnersData.map((partner, index) => {
          const isActive = index === activeIndex;

          return (
            <div
              key={partner.id}
              className={`${styles.cardItem} ${isActive ? styles.active : ""}`}
              onMouseEnter={() => setActiveIndex(index)}
            >
              {/* Background Image Container */}
              <div className={styles.imageContainer}>
                <img
                  src={partner.image}
                  alt={partner.title}
                  className={styles.bgImage}
                />
                <div className={styles.overlay} />
              </div>

              {/* Collapsed Vertical Title Layout */}
              <div className={styles.collapsedTitleView}>
                <h3 className={styles.verticalTitle}>{partner.title}</h3>
              </div>

              {/* Expanded Rich Content View */}
              <div className={styles.expandedContentView}>
                <div className={styles.textPayload}>
                  <h3 className={styles.expandedTitle}>{partner.title}</h3>
                  <p className={styles.tagline}>{partner.tagline}</p>
                  
                  {/* Action Buttons Layer */}
                  <div className={styles.actionButtonGroup}>
                    <button 
                      className={`${styles.actionBtn} ${styles.callBtn}`}
                      onClick={(e) => { e.stopPropagation(); alert("Calling partner..."); }}
                      aria-label="Call partner"
                    >
                      <FiPhone />
                    </button>
                    <button 
                      className={`${styles.actionBtn} ${styles.msgBtn}`}
                      onClick={(e) => { e.stopPropagation(); alert("Opening message channel..."); }}
                      aria-label="Message partner"
                    >
                      <FiMessageSquare />
                    </button>
                  </div>
                </div>

                {/* Big Circular Navigation Anchor */}
                <div className={styles.arrowAnchor}>
                  <FiArrowUpRight className={styles.arrowIcon} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}