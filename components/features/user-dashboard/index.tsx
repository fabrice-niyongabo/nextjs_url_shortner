import { headers } from "next/headers";
import QuickLinks from "./QuickLinks";
import Clicks from "./Clicks";
import Urls from "./Urls";
import { protectedUserSession } from "@/lib/authProtected";

async function UserDashboard() {
  const session = await protectedUserSession();
  const header = await headers();
  const host = header.get("host") || "";
  const protocal = header.get("x-forwarded-proto") || "http";

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <div className="col-span-2">
          <QuickLinks protocal={protocal} host={host} />
        </div>
        <Clicks session={session} />
        <Urls session={session} />
      </div>
    </div>
  );
}

export default UserDashboard;
