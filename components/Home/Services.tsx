"use client";

import Image from "next/image";
import React, { useState } from "react";

interface FeatureCard {
  id?: string | number;
  icon?: string;
  title?: string;
  description?: string;
}

interface ServicesProps {
  featureCards?: FeatureCard[];
}

const Services: React.FC<ServicesProps> = ({ featureCards }) => {
  const [expandedCard, setExpandedCard] = useState<number | null>(null);

  const handleToggle = (idx: number) => {
    setExpandedCard(expandedCard === idx ? null : idx);
  };

  return (
    <section className="services">
      <div className="services__container">
        {featureCards?.map((item, idx) => (
          <div key={item?.id || idx} className="services__card">
            {item?.icon && (
              <div className="services__card-icon">
                <div className="services__card-icon-inner">
                  <Image
                    width={45}
                    height={45}
                    src={item.icon}
                    alt="icon"
                    className="services__card-icon-img"
                  />
                </div>
              </div>
            )}

            {item?.title && (
              <h3 className="services__card-title">{item.title}</h3>
            )}

            {item?.description && (
              <p
                className={`services__card-desc ${
                  expandedCard === idx ? "expanded" : ""
                }`}
              >
                {item.description}
              </p>
            )}

            <button
              type="button"
              onClick={() => handleToggle(idx)}
              className="services__card-link"
            >
              {expandedCard === idx ? "Show Less" : "Read More"}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
