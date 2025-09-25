import Image from "next/image";
import React from "react";
// import Aos from "aos";

interface BottomLink {
  text?: string;
  href?: string;
}

interface ComplianceSectionProps {
  icon?: string;
  checkicon?: string;
  title?: string;
  points?: string[];
  bottomNote1?: string;
  bottomNote2?: string;
  bottomLink?: BottomLink;
  banner?: string;
}

const ComplianceSection: React.FC<ComplianceSectionProps> = ({
  icon,
  checkicon,
  title,
  points,
  bottomNote1,
  bottomNote2,
  bottomLink,
  banner,
}) => {
  return (
    <section className="compliance">
      <div className="compliance__container">
        <div
          className="compliance__content"
          // data-aos="fade-right"
          // data-aos-offset="300"
          // data-aos-easing="ease-in-sine"
        >
          {/* Top Icon */}
          {icon && (
            <div className="compliance__content--icon">
              <Image
                width={62}
                height={62}
                src={icon}
                alt="compliance icon"
                className="comliance__content--logo"
              />
            </div>
          )}

          {/* Title */}
          {title && <h2 className="compliance__content--title">{title}</h2>}

          {/* Points List */}
          <div className="compliance__content--points">
            {points?.map((point, idx) => (
              <div key={idx} className="compliance__content--point">
                {checkicon && (
                  <Image
                    width={20}
                    height={20}
                    src={checkicon}
                    alt="check"
                    className="compliance__content--check"
                  />
                )}
                <p className="compliance__content--desc">{point}</p>
              </div>
            ))}
          </div>

          {/* Bottom Notes */}
          <div className="compliance__content--moto">
            {bottomNote1 && (
              <p className="compliance__content--note">{bottomNote1}</p>
            )}
            {bottomLink?.text && (
              <a
                href={bottomLink?.href || "#"}
                className="compliance__content--note2"
              >
                {bottomLink?.text}
              </a>
            )}
          </div>
          {bottomNote2 && (
            <p className="compliance__content--note3">{bottomNote2}</p>
          )}
        </div>

        {/* Right Banner */}
        <div
          className="compliance__banner"
          // data-aos="fade-left"
          // data-aos-offset="300"
          // data-aos-easing="ease-in-sine"
        >
          {banner && (
            <Image
              width={647}
              height={644}
              src={banner}
              alt="right banner"
              className="compliance__banner--image"
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default ComplianceSection;
