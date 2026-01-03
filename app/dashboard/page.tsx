import { auth } from "@/auth";

async function DashboardPage() {
  const session = await auth();
  return <div>DashboardPage</div>;
}

export default DashboardPage;
