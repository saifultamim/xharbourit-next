import prisma from "@/prisma/prisma";
import { BIZID } from "@/utils/data/constant";
import { NextResponse } from "next/server";
export async function POST(req, res) {
  try {
    if (req.method !== "POST") {
      return res.status(405).json({ message: "Method Not Allowed" });
    }

    // const { otpInfo } = await req.body;
    const { otpInfo } = await req.json();

    if (!otpInfo || typeof otpInfo !== "object" || !otpInfo.xmobile) {
      return NextResponse.json({
        code: 400,
        status: "failed",
        message: "Invalid request payload",
      });
    }

    const user = await prisma.edustudent.findUnique({
      where: {
        bizid_xmobile: {
          bizid: BIZID,
          xmobile: otpInfo.xmobile,
        },
      },
      select: {
        xmobile: true,
      },
    });

    if (otpInfo.formType === "forgotpass") {
      return handleForgotPassword(res, user);
    }

    return handleNormalCase(res, user);
  } catch (error) {
    console.error("Mobile number checking error: ", error.message);
    return NextResponse.json({ message: error.message });
  }
}
