import Image from "next/image";
import React from "react";
import { ABOUT_COMPANY } from "@/utils/data/about/aboutCompany";
import { Container } from "@/components/ui/Container";

const AboutCompnay = () => {
  return (
    <Container className="lg:max-w-3xl md:max-w-xl mx-auto text-justify about-company">
      <p className="text-neutralGray text-title font-semibold montserrat mb-2 text-center uppercase">
        {ABOUT_COMPANY.WELCOME_MESSAGE}
      </p>
      <div className="">
        <Image
          src={ABOUT_COMPANY.LOGO}
          alt="logo"
          className="mx-auto mb-3"
        />
      </div>
      <div className="font-semibold text-label md:text-paragraph leading-5 text-center space-y-5 montserrat">
        <p className="font-semibold">{ABOUT_COMPANY.HEADLINE}</p>
        <p>{ABOUT_COMPANY.ABOUT_US}</p>
        <p className="">{ABOUT_COMPANY.OFFERING}</p>
        <p>{ABOUT_COMPANY.TEAM_INFO}</p>
        <p>{ABOUT_COMPANY.MISSION}</p>
      </div>
    </Container>
  );
};

export default AboutCompnay;
