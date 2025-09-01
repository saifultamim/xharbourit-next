import Card from "@/components/ui/card/Card";
import CardContent from "@/components/ui/card/CardContent";
import CardHead from "@/components/ui/card/CardHead";
import CardTitle from "@/components/ui/card/CardTitle";
import ActiveCourseList from "./StudentEnrollCourses";
import AssignBatchList from "./StudentAssignBatchs";
import NoticeList from "../../notice/components/List";
import ClassLists from "../../join-class/components/ClassList";
import { getStudentDashboardData } from "../actions/student-data";

const StudentDashboard = async () => {
  const { student, courses, batches, notices, classes } = await getStudentDashboardData();

  // Fallback data if no student found
  const studentName = student?.xstuname || "Student";
  const studentId = student?.xstudent || "N/A";
  const studentRefNo = student?.xrefno || studentId;
  return (
    <div>
      <div className="space-y-6">
        <div className="md:w-1/2">
          <div className="flex flex-col gap-2 text-lg md:text-xl xl:text-3xl font-title text-primary-500">
            <div>
              Welcome back,&nbsp;
              <span className="font-bold text-2xl">{studentName}</span>
            </div>
            <span className="text-lg">Your ID is: {studentRefNo}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Enroll Courses */}
          <Card>
            <CardHead>
              <CardTitle>Enroll Courses</CardTitle>
            </CardHead>
            <CardContent>
              <ActiveCourseList courses={courses} />
            </CardContent>
          </Card>

          {/* Assign Batches */}
          <Card>
            <CardHead>
              <CardTitle>Assign Batches</CardTitle>
            </CardHead>
            <CardContent>
              <AssignBatchList assignBatches={batches} />
            </CardContent>
          </Card>

          {/* Batch Notices */}
          <Card>
            <CardHead>
              <CardTitle>Recent Notices</CardTitle>
            </CardHead>
            <CardContent>
              <NoticeList notices={notices} />
            </CardContent>
          </Card>

          {/* Class Schedule */}

          <Card>
            <CardHead>
              <CardTitle>Class Schedule</CardTitle>
            </CardHead>
            <CardContent>
              <ClassLists classes={classes} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
