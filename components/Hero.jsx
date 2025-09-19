import Image from "next/image";
import React from "react";

const Hero = ({ bg, bg2, title, description, buttons, banner }) => {
  return (
    <section className="hero">
      <div className="hero__container">
        <div className="hero__content">
          {title && <h1 className="hero__content--title">{title}</h1>}

          {description && (
            <p className="hero__content--description">{description}</p>
          )}

          {buttons?.length > 0 && (
            <div className="hero__content--btn">
              {buttons?.map((btn, idx) => (
                <button key={idx} className="hero__content--btn--wrapper">
                  {btn?.text}
                </button>
              ))}
            </div>
          )}
        </div>

        {banner && (
          <div className="hero__rightSection">
            <Image
              src={banner}
              alt="banner_hero-image"
              className="hero__rightSection--image"
            />
          </div>
        )}
      </div>
      <div className="hero__bg">
        <Image src={bg} alt="bg-top" className="hero__bg--top" />
        <Image src={bg2} alt="bg-bottom" className="hero__bg--bottom" />
      </div>
    </section>
  );
};

export default Hero;
