import { Container } from "@/components/ui/Container";
import Image from "next/image";
import CareerForm from "./CareerForm";
import career from "@/public/images/career/career.png";

const Career = () => {
  return (
    <Container className="career-section">
      <div className="relative z-10 bg-cultured shadow-section rounded-lg  mx-auto mt-10 top-[16px] md:top-[28px] lg:top-[38px] py-3 md:py-0 md:pt-14 lg:pt-16 grid md:grid-cols-2 items-end md:px-9 lg:px-24 border border-gray-200">
        <div className="hidden sm:block">
          <Image src={career} alt="career image" />
        </div>

        <CareerForm />
      </div>
    </Container>
  );
};

export default Career;
