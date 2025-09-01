import { redirect } from "next/navigation";
import Card from "@/components/ui/card/Card";
import CardHead from "@/components/ui/card/CardHead";
import CardTitle from "@/components/ui/card/CardTitle";
import CardDescription from "@/components/ui/card/CardDescription";
import CardContent from "@/components/ui/card/CardContent";
import ManageStudyMaterial from "@/features/dashboard/study-material/components/ManageStudyMaterial";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { getServerSession } from "next-auth";
import { options } from "@/lib/auth";
import { studentService } from "@/services/student.service";

const StudyMaterialPage = async () => {
  const session = await getServerSession(options);
  if (!session?.user) {
    redirect("/login");
  }
  const studentEnrollCourses = await studentService.getStudentEnrollCourses(
    parseInt(session?.user?.id)
  );

  return (
    <div>
      <Breadcrumb crumb=">Study Materials" />
      <Card>
        <CardHead>
          <CardTitle>Study Material</CardTitle>
          <CardDescription>
            Access a wide range of study materials including notes, video,
            guides, and resources to help you excel in your academic journey.
            Stay organized and prepare effectively for your exams.
          </CardDescription>
        </CardHead>
        <CardContent>
          <ManageStudyMaterial
            studentEnrollCourses={studentEnrollCourses}
            studentId={session?.user?.id}
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default StudyMaterialPage;
