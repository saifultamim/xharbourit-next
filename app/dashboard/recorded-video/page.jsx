import React from "react";
import { getCourseInformation } from "@/features/dashboard/recorded-video/actions/course-info";
import ManageRecordedVideo from "@/features/dashboard/recorded-video/components/ManageRecordedVideo";

async function RecordedVideoPage() {
  const courseInformation = await getCourseInformation();
  return (
    <div>
      <ManageRecordedVideo courses={courseInformation?.data || []} />
    </div>
  );
}

export default RecordedVideoPage;
