import Image from "next/image";
import React from "react";

const FAQSection = ({ faq_icon, heading, subheading, faqs, button }) => {
  return (
    <div className="faq">
      <div className="faq__container">
        <div className="faq__top">
          <Image src={faq_icon} alt="top-icon" className="faq__top--icon" />
          <h2 className="faq__top--title"> {heading} </h2>
          <p className="faq__top--desc"> {subheading} </p>
        </div>
        <div className="faq__cardcontainer">
          {faqs?.map((item, idx) => (
            <div key={item?.id || idx} className="faq__card">
              {item?.icon && (
                <div className="faq__card--icon">
                  <Image src={item?.icon} alt="faq icon" className="faq__card--img" />
                </div>
              )}

              {item?.question && (
                <h3 className="faq__card--title">{item?.question}</h3>
              )}

              {item?.answer && (
                <p className="faq__card--desc">{item?.answer}</p>
              )}
            </div>
          ))}
        </div>
        {/* bottom button */}
        <div className="faq__bottom">
          <button className="faq__bottom--btn"> {button.text} </button>
        </div>
      </div>
    </div>
  );
};

export default FAQSection;
