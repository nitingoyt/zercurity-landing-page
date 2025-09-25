import Image from "next/image";
import React from "react";

interface SocialIcon {
  src: string;
  link?: string;
  alt?: string;
}

interface FooterProps {
  icon?: string;
  icon2?: string;
  title?: string;
  placeholder?: string;
  buttonText?: string;
  socialIcons?: SocialIcon[];
  copyright?: string;
  contactEmail?: string;
}

const FooterBlog: React.FC<FooterProps> = ({
  icon,
  icon2,
  title,
  placeholder,
  buttonText,
  socialIcons,
  copyright,
  contactEmail,
}) => {
  return (
    <footer className="footerblog bg-gradient-to-b from-[#000F6A] to-[#0056BA]">
      <div className="footer__container">
        {/* ---------- TOP SECTION ---------- */}
        <div className="footer__top">
          {icon && (
            <div className="footer__top--iconwrapper">
              <Image
                width={30}
                height={30}
                src={icon}
                alt="email-icon"
                className="footer__top--icon"
              />
            </div>
          )}

          {title && <h2 className="footer__top--title">{title}</h2>}

          <div className="footer__inputwrapper">
            {icon2 && (
              <Image
                width={30}
                height={30}
                src={icon2}
                alt="email-icon2"
                className="footer__inputwrapper--icon"
              />
            )}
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
                href={item.link || "#"}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  width={24}
                  height={24}
                  src={item.src}
                  alt={item.alt || "social-icon"}
                  className="footer__socialicon"
                />
              </a>
            ))}
          </div>

          {copyright && (
            <p className="footer__copyright">{copyright}</p>
          )}

          {contactEmail && (
            <a href={`mailto:${contactEmail}`} className="footer__contactEmail">
              {contactEmail}
            </a>
          )}
        </div>
      </div>
    </footer>
  );
};

export default FooterBlog;
