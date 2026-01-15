import AdminDashboard from "@/components/features/admin-dashboard";
import UserDashboard from "@/components/features/user-dashboard";
import { protectedSession } from "@/lib/authProtected";

async function DashboardPage() {
  const session = await protectedSession();
  return (
    <>
      {session.user.role === "USER" && <UserDashboard />}
      {session.user.role === "ADMIN" && <AdminDashboard />}
    </>
  );
}

export default DashboardPage;
