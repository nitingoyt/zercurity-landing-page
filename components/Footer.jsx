import Image from "next/image";
import React from "react";

const Footer = ({
  icon,
  icon2,
  bg,
  title,
  placeholder,
  buttonText,
  socialIcons,
  copyright,
  contactEmail,
}) => {
  return (
    <footer className="footer">
      <div className="footer__container">
        {/* ---------- TOP SECTION ---------- */}
        <div className="footer__top">
          {icon && (
            <div className="footer__top--iconwrapper">
              <Image
                src={icon}
                alt="email-icon"
                className="footer__top--icon"
              />
            </div>
          )}

          {title && <h2 className="footer__top--title">{title}</h2>}

          <div className="footer__inputwrapper">
            <Image
              src={icon2}
              alt="email-icon"
              className="footer__inputwrapper--icon"
            />
            <input
              type="email"
              placeholder={placeholder || "Enter your email"}
              className="footer__input"
            />
          </div>
          <button className="footer__btn">{buttonText || "Subscribe"}</button>
        </div>

        {/* ---------- BOTTOM SECTION ---------- */}
        <div className="footer__bottom">
          <div className="footer__socials">
            {socialIcons?.map((item, idx) => (
              <a
                key={idx}
                href={item?.link || "#"}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src={item?.src}
                  alt={item?.alt || "social-icon"}
                  className="footer__socialicon"
                />
              </a>
            ))}
          </div>

          <p className="footer__copyright">{copyright}</p>

          {contactEmail && (
            <a href={`mailto:${contactEmail}`} className="footer__contactEmail">
              {contactEmail}
            </a>
          )}
        </div>
      </div>
      <Image src={bg} alt="fotter-bg" className="footer__bg" />
    </footer>
  );
};

export default Footer;
