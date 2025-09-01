import prisma from "@/lib/db";
import { BIZID } from "@/lib/constant";
import { StudentService } from "./student.service";
export class ClassService {
   static studentService;

  constructor() {
    this.studentService = new StudentService();
  }
  async getClasses(studentId) {
    const studentBatches = await this.studentService.getAssignBatchesId(
      studentId
    );

    const classess = await prisma.classdet.findMany({
      where: {
        bizid: BIZID,
        xbatch: {
          in: studentBatches,
        },
      },
      select: {
        xclass: true,
        xstartdate: true,
        xenddate: true,
        xstarttime: true,
        xendtime: true,
        xduration: true,
        xmeetingpass: true,
        xjoinlink: true,
        xlesson: true,
        xbatch: true,
        xitemcode: true,
        lesson: { select: { xdesc: true } },
        batch: { select: { xbatchname: true } },
        seitem: { select: { xdesc: true } },
      },
    });

    return classess;
  }

  static async storeClassAttendance(attendanceData, studentId) {
    const data = await prisma.eduattendance.create({
      data: {
        bizid: BIZID,
        xdate: new Date(),
        xstudent: studentId,
        xclass: attendanceData?.xclass,
        xitemcode: attendanceData?.xitemcode,
        xbatch: attendanceData?.xbatch,
        xlessonno: attendanceData?.xlesson,
        xlessonname: attendanceData?.lesson
          ? attendanceData?.lesson?.xdesc
          : "",
      },
    });

    return data;
  }

  async saveClassAttendance(attendanceData, studentId) {
    return this.storeClassAttendance(attendanceData, studentId);
  }

  async getClassAttendenceByStudent(classId, studentId) {
    const attendance = await prisma.eduattendance.findUnique({
      where: {
        bizid_xstudent_xclass: {
          bizid: BIZID,
          xclass: classId,
          xstudent: studentId,
        },
      },
      select: {
        xclass: true,
        xstudent: true,
        xflag: true,
      },
    });

    return attendance;
  }
}

export const classSerivce = new ClassService();
