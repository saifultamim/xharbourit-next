"use client";
import { useState } from "react";
import { IoWarningOutline } from "react-icons/io5";
import Link from "next/link";
import { phoneNumberSchema } from "@/lib/validations/auth.validation";

export default function OtpRequestForm({ onOtpSent, purpose }) {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    const result = phoneNumberSchema.safeParse({ phoneNumber });
    if (!result.success) {
      const errorMessages = {};
      result.error.issues.forEach((err) => {
        if (err.path[0] === "phoneNumber") {
          errorMessages.phoneNumber = err.message;
        }
      });
      setErrors(errorMessages);
      return;
    }
    setLoading(true);
    try {
      const response = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phoneNumber, purpose }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(
          error.error || "Failed to process OTP request. Try again later"
        );
      }
      onOtpSent(phoneNumber);
    } catch (err) {
      setErrors(
        err instanceof Error
          ? { general: err.message }
          : { general: "Failed to process OTP request. Try again later" }
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div>
        {errors.general && (
          <div className="bg-red-50 text-red-500 p-3 rounded-lg flex items-center gap-2 xs:w-11/12 sm:w-11/12 md:w-4/6 lg:w-4/6 exl:w-4/6 uws:w-4/6  mt-4 mb-4 mx-auto">
            <IoWarningOutline className="text-red-600" />
            {errors.general}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="text-left">
            <label
              htmlFor="mobile"
              className="block text-base font-semibold mb-1"
            >
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              id="mobile"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="Enter your mobile number"
              className="h-[41px] md:h-[51px] lg:h-[61px] uws:h-[71px] w-full bg-white rounded-[5px] px-4 text-xs md:text-sm lg:text-base shadow-lg shadow-[#00000040]
                focus:outline-none focus:ring-2 focus:ring-primary mt-2"
              required
            />
            {errors.phoneNumber && (
              <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
                <IoWarningOutline className="text-red-600" />{" "}
                {errors.phoneNumber}
              </p>
            )}
          </div>

          <button
            type="submit"
            className={`mt-6 w-full bg-primary text-white py-3 rounded-lg text-sm font-medium hover:bg-primary/80 transition disabled:cursor-not-allowed ${
              loading ? "opacity-50" : ""
            }`}
            disabled={loading}
          >
            {loading ? "Sending OTP..." : "Send OTP"}
          </button>
        </form>

        {/* Back to Login Link */}
        <div className="mt-4 text-right">
          <Link href="/login">
            <span className="text-sm text-primary hover:text-primary/80 font-semibold">
              Back to Login
            </span>
          </Link>
        </div>
      </div>
    </>
  );
}