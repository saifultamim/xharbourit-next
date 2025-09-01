import Image from "next/image";
import ps from "@/public/images/home/ps.png";
import ai from "@/public/images/home/ai.png";
import wp from "@/public/images/home/wp.png";
import ga from "@/public/images/home/ga.png";
import data from "@/public/images/home/data.png";
import smm from "@/public/images/home/smm.png";
import homeHero from "@/public/images/home/hero.png";
import aboutHero from "@/public/images/about/hero.png";

const Hero = ({ about = false }) => {
  const images = [
    { id: 1, img: ps },
    { id: 2, img: ai },
    { id: 3, img: wp },
    { id: 4, img: ga },
    { id: 5, img: data },
    { id: 6, img: smm },
  ];
  const heroImage = about ? "/images/about/hero.png" : "/images/home/hero.png";
  return (
    <div className="">
      <div
        className={` ${
          about
            ? "relative w-full aspect-[16/9] md:aspect-auto bg-contain bg-no-repeat bg-center max-w-5xl mx-auto  md:w-11/12 about-Hero-section"
            : "relative"
        }`}
      >
        <Image
          src={about ? aboutHero : homeHero}
          alt="hero"
          className="w-full"
        />
        {!about && (
          <div className="absolute top-1/3 w-full mx-auto">
            <div className="w-9/12 mx-auto montserrat">
              <h1>
                <span className="text-secondary text-sm md:text-2xl lg:text-display font-normal">
                  UNLOCK YOU
                </span>
                <br />
                <span className="text-richBlue text-xl md:text-4xl lg:text-hero font-bold leading-3 md:leading-title lg:leading-hero">
                  POTENTIALS
                </span>
              </h1>
            </div>
          </div>
        )}
      </div>

      {!about && (
        <div>
          <div className="bg-gradient-to-b from-oceanBlue to-secondary border border-black w-10/12 sm:w-fit mx-auto rounded-2x z-20 px-12 py-5 md:px-16 lg:px-28 lg:py-11 md:py-8 2xl:px-28  rounded-xl md:rounded-rounded-panel">
            <div className="grid grid-cols-3 md:flex justify-center gap-4 md:gap-4 lg:gap-9">
              {images.map((icon) => (
                <Image
                  key={icon.id}
                  src={icon.img}
                  alt={`Service ${icon.id}`}
                  className="mx-auto"
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Hero;
