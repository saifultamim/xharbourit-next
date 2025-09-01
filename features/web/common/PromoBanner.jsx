import Button from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const PromoBanner = () => {
  return (
    <div className="bg-black text-white promoBanner-section">
      <Container>
        <div className="md:flex justify-between items-center montserrat space-y-4 sm:space-y-0 text-center md:text-start">
          <h2 className="text-lg md:text-xl lg:text-3xl font-bold">
            SECURE YOUR FUTURE
            <br /> WITH NEXT GEN SKILLSET
          </h2>
          <Button className="bg-richBlue w-fit md:px-10 lg:px-20 md:py-2 lg:py-4 text-base md:text-lg lg:text-2xl font-normal rounded-rounded-card">
            Register Now
          </Button>
        </div>
      </Container>
    </div>
  );
};
export default PromoBanner;
