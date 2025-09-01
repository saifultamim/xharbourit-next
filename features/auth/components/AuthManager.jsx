"use client";
import { useState } from "react";
import { AUTH_STEP, OTP_PURPOSE } from "@/utils/data/constant";
import OtpRequestForm from "@/features/auth/components/OtpRequestForm";
import OtpVerificationForm from "@/features/auth/components/OtpVerificationForm";
import RegistrationForm from "@/features/auth/components/RegistrationForm";
import ResetPasswordForm from "@/features/auth/components/ResetPasswordForm";
import { useToast } from "@/components/ui/Toast";

const AuthManager = ({ purpose }) => {
  const [step, setStep] = useState(AUTH_STEP.REQUEST_OTP);
  const [phoneNumber, setPhoneNumber] = useState("");
  const { toast } = useToast();

  const handleOtpSent = (phoneNumber) => {
    setPhoneNumber(phoneNumber);
    setStep(AUTH_STEP.VERIFY_OTP);
    toast.success("OTP sent successfully!");
  };

  const handleOtpVerified = () => {
    setStep(AUTH_STEP.COMPLETE);
  };

  const getStepContent = () => {
    const isRegistration = purpose === OTP_PURPOSE.REGISTRATION;

    switch (step) {
      case AUTH_STEP.REQUEST_OTP:
        return {
          title: isRegistration
            ? "Verify Your Mobile Number"
            : "Forgot password",
          description:
            "Enter your mobile number to receive a One-Time Password (OTP). You will use this OTP to verify your password.",
          component: (
            <OtpRequestForm
              purpose={
                isRegistration
                  ? OTP_PURPOSE.REGISTRATION
                  : OTP_PURPOSE.FORGOT_PASSWORD
              }
              onOtpSent={handleOtpSent}
            />
          ),
        };
      case AUTH_STEP.VERIFY_OTP:
        return {
          title: "Enter OTP to Verify",
          description: `An OTP has been sent to ${phoneNumber}. Please enter the OTP below to ${
            isRegistration ? "verify your account" : "reset your password"
          }.`,
          component: (
            <OtpVerificationForm
              phoneNumber={phoneNumber}
              onVerificationSuccess={handleOtpVerified}
            />
          ),
        };
      case AUTH_STEP.COMPLETE:
        return {
          title: isRegistration
            ? "Verification Successful"
            : "Verification Successful",
          description: isRegistration
            ? "Your mobile number has been successfully verified. Please proceed to complete your registration by filling out the required information below. This will help us set up your profile and ensure you have access to all features."
            : "Your mobile number has been successfully verified. Please proceed to reset your password by filling out the required information below.",
          component: isRegistration ? (
            <RegistrationForm phoneNumber={phoneNumber} />
          ) : (
            <ResetPasswordForm phoneNumber={phoneNumber} />
          ),
        };
      default:
        return {
          title: "Unknown Step",
          description: "Something went wrong. Please try again.",
          component: null,
        };
    }
  };

  const { title, description, component } = getStepContent();

  return (
    <section className="bg-gray-50 min-h-screen md:pt-40 pt-24 md:pb-12 pb-24 px-6">
      <div className="w-full max-w-3xl mx-auto  relative bg-white py-10 px-6 shadow-lg rounded-lg text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">{title}</h2>
        <p className="text-gray-600 mb-6">{description}</p>
        {component}
      </div>
    </section>
  );
};

export default AuthManager;
