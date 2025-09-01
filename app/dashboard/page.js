import dynamicImport from "next/dynamic";

// Force dynamic rendering to avoid static generation issues with getServerSession
export const dynamic = 'force-dynamic';

const StudentDashboard = dynamicImport(
  () => import("@/features/dashboard/student-dashboard/components/StudentHome"),
  {
    loading: () => (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    ),
    ssr: false
  }
);

export default function StudentDashboardPage() {
  return <StudentDashboard />;
}
