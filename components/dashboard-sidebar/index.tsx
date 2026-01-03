import {
  DollarSignIcon,
  Home,
  Kayak,
  LinkIcon,
  User,
  UsersRound,
} from "lucide-react";
import { Session } from "next-auth";
import Link from "next/link";
import { ComponentType } from "react";
import SidebarItem from "./SidebarItem";

interface IProps {
  session: Session;
}

interface IItem {
  label: string;
  icon: ComponentType;
  href: string;
}
function DashboardSideBar({ session }: IProps) {
  const sidebarItems: IItem[] =
    session?.user.role === "ADMIN"
      ? [
          {
            label: "Dashboard",
            icon: Home,
            href: "/dashboard",
          },
          {
            label: "Pricing",
            icon: DollarSignIcon,
            href: "/dashboard/pricing",
          },
          {
            label: "Users",
            icon: UsersRound,
            href: "/dashboard/users",
          },
          {
            label: "Profile",
            icon: User,
            href: "/dashboard/profile",
          },
        ]
      : [
          {
            label: "Dashboard",
            icon: Home,
            href: "/dashboard",
          },
          {
            label: "Links",
            icon: LinkIcon,
            href: "/dashboard/links",
          },
          {
            label: "Profile",
            icon: User,
            href: "/dashboard/profile",
          },
        ];
  return (
    <div className="fixed top-0 bottom-0 w-15 bg-white border-r-gray-200 p-3">
      <div className="flex items-center justify-center">
        <Link href="/">
          <Kayak className="text-orange-500" size={30} />
        </Link>
      </div>
      <div className="flex flex-col gap-3 mt-5">
        {sidebarItems.map((item, index) => (
          <SidebarItem
            key={index}
            href={item.href}
            icon={item.icon}
            label={item.label}
          />
        ))}
      </div>
    </div>
  );
}

export default DashboardSideBar;
