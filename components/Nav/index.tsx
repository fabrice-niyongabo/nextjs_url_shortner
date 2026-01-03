import { auth } from "@/auth";
import CustomNav from "./CustomNav";

async function Nav() {
  const session = await auth();
  return <CustomNav session={session} />;
}

export default Nav;
