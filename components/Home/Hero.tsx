import Image, { StaticImageData } from "next/image";
import React from "react";

interface Button {
  text: string;
  link?: string;
}

interface HeroProps {
  bg: string | StaticImageData;
  bg2: string | StaticImageData;
  title?: string;
  description?: string;
  buttons?: Button[];
  banner?: string | StaticImageData;
}

const Hero: React.FC<HeroProps> = ({ bg, bg2, title, description, buttons, banner }) => {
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
              {buttons.map((btn, idx) => (
                <button key={idx} className="hero__content--btn--wrapper">
                  {btn.text}
                </button>
              ))}
            </div>
          )}
        </div>

        {banner && (
          <div className="hero__rightSection">
            <Image
              width={627}
              height={415}
              src={banner}
              alt="banner_hero-image"
              className="hero__rightSection--image"
            />
          </div>
        )}
      </div>

      <div className="hero__bg">
        <Image
          width={1000}
          height={1000}
          src={bg}
          alt="bg-top"
          className="hero__bg--top"
        />
        <Image
          width={1000}
          height={1000}
          src={bg2}
          alt="bg-bottom"
          className="hero__bg--bottom"
        />
      </div>
    </section>
  );
};

export default Hero;
