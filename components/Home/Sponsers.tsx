import Image from "next/image";
import React from "react";
import Marquee from "react-fast-marquee";

interface Sponser {
  src: string;
  alt: string;
}

interface SponsersProps {
  sponsers: Sponser[];
}

const Sponsers: React.FC<SponsersProps> = ({ sponsers }) => {
  return (
    <section className="sponsers">
      <div className="sponsers__container">
        <Marquee
          className="sponsers__marquee"
          pauseOnHover
          speed={50}
          gradient={true}
          gradientColor="rgba(245, 245, 245, 1)" 
          gradientWidth={200}
        >
          <div className="sponsers__inner">
            {sponsers.map((icon, idx) => (
              <div key={idx} className="sponsers__iconwrapper">
                <Image
                  width={110}
                  height={60}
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
