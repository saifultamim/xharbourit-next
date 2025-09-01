import Breadcrumb from "@/components/ui/Breadcrumb";
import Card from "@/components/ui/card/Card";
import CardContent from "@/components/ui/card/CardContent";
import CardDescription from "@/components/ui/card/CardDescription";
import CardHead from "@/components/ui/card/CardHead";
import CardTitle from "@/components/ui/card/CardTitle";
import ManageNotice from "@/features/dashboard/notice/components/ManageNotice";
import { options } from "@/lib/auth";
import { studentService } from "@/services/student.service";
import { getServerSession } from "next-auth";

const NoticesPage = async () => {
  const session = await getServerSession(options);

  const studentEnrollCourses = await studentService.getStudentEnrollCourses(
    parseInt(session?.user?.id)
  );
  return (
    <div>
      <Breadcrumb crumb="Notices" />
      <Card>
        <CardHead>
          <CardTitle>Important Notices</CardTitle>
          <CardDescription>
            Stay updated with the latest notices regarding your courses. This
            page provides all the important announcements, deadlines, and
            events.
          </CardDescription>
        </CardHead>
        <CardContent>
          <ManageNotice
            studentEnrollCourses={studentEnrollCourses}
            studentId={session?.user?.id}
            batch={studentEnrollCourses?.xbatch}
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default NoticesPage;
