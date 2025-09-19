import Image from "next/image";
import React from "react";
import Marquee from "react-fast-marquee";

const Sponsers = ({ sponsers }) => {
  return (
    <section className="sponsers">
      <div className="sponsers__container">
        <Marquee
          className="sponsers__marquee"
          pauseOnHover
          speed={50}
          gradient={true}
          gradientColor={"rgba(245, 245, 245, 1), rgba(248, 251, 253, 0)"}
          gradientWidth={200}

        >
          <div className="sponsers__inner">
            {sponsers.map((icon, idx) => (
              <div key={idx} className="sponsers__iconwrapper">
                <Image
                  src={icon.src}
                  alt={icon.alt}
                  className="sponsers__icon"
                />
              </div>
            ))}
          </div>
        </Marquee>
      </div>
    </section>
  );
};

export default Sponsers;
