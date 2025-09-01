"use server";

import { options } from "@/lib/auth";
import { studentService } from "@/services/student.service";
import { getServerSession } from "next-auth";

export const getStudentEnrollBatches = async () => {
  const session = await getServerSession(options);

  if (!session?.user?.id) {
    return {
      success: false,
      message: "Unauthorized",
      status: 401,
    };
  }

  try {
    const enrolledBatches = await studentService.getAssignedBatches(
      parseInt(session.user.id)
    );

    return {
      success: true,
      message: "Student batches fetched successfully",
      status: 200,
      data: enrolledBatches,
    };
  } catch (error) {
    console.error("Error fetching student batches:", error);
    return {
      success: false,
      message: "Failed to fetch student batches",
      status: 500,
    };
  }
};