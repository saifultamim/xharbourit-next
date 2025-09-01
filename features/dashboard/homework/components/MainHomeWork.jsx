import Breadcrumb from "@/components/ui/Breadcrumb";
import Card from "@/components/ui/card/Card";
import CardDescription from "@/components/ui/card/CardDescription";
import CardHead from "@/components/ui/card/CardHead";
import CardTitle from "@/components/ui/card/CardTitle";
import ManageHomeWork from "./ManageHomeWork";
import CardContent from "@/components/ui/card/CardContent";
import { getServerSession } from "next-auth";
import { options } from "@/lib/auth";
import { studentService } from "@/services/student.service";

const MainHomeWork = async () => {
  const session = await getServerSession(options);

  const studentEnrollCourses = await studentService.getStudentEnrollCourses(
    parseInt(session?.user?.id)
  );

  return (
    <div>
      <Breadcrumb crumb="Home Works" />
      <Card>
        <CardHead>
          <CardTitle>Homework Submission</CardTitle>
          <CardDescription>
            Submit your homework on time and stay on track with your coursework.
            This page provides an overview of your assignments and their
            submission deadlines.
          </CardDescription>
        </CardHead>
        <CardContent>
          <ManageHomeWork
            studentEnrollCourses={studentEnrollCourses}
            studentId={session?.user?.id}
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default MainHomeWork;
