import { hash } from "bcrypt";
import { NextResponse } from "next/server";
import { registrationSchema } from "@/lib/validations/auth.validation";
import z from "zod";
import prisma from "@/prisma/prisma";

export async function POST(req) {
  try {
    // Step 1: Parse the request body
    const body = await req.json();

    // Step 2: Validate the data
    const validation = registrationSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }

    // Step 3: Check if user already exists
    const existingUser = await prisma.edustudent.findUnique({
      where: { email: validation?.data?.xstuemail },
    });

    if (existingUser) {
      console.warn(
        "User already exists with email:",
        validation?.data?.xstuemail
      );
      return NextResponse.json(
        { message: "User already exists" },
        { status: 400 }
      );
    }

    // Step 4: Hash the password
    const hashedPassword = await hash(validation?.data?.xpassword, 12);

    // Step 5: Create new user and profile
    await prisma.user.create({
      data: {
        bizid: 6,
        xdob: new Date(),
        xemail: "test@gmail.com",
        xstuname: validation?.data?.xstuname,
        xstuemail: validation?.data?.xstuemail,
        xmobile: validation?.data?.xmobile,
        xpassword: hashedPassword,
        xfname: validation?.data?.xfname,
        xfmobile: validation?.data?.xfmobile,
        xguardian: validation?.data?.xguardian,
        xgurdianmobile: validation?.data?.xgurdianmobile,
        xaddress: validation?.data?.xaddress,
        xrefno: validation?.data?.xrefno,
        xnid: validation?.data?.xnid,
        xdistrict: validation?.data?.xdistrict,
        xcountry: validation?.data?.xcountry,
        xsex: "Other",
      },
    });

    return NextResponse.json(
      { message: "User created successfully" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error occurred at:", new Date().toISOString());
    console.error("Full Error Details:", error);

    if (error instanceof z.ZodError) {
      const fieldErrors = error.errors.reduce((acc, curr) => {
        acc[curr.path[0]] = curr.message;
        return acc;
      }, {});
      return NextResponse.json(
        { message: "Validation failed", errors: fieldErrors },
        { status: 400 }
      );
    }

    // if (error instanceof z.ZodError) {
    //   console.warn("Validation Error:", error.errors);
    //   return NextResponse.json(
    //     { message: "Validation failed", errors: error.errors },
    //     { status: 400 }
    //   );
    // }

    if (error instanceof prisma.PrismaClientKnownRequestError) {
      // Handle Prisma specific errors
      if (error.code === "P2002") {
        console.warn("Unique constraint violation on:", error.meta.target);
        return NextResponse.json(
          { message: "Email or phone already in use" },
          { status: 400 }
        );
      }
    }

    return NextResponse.json(
      { message: "Internal Server Error", error: error.message },
      { status: 500 }
    );
  }
}
