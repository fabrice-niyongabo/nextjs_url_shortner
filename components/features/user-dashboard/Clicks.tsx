import { minifyNumber } from "@/lib/helpers";
import prisma from "@/lib/prisma";
import { MousePointerClick } from "lucide-react";
import { Session } from "next-auth";

interface IProps {
  session: Session;
}
async function Clicks({ session }: IProps) {
  const clicksCount = await prisma.clicks.count({
    where: {
      url: {
        userId: session.user.id,
      },
    },
  });
  return (
    <div className="bg-white p-5 rounded-md">
      <p className="text-lg font-semibold flex items-center gap-2">
        <MousePointerClick />
        <span>Link Clicks</span>
      </p>
      <p className="text-4xl text-center mt-3">{minifyNumber(clicksCount)}</p>
    </div>
  );
}

export default Clicks;
