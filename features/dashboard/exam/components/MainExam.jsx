import Card from "@/components/ui/card/Card";
import CardHead from "@/components/ui/card/CardHead";
import CardTitle from "@/components/ui/card/CardTitle";
import CardDescription from "@/components/ui/card/CardDescription";
import CardContent from "@/components/ui/card/CardContent";
import ManageExam from "@/features/dashboard/exam/components/ManageExam";
import Breadcrumb from "@/components/ui/Breadcrumb";

export default async function MainExam({ studentEnrollCourses, studentId }) {
  return (
    <div>
      <Breadcrumb crumb="Exam" />
      <Card>
        <CardHead>
          <CardTitle>Examinations</CardTitle>
          <CardDescription>
            Access your scheduled exams, including regular assessments and
            re-exam opportunities. Stay updated on exam dates, guidelines, and
            eligibility to ensure smooth participation in your assessments.
          </CardDescription>
        </CardHead>
        <CardContent>
          <ManageExam studentEnrollCourses={studentEnrollCourses} studentId={studentId} />
        </CardContent>
      </Card>
    </div>
  );
}
