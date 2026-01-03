"use client";

import { signOut } from "next-auth/react";
import { DropdownMenuItem, DropdownMenuShortcut } from "../ui/dropdown-menu";
import { LogOutIcon } from "lucide-react";
import { useRouter } from "next/navigation";

function Loggout() {
  const router = useRouter();
  const handleLogout = async () => {
    await signOut();
    router.push("/login");
  };
  return (
    <DropdownMenuItem
      className="text-red-500 hover:cursor-pointer"
      onClick={handleLogout}
    >
      Log out
      <DropdownMenuShortcut>
        <LogOutIcon className="h-4 w-4 text-red-500" />
      </DropdownMenuShortcut>
    </DropdownMenuItem>
  );
}

export default Loggout;
