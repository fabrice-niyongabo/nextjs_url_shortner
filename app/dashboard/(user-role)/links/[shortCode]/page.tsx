import BackButton from "@/components/BackButton";
import CopyButton from "@/components/CopyButton";
import Cities from "@/components/features/link-details/Cities";
import Engagement from "@/components/features/link-details/engagement";
import NotFound from "@/components/NotFound";
import ShareButton from "@/components/ShareButton";
import CustomButton from "@/components/ui/customButton";
import prisma from "@/lib/prisma";
import { Calendar, CircleX, ImageIcon } from "lucide-react";
import { headers } from "next/headers";
import Image from "next/image";

interface PageProps {
  params: Promise<{ shortCode: string }>;
}

async function LinkDetailsPage({ params }: PageProps) {
  const { shortCode } = await params;
  const header = await headers();
  const protocal = header.get("x-forwarded-proto") || "http";

  const url = await prisma.url.findUnique({
    where: { shortCode },
  });

  if (!url) return <NotFound title="Invalid short code." />;

  return (
    <div>
      <BackButton href="/dashboard/links" />
      <div className="mt-5 bg-white rounded-md p-10">
        <div className="flex items-center justify-between gap-5">
          <h1 className="text-2xl font-bold line-clamp-1 flex-1">
            {url.title}
          </h1>
          <div className="flex items-center justify-center gap-3">
            <CopyButton
              textToCopy={`${protocal}://${header.get("host")}/${
                url.shortCode
              }`}
            />
            <ShareButton
              url={`${protocal}://${header.get("host")}/${url.shortCode}`}
            />
            <CustomButton
              variant={"outline"}
              className="text-red-600 hover:cursor-pointer hover:bg-red-600! hover:text-white"
            >
              <CircleX />
              <span>Delete</span>
            </CustomButton>
          </div>
        </div>

        {/* link details */}
        <div className="mt-5 flex items-center justify-between gap-3">
          {/* image */}
          <div className="flex items-center justify-center p-2 border rounded-full">
            {url.icon ? (
              <Image src={url.icon} alt={url.title} width={35} height={35} />
            ) : (
              <ImageIcon size={35} />
            )}
          </div>
          {/* image */}
          <div className="flex-1">
            <p className="text-md text-blue-600 font-semibold line-clamp-1">
              <a
                className="hover:underline"
                target="_blank"
                href={`${protocal}://${header.get("host")}/${url.shortCode}`}
              >{`${header.get("host")}/${url.shortCode}`}</a>
            </p>
            <p className="text-gray-500 line-clamp-1 text-xs">
              <a href={url.longUrl} className="hover:underline" target="_blank">
                {url.longUrl}
              </a>
            </p>
          </div>
        </div>
        {/* END: link details */}

        {/* card footer */}
        <div className="border-t pt-2 mt-5">
          <div className="flex items-center justify-start gap-2">
            <Calendar size={18} />
            <p className="text-sm">{url.createdAt.toUTCString()}</p>
          </div>
        </div>
        {/* END: card footer */}
      </div>

      <Engagement urlId={url.id} />
      <Cities urlId={url.id} />
    </div>
  );
}

export default LinkDetailsPage;
