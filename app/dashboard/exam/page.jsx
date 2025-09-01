import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { options } from "@/lib/auth";
import { studentService } from "@/services/student.service";
import MainExam from "@/features/dashboard/exam/components/MainExam";

async function Exampage() {
  const session = await getServerSession(options);
  if (!session?.user) {
    redirect("/login");
  }
  const studentEnrollCourses = await studentService.getStudentEnrollCourses(
    parseInt(session?.user?.id)
  );

  return <MainExam studentEnrollCourses={studentEnrollCourses} studentId={session?.user?.id} />;
}

export default Exampage;
