"use server";
import { changePassword as authChangePassword } from "@/actions/auth";
import { getServerSession } from "next-auth";
import { options } from "@/lib/auth";

// Server-side validation function
export async function validatePasswordChange(formData) {
  const errors = {};

  // Check if current password is provided
  if (!formData.currentPassword || formData.currentPassword.trim() === "") {
    errors.currentPassword = "Current password is required";
  }

  // Check if new password is provided
  if (!formData.newPassword || formData.newPassword.trim() === "") {
    errors.newPassword = "New password is required";
  } else if (formData.newPassword.length < 6) {
    errors.newPassword = "Password must be at least 6 characters long";
  }

  // Check if confirm password matches
  if (!formData.confirmPassword || formData.confirmPassword.trim() === "") {
    errors.confirmPassword = "Confirm password is required";
  } else if (formData.newPassword !== formData.confirmPassword) {
    errors.confirmPassword = "Passwords do not match";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

// Server action wrapper for password change
export async function changePassword(formData) {
  try {
    // Get session to retrieve mobile number
    const session = await getServerSession(options);

    if (!session?.user?.mobile) {
      return {
        success: false,
        errors: {
          general: "User session not found or mobile number missing.",
        },
      };
    }

    // Transform field names to match what authChangePassword expects
    const transformedData = {
      xpassword: formData.newPassword,
      xcpassword: formData.confirmPassword,
      xmobile: session.user.mobile,
    };

    const result = await authChangePassword(transformedData);
    return result;
  } catch (error) {
    console.error("Password change error:", error);
    return {
      success: false,
      errors: {
        general: "Something went wrong. Please try again later.",
        message: error.message,
      },
    };
  }
}
