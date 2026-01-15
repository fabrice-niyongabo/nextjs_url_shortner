import { minifyNumber } from "@/lib/helpers";
import prisma from "@/lib/prisma";
import { Link2 } from "lucide-react";
import { Session } from "next-auth";
import Link from "next/link";

interface IProps {
  session: Session;
}

async function Urls({ session }: IProps) {
  const urlsCount = await prisma.url.count({
    where: {
      userId: session.user.id,
    },
  });
  return (
    <Link href={"/dashboard/links"}>
      <div className="bg-linear-to-bl from-blue-900 via-blue-400 to-blue-900 p-5 rounded-md h-full">
        <p className="text-lg font-semibold flex items-center gap-2">
          <Link2 />
          <span>My URLs</span>
        </p>
        <p className="text-4xl text-center mt-3">{minifyNumber(urlsCount)}</p>
      </div>
    </Link>
  );
}

export default Urls;
