import AppHeader from "@/components/dashboard/layout/app-header";
import AppSidebar from "@/components/dashboard/layout/app-sidebar";
import { Providers } from "@/components/dashboard/SessionProvider";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { SidebarProvider } from "@/contexts/SidebarContext";
import { Suspense } from "react";

export default function StudentDashboardLayout({ children }) {
  return (
    <>
      <SidebarProvider>
        <div className="flex flex-1 flex-col min-h-screen">
          <AppSidebar />
          <Providers>
            <div className="sm:pl-64">
              <AppHeader />
              <main className="flex flex-1 flex-col">
                <div className="px-4 sm:px-10 pt-6 pb-16">
                  <Suspense fallback={<LoadingSpinner />}>{children}</Suspense>
                </div>
              </main>
            </div>
          </Providers>
        </div>
      </SidebarProvider>
    </>
  );
}
