"use client";
import { useState, useEffect } from "react";
import { otpSchema } from "@/lib/validations/auth.validation";
import { IoWarningOutline } from "react-icons/io5";
import { OTP_EXPIRY_SECONDS } from "@/utils/data/constant";
import { useToast } from "@/components/ui/Toast";

export default function OtpVerificationForm({
  phoneNumber,
  onVerificationSuccess,
}) {
  const { toast } = useToast();
  const [timeLeft, setTimeLeft] = useState(OTP_EXPIRY_SECONDS);
  const [loading, setLoading] = useState(false);
  const [isResendLoading, setResendLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [otpCode, setOtpCode] = useState("");
  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrors({});

    const result = otpSchema.safeParse({ phoneNumber, otpCode: otpCode });

    if (!result.success) {
      const errorMessages = {};
      result.error.issues.forEach((err) => {
        if (err.path[0] === "otpCode") {
          errorMessages.otpCode = err.message;
        }
      });
      setErrors(errorMessages);
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phoneNumber,
          otpCode: otpCode,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to verify OTP. Try again later");
      }
      toast.success("OTP matched...", {
        duration: 3000,
      });

      onVerificationSuccess();
    } catch (err) {
      console.error("Error occurred while verifying OTP", err);

      setErrors(
        err instanceof Error
          ? { general: err.message }
          : { general: "Failed to verify OTP. Try again later" }
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setOtpCode("");
    setErrors({});

    setResendLoading(true);

    try {
      const response = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phoneNumber }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(
          error.error || "Failed to resend OTP request. Try again later"
        );
      }

      setTimeLeft(OTP_EXPIRY_SECONDS);
    } catch (err) {
      setErrors(
        err instanceof Error
          ? { general: err.message }
          : { general: "Failed to resend OTP request. Try again later" }
      );
    } finally {
      setOtpCode("");
      setResendLoading(false);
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

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="text-left">
          <label
            htmlFor="mobile"
            className="block text-base font-semibold mb-1"
          >
            OTP <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="otpCode"
            value={otpCode}
            onChange={(e) => setOtpCode(e.target.value)}
            placeholder="Enter OTP code"
            className="h-[41px] md:h-[51px] lg:h-[61px] uws:h-[71px] w-full bg-white rounded-[5px] px-4 text-xs md:text-sm lg:text-base shadow-lg shadow-[#00000040]
          focus:outline-none focus:ring-2 focus:ring-primary mt-2"
            required
          />
          {errors.otpCode && (
            <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
              <IoWarningOutline className="text-red-600" /> {errors.otpCode}
            </p>
          )}
        </div>

        <div className="flex justify-end items-center">
          {timeLeft > 0 ? (
            <p className="text-sm text-gray-500 font-bold">
              Resend in {timeLeft}s
            </p>
          ) : (
            <button
              type="button"
              onClick={handleResend}
              disabled={isResendLoading}
              className="text-red-600 text-sm disabled:cursor-not-allowed hover:underline"
            >
              {isResendLoading ? "Resending..." : "Resend OTP"}
            </button>
          )}
        </div>
        <button
          type="submit"
          className={`mt-6 w-full bg-primary text-white py-3 rounded-lg text-sm font-medium hover:bg-primary/80 transition ${
            loading ? "opacity-50" : ""
          }`}
          disabled={loading}
        >
          {loading ? "Verifying..." : "Verify OTP"}
        </button>
      </form>
    </>
  );
}
