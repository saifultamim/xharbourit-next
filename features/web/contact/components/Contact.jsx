import { Container } from "@/components/ui/Container";
import { setting } from "@/utils/data/constant";
import ContactForm from "./ContactForm";
const Contact = () => {
  return (
    <Container className="career-section">
      <div className="relative z-10 bg-cultured rounded-lg  mx-auto mt-10 top-[16px] md:top-[28px] lg:top-[38px] py-3  md:py-6 lg:py-8 grid md:grid-cols-2 lg:px-16 lg:items-end gap-9 shadow-section border border-gray-200">
        <div className="hidden sm:block px-3">
          <iframe
            src={setting.externalLinks.googleMap}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            className="rounded-lg shadow-lg h-[730px]"
          ></iframe>
        </div>
        <div className=" space-y-2 md:space-y-4 px-3 w-full mx-auto">
          <h2 className="text-secondary montserrat font-semibold text-xl text-end">
            CONTACT
          </h2>
          <ContactForm />
        </div>
      </div>
    </Container>
  );
};

export default Contact;
