"use client";
import React from 'react';
import { LuLightbulb, LuHandshake, LuAward } from 'react-icons/lu';
import './CorePoints.scss';

const CorePoints = () => {


  const cardsData = [
  {
    icon: <LuLightbulb />,
    title: 'Strategic Planning',
    description:
      'We define project scope, budget, timelines, ROI expectations, and risk factors to build a strong foundation for successful project execution.'
  },
  {
    icon: <LuHandshake />,
    title: 'Compliance & Infrastructure',
    description:
      'We manage licensing approvals, regulatory documentation, facility design, cleanrooms, MEP systems, and procurement coordination for compliant infrastructure.'
  },
  {
    icon: <LuAward />,
    title: 'Operations & Market Growth',
    description:
      'From manpower planning and SOP development to product positioning and launch strategy, we support sustainable operations and long-term expansion.'
  }
];
  return (
    <section className="core-points-section">
      <div className="section-container">
        <p className="section-subtitle">
         Biosafe supports organizations with strategic consulting, facility planning, regulatory readiness, and operational setup for sustainable and compliant industrial growth.

        </p>

        {/* The Background Bar */}
        <div className="teal-header-bar"></div>

        {/* The Grid shifted upwards */}
        <div className="points-grid">
          {cardsData.map((card, index) => (
            <div key={index} className="point-card">
              <div className="icon-wrapper">
                {card.icon}
              </div>
              <h3 className="card-title">{card.title}</h3>
              <p className="card-description">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CorePoints;