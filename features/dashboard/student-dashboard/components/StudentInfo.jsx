

import { useSession } from "next-auth/react";
export default function StudentInfo({ user }) {
  

  return (
    <div className="bg-neutral-50 shadow-lg rounded-lg flex flex-col md:flex-row items-center justify-between px-5 sm:px-6 py-6 mb-4">
      {/* Left Side: Welcome Text */}
     

      <div
        className={`md:w-1/2 mt-6 md:mt-0 grid grid-cols-1 md:grid-cols-${
          1 == 1 ? "3" : "2"
        } gap-6`}
      >
        {/* Overall Progress Card */}
       
      </div>
    </div>
  );
}

