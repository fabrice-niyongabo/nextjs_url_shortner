import DashboardSideBar from "@/components/dashboard-sidebar";
import DashboardTopBar from "@/components/dashboard-topbar";
import { protectedSession } from "@/lib/authProtected";

async function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = await protectedSession();
  return (
    <div className="relative min-h-screen bg-gray-100 overflow-hidden">
      <DashboardTopBar />
      <DashboardSideBar session={session} />

      <div className="p-5 overflow-y-auto h-[cak=lc(100vh-4rem)] mt-16 ml-15">
        {children}
      </div>
    </div>
  );
}

export default DashboardLayout;
