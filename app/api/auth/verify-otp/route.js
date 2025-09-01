import { NextResponse } from "next/server";
import { AuthService } from "@/services/auth.service";
import { otpSchema } from "@/lib/validations/auth.validation";
import { apiDelay } from "@/utils/apiDelay";

const authService = new AuthService();

export async function POST(req) {
  try {
    await apiDelay();

    const body = await req.json();
    const result = otpSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }

    const { phoneNumber, otpCode } = result.data;
    const { isValid, error } = await authService.verifyOtp(
      phoneNumber,
      otpCode
    );
    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid or expired OTP" },
        { status: 400 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    const errorMessage =
      error instanceof Error
        ? error.message
        : "Unknown error occurred in otp-verify";
    console.error("API Error:", {
      error: errorMessage,
      stack: error instanceof Error ? error.stack : undefined,
    });

    return NextResponse.json(
      {
        error: "Internal server error",
        details: errorMessage,
      },
      { status: 500 }
    );
  }
}
