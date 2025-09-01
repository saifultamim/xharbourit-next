import ReuseableSlider from "@/components/animateSlider/ReuseableSlider";
import { Container } from "@/components/ui/Container";
import { INSTRUCTORS } from "@/utils/data/home/instructor";
import Image from "next/image";

const Instructor = () => {
  return (
    <Container className="px-4">
      <div className="montserrat text-center instructor-section">
        <h2 className="text-richBlue font-black text-2xl md:text-4xl lg:text-6xl">
          EXPERTS
        </h2>
        <p className="text-lg md:text-2xl font-medium">you can count on</p>
      </div>

      <div className="xl:w-9/12 lg:w-11/12 md:w-10/12 px-2 sm:px-4  mx-auto">
        <ReuseableSlider responsive={true}>
          {INSTRUCTORS?.map((teacher) => (
            <div key={teacher.id}>
              <div className=" mb-4 bg-white w-full sm:w-11/12 mx-auto">
                <Image
                  src={teacher?.img || user}
                  alt={teacher?.name}
                  className=" mx-auto shadow-[3px_6px_24px_rgba(0, 0, 0, 0.25)] w-full"
                />

                <div className=" mx-auto shadow-custom rounded-b-rounded-thin -mt-3 montserrat">
                  <div className="px-5 pt-7 pb-5">
                    <p
                      className={` "text-xl leading-5"
                      text-black font-extrabold uppercase`}
                      title={
                        teacher?.name?.length > 11 ? teacher.name : undefined
                      }
                    >
                      {teacher?.name.length > 11
                        ? `${teacher.name.slice(0, 11)}...`
                        : teacher.name}
                    </p>

                    <p
                      className="text-xs text-darkCharcoal"
                      title={
                        teacher?.expertArea?.length > 23
                          ? teacher.expertArea
                          : undefined
                      }
                    >
                      {teacher?.expertArea
                        ? teacher?.expertArea.length > 23
                          ? `${teacher.expertArea.slice(0, 23)}...`
                          : teacher.expertArea
                        : "Top Rated Freelancer"}
                    </p>

                    <p className="text-xs text-[#333333]">
                      {teacher?.education}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </ReuseableSlider>
      </div>
    </Container>
  );
};
export default Instructor;
