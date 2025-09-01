import prisma from "@/prisma/prisma";
import { BIZID, OTP_EXPIRY_SECONDS } from "@/utils/data/constant";

export class StudentService {
  async getStudentByPhone(phone) {
    const student = await prisma.edustudent.findFirst({
      where: {
        xmobile: phone,
        bizid: BIZID,
      },
      select: {
        xstudent: true,
        xstuname: true,
        xstuemail: true,
        xmobile: true,
        xpassword: true,
        xverified: true,
        bizid: true,
        xotp: true,
        xotptime: true,
        // ximage: true,
      },
    });
    return student;
  }

  // Method to create or update a student
  async createOrUpdateStudent(phoneNumber, otp) {
    return await prisma.edustudent.upsert({
      where: {
        bizid_xmobile: {
          bizid: BIZID,
          xmobile: phoneNumber,
        },
      },
      update: {
        xotp: otp,
        xotptime: new Date(Date.now() + OTP_EXPIRY_SECONDS * 1000),
      },
      create: {
        bizid: BIZID,
        xmobile: phoneNumber,
        xotp: otp,
        xstuemail: "",
        xaddress: "",
        xstuname: "",
        xsex: "",
        xotptime: new Date(Date.now() + OTP_EXPIRY_SECONDS * 1000),
      },
      select: {
        xstudent: true,
        xstuname: true,
        xstuemail: true,
        xmobile: true,
        xpassword: true,
        xverified: true,
        bizid: true,
        xotp: true,
        xotptime: true,
      },
    });
  }

  async updateStudent(where, data) {
    try {
      return await prisma.edustudent.update({
        where: {
          ...where,
        },
        data: {
          ...data,
        },
      });
    } catch (error) {
      console.error("Error updating student:", error);
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error occurred";
      console.error("errorMessage-in-service", errorMessage);
      throw error;
    }
  }
  async updateStudentById(studentId, data) {
    return this.updateStudent({ id: studentId }, data);
  }

  async updateStudentByPhone(phoneNumber, data) {
    return this.updateStudent(
      {
        bizid_xmobile: {
          bizid: BIZID,
          xmobile: phoneNumber,
        },
      },
      data
    );
  }

  // Method to check registration and verification status
  async checkRegistrationStatus(phoneNumber) {
    const student = await this.getStudentByPhone(phoneNumber);

    if (!student) {
      return {
        isRegistered: false,
        isVerified: false,
        isCompleteRegistration: false,
      };
    }

    return {
      isRegistered: true,
      isVerified: student.xverified === 1,
      isCompleteRegistration: student.xstuemail !== "", // Checking if the email is set
    };
  }

  async getAssignedBatches(studentId) {
    const batches = await prisma.batch_assign.findMany({
      where: {
        xstudent: studentId,
        bizid: BIZID,
        xstatus: "ACTIVE",
      },
      select: {
        xsl: true,
        xbatch: true,
        batch: { select: { xbatchname: true } },
        seitem: { select: { xdesc: true } },
      },
    });

    return batches;
  }

  async getAssignBatchesId(studentId) {
    const batches = await prisma.batch_assign.findMany({
      where: {
        xstudent: studentId,
        bizid: BIZID,
        xstatus: "ACTIVE",
      },
      select: {
        xbatch: true,
      },
    });

    const batchId = batches.map((batch) => batch.xbatch);

    return batchId;
  }

  async getStudentEnrollCourses(studentId) {
    const courses = await prisma.$queryRaw`SELECT 
      course.xitemcode,
      course.xdesc,
      MAX(batch_assign.xbatch) AS xbatch
    FROM batch_assign
    JOIN seitem course ON batch_assign.xitemcode = course.xitemcode and batch_assign.bizid = course.bizid
    WHERE batch_assign.xstatus = '1' AND batch_assign.xstudent = ${studentId} and batch_assign.bizid = ${BIZID}
    GROUP BY course.xitemcode, course.xdesc;`;

    return courses;
  }
}

export const studentService = new StudentService();
