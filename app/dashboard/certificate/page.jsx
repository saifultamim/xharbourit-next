import React from "react";
import DownloadCertificate from "@/features/dashboard/certificate/DownloadCertificate";
import { getCertificatePageData } from "@/features/dashboard/certificate/actions/certificate-data";

async function CertificatePage() {
  const { courses, studentId } = await getCertificatePageData();
  
  return <DownloadCertificate courses={courses} studentId={studentId} />;
}

export default CertificatePage;
