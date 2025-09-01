"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { IoWarningOutline } from "react-icons/io5";
import { registerUser } from "@/actions/auth";
import { BIZID } from "@/utils/data/constant";
import { useToast } from "@/components/ui/Toast";

export default function RegistrationForm({ phoneNumber }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [errors, setErrors] = useState({});
  const [formState, setFormState] = useState({
    bizid: BIZID,
    xstuname: "",
    xmobile: phoneNumber,
    xstuemail: "",
    xpassword: "",
    xcpassword: "",
    xfname: "",
    xfmobile: "",
    xguardian: "",
    xgurdianmobile: "",
    xaddress: "",
    xrefno: "",
    xnid: "",
    xdistrict: "",
    xcountry: "",
    xsex: "Other",
  });
  const { toast } = useToast();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const result = await registerUser(formState);
      if (!result.success) {
        setErrors(result.errors);
        return;
      }
      setErrors({});
      toast.success("Registration successful. Please login to continue.", {
        duration: 3000,
      });
      router.push("/login");
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error occurred";

      setErrors({ general: "Someting went wrong. Please try again later." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {errors.general && (
        <div className="bg-red-50 text-red-500 p-3 rounded-lg flex items-center gap-2 xs:w-11/12 sm:w-11/12 md:w-4/6 lg:w-4/6 exl:w-4/6 uws:w-4/6  mt-4 mb-4 mx-auto">
          <IoWarningOutline className="text-red-600" />
          {errors.general}
        </div>
      )}

      <form className="flex flex-col font-siliguri" onSubmit={handleSubmit}>
        <fieldset className="border border-gray-200 rounded-lg p-5 shadow-lg mb-6">
          <legend className="text-md font-semibold text-[#1F1E1E]/80 text-left px-1">
            Essential Information
          </legend>

          <div className="grid grid-cols-2 gap-4 text-left">
            <div className="col-span-2 mb-2">
              <label
                htmlFor="xmobile"
                className="text-[#1F1E1E] hover:text-hover font-medium text-md"
              >
                Mobile <span className="text-red-500"> *</span>
              </label>
              <input
                onChange={handleChange}
                className="h-[50px] w-full bg-gray-100 rounded-lg px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 mt-2 shadow-lg shadow-[#00000040]"
                type="text"
                name="xmobile"
                value={phoneNumber}
                placeholder="Enter your mobile number"
                disabled
                readOnly
              />
              {errors.xmobile && (
                <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
                  <IoWarningOutline className="text-red-600" /> {errors.xmobile}
                </p>
              )}
            </div>

            <div className="mb-2 col-span-2 sm:col-span-1">
              <label
                htmlFor="xstuname"
                className="text-[#1F1E1E] hover:text-hover font-medium text-md"
              >
                Name <span className="text-red-500"> *</span>
              </label>
              <input
                onChange={handleChange}
                className="h-[50px] w-full bg-white rounded-lg px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 mt-2 shadow-lg shadow-[#00000040]"
                type="text"
                name="xstuname"
                placeholder="Enter your name"
              />
              {errors.xstuname && (
                <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
                  <IoWarningOutline className="text-red-600" />{" "}
                  {errors.xstuname}
                </p>
              )}
            </div>

            <div className="mb-2 col-span-2 sm:col-span-1">
              <label
                htmlFor="xstuemail"
                className="text-[#1F1E1E] hover:text-hover font-medium text-md"
              >
                Email <span className="text-red-500"> *</span>
              </label>
              <input
                onChange={handleChange}
                className="h-[50px] w-full bg-white rounded-lg px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 mt-2 shadow-lg shadow-[#00000040]"
                type="text"
                name="xstuemail"
                placeholder="example@gmail.com"
              />
              {errors.xstuemail && (
                <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
                  <IoWarningOutline className="text-red-600" />{" "}
                  {errors.xstuemail}
                </p>
              )}
            </div>

            <div className="mb-2 col-span-2 sm:col-span-1">
              <label
                htmlFor="xpassword"
                className="text-[#1F1E1E] hover:text-hover font-medium text-md"
              >
                Password <span className="text-red-500"> *</span>
              </label>
              <input
                onChange={handleChange}
                className="h-[50px] w-full bg-white rounded-lg px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 mt-2 shadow-lg shadow-[#00000040]"
                type="password"
                name="xpassword"
                placeholder="*****"
              />{" "}
              {errors?.xpassword && (
                <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
                  <IoWarningOutline className="text-red-600" />{" "}
                  {errors?.xpassword}
                </p>
              )}
            </div>

            <div className="mb-2 col-span-2 sm:col-span-1">
              <label
                htmlFor="xcpassword"
                className="text-[#1F1E1E] hover:text-hover font-medium text-md"
              >
                Confirm Password <span className="text-red-500"> *</span>
              </label>
              <input
                onChange={handleChange}
                className="h-[50px] w-full bg-white rounded-lg px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 mt-2 shadow-lg shadow-[#00000040]"
                type="password"
                name="xcpassword"
                placeholder="*****"
              />
              {errors.xcpassword && (
                <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
                  <IoWarningOutline className="text-red-600" />{" "}
                  {errors.xcpassword}
                </p>
              )}
            </div>
          </div>
        </fieldset>

        <fieldset className="border border-gray-200 rounded-lg p-5 shadow-lg">
          <legend className="text-md font-semibold text-[#1F1E1E]/80 text-left px-1">
            Additional Information
          </legend>

          <div className="grid grid-cols-2 gap-4 text-left">
            <div className="mb-2 col-span-2 sm:col-span-1">
              <label
                htmlFor="xfname"
                className="text-[#1F1E1E] font-medium text-md"
              >
                Father Name
              </label>
              <input
                onChange={handleChange}
                className="h-[50px] w-full bg-white rounded-lg px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 mt-2 shadow-lg shadow-[#00000040]"
                type="text"
                name="xfname"
                placeholder="Enter father's name"
              />
            </div>

            <div className="mb-2 col-span-2 sm:col-span-1">
              <label
                htmlFor="xfmobile"
                className="text-[#1F1E1E] font-medium text-md"
              >
                Father Mobile
              </label>
              <input
                onChange={handleChange}
                className="h-[50px] w-full bg-white rounded-lg px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 mt-2 shadow-lg shadow-[#00000040]"
                type="text"
                name="xfmobile"
                placeholder="Enter father's mobile"
              />{" "}
              {errors.xfmobile && (
                <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
                  <IoWarningOutline className="text-red-600" />{" "}
                  {errors.xfmobile}
                </p>
              )}
            </div>

            <div className="mb-2 col-span-2 sm:col-span-1">
              <label
                htmlFor="xguardian"
                className="text-[#1F1E1E] font-medium text-md"
              >
                Guardian Name
              </label>
              <input
                onChange={handleChange}
                className="h-[50px] w-full bg-white rounded-lg px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 mt-2 shadow-lg shadow-[#00000040]"
                type="text"
                name="xguardian"
                placeholder="Enter guardian name"
              />
            </div>

            <div className="mb-2 col-span-2 sm:col-span-1">
              <label
                htmlFor="xgurdianmobile"
                className="text-[#1F1E1E] font-medium text-md"
              >
                Guardian Mobile
              </label>
              <input
                onChange={handleChange}
                className="h-[50px] w-full bg-white rounded-lg px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 mt-2 shadow-lg shadow-[#00000040]"
                type="text"
                name="xgurdianmobile"
                placeholder="Enter guardian mobile"
              />
              {errors.xgurdianmobile && (
                <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
                  <IoWarningOutline className="text-red-600" />{" "}
                  {errors.xgurdianmobile}
                </p>
              )}
            </div>

            <div className="col-span-2 mb-2">
              <label
                htmlFor="xaddress"
                className="text-[#1F1E1E] font-medium text-md"
              >
                Address
              </label>
              <textarea
                className="h-[71px] w-full bg-white rounded-lg px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 mt-2 py-2 shadow-lg shadow-[#00000040]"
                name="xaddress"
                placeholder="Enter your address"
                onChange={handleChange}
              ></textarea>
            </div>
            <div className="mb-2 col-span-2 sm:col-span-1">
              <label
                htmlFor="xrefno"
                className=" text-[#1F1E1E] hover:text-hover font-medium text-md font-siliguri text-left"
              >
                Employee Id
              </label>
              <input
                onChange={handleChange}
                className="h-[41px] md:h-[50px] lg:h-[61px] uws:h-[71px] w-full bg-white rounded-[5px] px-4 text-sm  lg:text-base shadow-lg shadow-[#00000040]
            focus:outline-none focus:ring-2 focus:ring-primary/30 mt-2"
                type="text"
                name="xrefno"
                id="xrefno"
                placeholder=""
              />
            </div>
            <div className="mb-2 col-span-2 sm:col-span-1">
              <label
                htmlFor="xdistrict"
                className=" text-[#1F1E1E] hover:text-hover font-medium text-md font-siliguri text-left"
              >
                NID Number
              </label>
              <input
                onChange={handleChange}
                className="h-[41px] md:h-[50px] lg:h-[61px] uws:h-[71px] w-full bg-white rounded-[5px] px-4 text-sm lg:text-base shadow-lg shadow-[#00000040]
            focus:outline-none focus:ring-2 focus:ring-primary/30 mt-2"
                type="text"
                name="xnid"
                placeholder="Enter your NID number"
              />
            </div>
            <div className="mb-2 col-span-2 sm:col-span-1">
              <label
                htmlFor=""
                className=" text-[#1F1E1E] hover:text-hover font-medium text-md font-siliguri text-left"
              >
                District
              </label>
              <input
                onChange={handleChange}
                className="h-[41px] md:h-[50px] lg:h-[61px] uws:h-[71px] w-full bg-white rounded-[5px] px-4 text-sm  lg:text-base shadow-lg shadow-[#00000040]
            focus:outline-none focus:ring-2 focus:ring-primary/30 mt-2"
                type="text"
                name="xdistrict"
                placeholder="Enter district"
              />
            </div>
            <div className="mb-2 col-span-2 sm:col-span-1">
              <label
                htmlFor="xcountry"
                className=" text-[#1F1E1E] hover:text-hover font-medium text-md font-siliguri text-left"
              >
                Country
              </label>
              <input
                onChange={handleChange}
                className="h-[41px] md:h-[50px] lg:h-[61px] uws:h-[71px] w-full bg-white rounded-[5px] px-4 text-sm  lg:text-base shadow-lg shadow-[#00000040]
            focus:outline-none focus:ring-2 focus:ring-primary/30 mt-2"
                type="text"
                name="xcountry"
                placeholder="Enter country"
              />
            </div>
          </div>
        </fieldset>

        <button
          type="submit"
          className={`mt-6 w-full bg-primary text-white py-3 rounded-lg text-sm font-medium hover:bg-primary/80 transition disabled:opacity-50 disabled:cursor-not-allowed `}
          disabled={isLoading}
        >
          {isLoading ? "Registering..." : "Register"}
        </button>
      </form>
    </>
  );
}
