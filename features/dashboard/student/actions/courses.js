"use server";

import { options } from "@/lib/auth";
import { studentService } from "@/services/student.service";
import { getServerSession } from "next-auth";

export const getStudentEnrolledCourses = async () => {
  const session = await getServerSession(options);

  if (!session?.user?.id) {
    return {
      success: false,
      message: "Unauthorized",
      status: 401,
    };
  }

  try {
    const enrolledCourses = await studentService.getStudentEnrollCourses(
      parseInt(session.user.id)
    );

    return {
      success: true,
      message: "Student courses fetched successfully",
      status: 200,
      data: enrolledCourses,
    };
  } catch (error) {
    console.error("Error fetching student courses:", error);
    return {
      success: false,
      message: "Failed to fetch student courses",
      status: 500,
    };
  }
};