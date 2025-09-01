import { Container } from "@/components/ui/Container";
import { WHYUS } from "@/utils/data/home/whyus";

const WhyUs = () => {
  return (
    <Container>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 montserrat whyUs-section">
        {WHYUS?.map((params) => (
          <div
            className="bg-lightSilver px-2 py-12 rounded-lg text-center flex flex-col justify-center"
            key={params.id}
          >
            <p className="text-richBlue tex-xl md:text-4xl font-black leading-2">
              {params.value}
            </p>
            <p className="font-bold text-base md:text-xl">{params.title}</p>

            <p
              className="text-label mt-2"
              title={params?.desc?.length > 20 ? params.desc : undefined}
            >
              {params.desc.length > 20
                ? `${params.desc.slice(0, 20)}...`
                : params.desc}
            </p>
          </div>
        ))}
      </div>
    </Container>
  );
};
export default WhyUs;
