import Image from "next/image";
import React from "react";

interface FAQItem {
  id?: string | number;
  icon?: string;
  question?: string;
  answer?: string;
}

interface ButtonProps {
  text: string;
  onClick?: () => void;
}

interface FAQSectionProps {
  faq_icon?: string;
  heading?: string;
  subheading?: string;
  faqs?: FAQItem[];
  button: ButtonProps;
}

const FAQSection: React.FC<FAQSectionProps> = ({
  faq_icon,
  heading,
  subheading,
  faqs,
  button,
}) => {
  return (
    <div className="faq">
      <div className="faq__container">
        {/* Top Section */}
        <div className="faq__top">
          {faq_icon && (
            <Image
              width={62}
              height={62}
              src={faq_icon}
              alt="top-icon"
              className="faq__top--icon"
            />
          )}
          {heading && <h2 className="faq__top--title">{heading}</h2>}
          {subheading && <p className="faq__top--desc">{subheading}</p>}
        </div>

        {/* FAQ Cards */}
        <div className="faq__cardcontainer">
          {faqs?.map((item, idx) => (
            <div key={item?.id || idx} className="faq__card">
              {item?.icon && (
                <div className="faq__card--icon">
                  <Image
                    width={45}
                    height={45}
                    src={item.icon}
                    alt="faq icon"
                    className="faq__card--img"
                  />
                </div>
              )}

              {item?.question && (
                <h3 className="faq__card--title">{item.question}</h3>
              )}

              {item?.answer && (
                <p className="faq__card--desc">{item.answer}</p>
              )}
            </div>
          ))}
        </div>

        {/* Bottom Button */}
        {button?.text && (
          <div className="faq__bottom">
            <button
              className="faq__bottom--btn"
              onClick={button.onClick}
            >
              {button.text}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FAQSection;
