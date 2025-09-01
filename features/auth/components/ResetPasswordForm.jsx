"use client";
import Link from "next/link";
import { IoWarningOutline } from "react-icons/io5";
import { useState } from "react";
import { changePassword } from "@/actions/auth";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/Toast";
const ResetPasswordForm = ({ phoneNumber }) => {
  const { toast } = useToast();
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const [formState, setFormState] = useState({
    xpassword: "",
    xcpassword: "",
    xmobile: phoneNumber,
  });

  const router = useRouter();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormState((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await changePassword(formState);
      if (!result.success) {
        setErrors(result.errors ?? {});
        return;
      }

      toast.success("Password reset successful!", {
        duration: 3000,
      });

      setErrors({});
      router.push("/login");
    } catch (error) {
      toast.error("Password reset failed. Please try again later.", {
        duration: 3000,
      });

      const errorMessage =
        error instanceof Error ? error.message : "Unknown error occurred";
      setErrors({ general: "Someting went wrong. Please try again later." });
    } finally {
      setLoading(false);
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
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="text-left">
            <label
              htmlFor="xpassword"
              className="block text-base font-semibold mb-1"
            >
              New Password <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              id="xpassword"
              name="xpassword"
              onChange={handleChange}
              placeholder="*****"
              className="h-[41px] md:h-[51px] lg:h-[61px] uws:h-[71px] w-full bg-white rounded-[5px] px-4 text-xs md:text-sm lg:text-base shadow-lg shadow-[#00000040]
                focus:outline-none focus:ring-2 focus:ring-primary mt-2"
              required
            />
            {errors.xpassword && (
              <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
                <IoWarningOutline className="text-red-600" /> {errors.xpassword}
              </p>
            )}
          </div>
          <div className="text-left">
            <label
              htmlFor="xcpassword"
              className="block text-base font-semibold mb-1"
            >
              Confirm Password <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              id="xcpassword"
              name="xcpassword"
              onChange={handleChange}
              placeholder="*****"
              className="h-[41px] md:h-[51px] lg:h-[61px] uws:h-[71px] w-full bg-white rounded-[5px] px-4 text-xs md:text-sm lg:text-base shadow-lg shadow-[#00000040]
                focus:outline-none focus:ring-2 focus:ring-primary mt-2"
              required
            />
            {errors.xcpassword && (
              <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
                <IoWarningOutline className="text-red-600" />{" "}
                {errors.xcpassword}
              </p>
            )}
          </div>
        </div>

        <button
          type="submit"
          className={`mt-6 w-full bg-primary/70 text-white py-3 rounded-lg text-sm font-medium hover:bg-primary transition disabled:cursor-not-allowed ${
            loading ? "opacity-50" : ""
          }`}
          disabled={loading}
        >
          {loading ? "Updating..." : "Update Password"}
        </button>
      </form>
      {/* Back to Login Link  */}
      <div className="mt-4 text-right">
        <Link href="/login">
          <span className="text-sm text-primary/70 hover:text-primary font-semibold">
            Back to Login
          </span>
        </Link>
      </div>
      ;
    </>
  );
};

export default ResetPasswordForm;
