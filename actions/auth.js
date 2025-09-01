"use server";
import bcrypt from "bcrypt";
import {
  registrationSchema,
  forgotPasswordSchema,
} from "@/lib/validations/auth.validation";
import { StudentService } from "@/services/student.service";
import * as z from "zod";

const studentService = new StudentService();

export async function registerUser(formData) {
  try {
    const validatedData = registrationSchema.safeParse(formData);
    if (!validatedData.success) {
      const errors = validatedData.error.issues;
      const formattedErrors = errors.reduce((acc, issue) => {
        const key = issue.path.join(".");
        acc[key] = issue.message;
        return acc;
      }, {});
      return {
        success: false,
        errors: formattedErrors,
      };
    }
    const { isCompleteRegistration } =
      await studentService.checkRegistrationStatus(
        validatedData?.data?.xmobile
      );
    if (isCompleteRegistration) {
      return {
        success: false,
        errors: {
          xmobile: "Account already registered",
        },
      };
    }
    const { xcpassword, xpassword, ...restOfData } = validatedData.data;
    const hashedPassword = await bcrypt.hash(xpassword, 10);
    const updatedData = {
      ...restOfData,
      xpassword: hashedPassword,
    };

    const user = await studentService.updateStudentByPhone(
      updatedData?.xmobile,
      updatedData
    );

    return { success: true, user };
  } catch (error) {
    if (error instanceof z.ZodError) {
      const fieldErrors = error.errors.reduce((acc, curr) => {
        acc[curr.path[0]] = curr.message;
        return acc;
      }, {});

      return {
        success: false,
        errors: fieldErrors,
      };
    }

    return {
      success: false,
      errors: {
        general: "Someting went wrong. Please try again laters.",
        messsage: error.message,
      },
    };
  }
}

export async function changePassword(formData) {
  try {
    const validatedData = forgotPasswordSchema.safeParse(formData);

    if (!validatedData.success) {
      const errors = validatedData.error.issues;
      const formattedErrors = errors.reduce((acc, issue) => {
        const key = issue.path.join(".");
        acc[key] = issue.message;
        return acc;
      }, {});
      return {
        success: false,
        errors: formattedErrors,
      };
    }

    const { isCompleteRegistration } =
      await studentService.checkRegistrationStatus(
        validatedData?.data?.xmobile
      );

    if (!isCompleteRegistration) {
      return {
        success: false,
        errors: {
          xmobile: "Account not registered",
        },
      };
    }

    const { xcpassword, xpassword, ...restOfData } = validatedData.data;
    const hashedPassword = await bcrypt.hash(xpassword, 10);
    const updatedData = {
      ...restOfData,
      xpassword: hashedPassword,
    };

    const user = await studentService.updateStudentByPhone(
      updatedData?.xmobile,
      updatedData
    );

    return { success: true, user };
  } catch (error) {
    console.error("Full Error Details:", error);
    if (error instanceof z.ZodError) {
      const fieldErrors = error.errors.reduce((acc, curr) => {
        acc[curr.path[0]] = curr.message;
        return acc;
      }, {});

      return {
        success: false,
        errors: fieldErrors,
      };
    }

    return {
      success: false,
      errors: {
        general: "Someting went wrong. Please try again later.",
        messsage: error.message,
      },
    };
  }
}
