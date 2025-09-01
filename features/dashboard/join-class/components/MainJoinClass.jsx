import Breadcrumb from "@/components/ui/Breadcrumb";
import Card from "@/components/ui/card/Card";
import CardContent from "@/components/ui/card/CardContent";
import CardDescription from "@/components/ui/card/CardDescription";
import CardHead from "@/components/ui/card/CardHead";
import CardTitle from "@/components/ui/card/CardTitle";
import { Suspense } from "react";
import ClassLists from "./ClassList";
import { getJoinClassInformation } from "../actions/join-class-info";

const MainJoinClass = async () => {
  const classResponse = await getJoinClassInformation();

  // Extract the actual class data from the response
  const classes = classResponse?.success ? classResponse.data : [];

  return (
    <div>
      <Breadcrumb crumb="join-class" />
      <Card>
        <CardHead>
          <CardTitle>Join Class</CardTitle>
          <CardDescription>
            Manage your class attendance and join seamlessly.
          </CardDescription>
        </CardHead>
        <CardContent>
          <div className="space-y-6">
            <Suspense
              fallback={<div className="text-red-200">Loading Classess...</div>}
            >
              <ClassLists classes={classes} />
            </Suspense>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MainJoinClass;
