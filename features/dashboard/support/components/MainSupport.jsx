import { SupportManagement } from "./SupportManagement";
import { getSessionLink } from "../actions/session-link";
import { getSupportLogs } from "../actions/support-log";
import { getStudentEnrolledCourses } from "../../student/actions/courses";

const MainSupport = async () => {
  let initialPosts = [];
  let initialLogs = [];
  let initialLinks;
  let initialCategories;
  // Fetch live session links from database
  const sessionLinkResponse = await getSessionLink();

  // Use fetched data if available
  if (sessionLinkResponse.success) {
    initialLinks = sessionLinkResponse.data[0];
  }

  const supportLogsResponse = await getSupportLogs();
  if (supportLogsResponse.success) {
    initialLogs = supportLogsResponse.data;
  }

  const supportCategoriesResponse = await getStudentEnrolledCourses();
  if (supportCategoriesResponse.success) {
    initialCategories = supportCategoriesResponse.data;
  }

  return (
    <div>
      <SupportManagement
        links={initialLinks}
        logs={initialLogs}
        categories={initialCategories}
      />
    </div>
  );
};

export default MainSupport;
