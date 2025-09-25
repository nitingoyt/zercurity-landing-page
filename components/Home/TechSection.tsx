import Image from "next/image";
import React from "react";

interface Stat {
  value: string | number;
  label: string;
}

interface TechSectionProps {
  icon: string;
  title: string;
  stats?: Stat[];
}

const TechSection: React.FC<TechSectionProps> = ({ icon, title, stats }) => {
  return (
    <section className="tech">
      <div className="tech__container">
        {/* Left Section */}
        <div
          className="tech__leftSection"
          // data-aos="fade-right"
          // data-aos-offset="300"
          // data-aos-easing="ease-in-sine"
        >
          <div className="tech__outer">
            <div className="tech__content">
              <Image
                width={62}
                height={62}
                src={icon}
                alt="tech-icon"
                className="tech__content--img"
              />
              <h2 className="tech__content--title">{title}</h2>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div
          className="tech__stats"
          // data-aos="fade-left"
          // data-aos-offset="300"
          // data-aos-easing="ease-in-sine"
        >
          {stats?.map((stat, idx) => (
            <div key={idx} className="tech__stats--container">
              <h2 className="tech__stats--value">{stat.value}</h2>
              <p className="tech__stats--label">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechSection;
