import { Input } from "../ui/input";
import { AccountMenu } from "./AccountMenu";
import { protectedSession } from "@/lib/authProtected";

async function DashboardTopBar() {
  const session = await protectedSession();
  return (
    <div className="fixed top-0 right-0 left-15 h-16 bg-white border-b p-3">
      <div className="flex items-center justify-between gap-5">
        <div className="flex-1">
          {session.user.role === "USER" ? (
            <div className="md:w-1/2">
              <Input className="w-full" placeholder="Search..." />
            </div>
          ) : (
            <p className="font-semibold text-sm">Admin Dashboard</p>
          )}
        </div>
        <AccountMenu session={session} />
      </div>
    </div>
  );
}

export default DashboardTopBar;
