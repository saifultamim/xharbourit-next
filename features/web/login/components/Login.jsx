"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { Input } from "@/components/ui/Input";
import Label from "@/components/ui/Label";
import { Container } from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import validate from "@/utils/validation";
import { IoWarningOutline } from "react-icons/io5";

const Login = () => {
  const [formData, setFormData] = useState({
    xmobile: "",
    xpassword: "",
  });
  const [formErrors, setFormErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  async function handleLogin(e) {
    e.preventDefault();

    // Clear previous form errors
    setFormErrors({});

    try {
      // Validate form data
      const errors = validate(formData, "signin", false);
      setFormErrors(errors);

      if (Object.keys(errors).length === 0) {
        // Show loading state
        setIsLoading(true);

        const response = await signIn("credentials", {
          xmobile: formData.xmobile,
          xpassword: formData.xpassword,
          redirect: false,
        });

        // Always reset loading state
        setIsLoading(false);

        if (response?.error) {
          setFormErrors({ general: "Invalid information. Please try again." });
          return;
        }

        if (response?.ok) {
          // Show success toast
          toast.success("Login successful! Redirecting to dashboard...", {
            duration: 3000,
          });

          // Add a small delay for better UX
          setTimeout(() => {
            router.push("/dashboard");
          }, 1500);
        } else {
          setFormErrors(
            err instanceof Error
              ? { general: "Invalid information. Please try again." }
              : { general: "Login failed. Please try again." }
          );
        }
      }
    } catch (error) {
      console.error("An error occurred during login:", error);
      setIsLoading(false);
      toast.error(
        "Network error. Please check your connection and try again.",
        {
          title: "Connection Error",
          duration: 5000,
        }
      );
    }
  }

  return (
    <div className="relative">
      {isLoading && <LoadingSpinner />}
      <Container className="max-w-3xl login-section">
        <h2 className="text-secondary montserrat font-semibold text-xl text-center mb-3 lg:mb-9">
          LOG IN
        </h2>

        <div className="relative z-10 bg-cultured rounded-lg mx-auto top-[13px] md:top-[28px] lg:top-[2px] py-3 md:py-14 lg:py-14 md:px-9 shadow-gray-400 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] border border-gray-200 montserrat">
          <form
            onSubmit={handleLogin}
            className=" space-y-2 md:space-y-4 px-3 md:px-0  mx-auto py-3 md:py-0 md:w-2/3"
          >
            {formErrors.general && (
              <div className="bg-red-50 text-red-500 p-3 rounded-lg flex items-center gap-2 xs:w-11/12 sm:w-11/12 md:w-4/6 lg:w-4/6 exl:w-4/6 uws:w-4/6  mt-4 mb-4 mx-auto">
                <IoWarningOutline className="text-red-600" />
                {formErrors.general}
              </div>
            )}
            <div>
              <Label>MOBILE NUMBER</Label>
              <Input
                type="text"
                name="name"
                className="w-full mt-1"
                value={formData.xmobile}
                onChange={(event) =>
                  setFormData({ ...formData, xmobile: event.target.value })
                }
                placeholder="018XXXXXXX"
              />
              <span className="text-red-700">{formErrors.xmobile}</span>
            </div>
            <div>
              <Label>PASSWORD</Label>
              <Input
                type="password"
                name="password"
                className="w-full mt-1"
                value={formData.xpassword}
                onChange={(event) =>
                  setFormData({ ...formData, xpassword: event.target.value })
                }
                placeholder="Password"
              />
              <span className="text-red-700">{formErrors.xpassword}</span>
            </div>
            <div className="pt-3 md:pt-2">
              <Button
                className="bg-secondary text-xs py-3 shadow-btn transition-all duration-200 hover:bg-secondary/90 disabled:opacity-50 disabled:cursor-not-allowed"
                type="submit"
                disabled={isLoading}
              >
                {isLoading ? "SIGNING IN..." : "SUBMIT"}
              </Button>
            </div>

            <div className="text-right">
              <Link
                href="/forgot-password"
                className="text-sm font-semibold text-primary"
              >
                Forgot your password?
              </Link>
            </div>
          </form>
          <div className="mx-auto md:w-2/3">
            <p className="montserrat text-xs font-normal text-center mt-6 md:mt-12">
              For New Registration, Click Here
            </p>
            <div className="px-3 sm:px-0">
              <Link href="/registration">
                <Button className="bg-richBlue mt-4 text-xs py-3 shadow-btn">
                  LOG IN / SIGN UP
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Login;
