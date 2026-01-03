"use client";

import { usePathname } from "next/navigation";

import Link from "next/link";
import Container from "../Container";
import { Session } from "next-auth";
import AccountMenu from "./AccountMenu";

interface IProps {
  session: Session | null;
}

function CustomNav({ session }: IProps) {
  const pathName = usePathname();
  const guestRoutes = ["/", "/login", "/register"];
  return (
    <>
      {guestRoutes.includes(pathName) && (
        <div className="bg-[#031F39] py-5">
          <Container>
            <div className="flex items-center justify-between gap-4 md:gap-6">
              <Link href="/">
                URL <span className="text-[#F36500]">Shortener</span>
              </Link>
              <ul className="flex items-center justify-between gap-4 md:gap-6 text-white">
                <li>
                  <Link href="#" className="text-sm hover:text-orange-500">
                    Platform
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-sm hover:text-orange-500">
                    Solutions
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-sm hover:text-orange-500">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-sm hover:text-orange-500">
                    Resources
                  </Link>
                </li>
              </ul>
              {!session?.user ? (
                <ul className="flex items-center justify-between gap-4 md:gap-6">
                  <li>
                    <Link
                      href="/login"
                      className="font-bold text-sm hover:text-orange-500 text-white"
                    >
                      Login
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/register"
                      className="bg-blue-600 py-2 px-5 rounded-md text-sm hover:bg-orange-500 text-white"
                    >
                      Register
                    </Link>
                  </li>
                </ul>
              ) : (
                <AccountMenu session={session} />
              )}
            </div>
          </Container>
        </div>
      )}
    </>
  );
}

export default CustomNav;
