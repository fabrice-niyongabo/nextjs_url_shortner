import NotFound from "@/components/NotFound";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { PaginationWithLinks } from "@/components/ui/pagination-with-links";
import { protectedUserSession } from "@/lib/authProtected";
import prisma from "@/lib/prisma";
import {
  Calendar,
  ChartNoAxesColumn,
  CopyIcon,
  ImageIcon,
  LinkIcon,
  Share2,
} from "lucide-react";
import { headers } from "next/headers";
import Image from "next/image";
import Link from "next/link";

interface PageProps {
  searchParams?: Promise<{ page?: string; pageSize?: string }>;
}

async function LinksPage({ searchParams }: PageProps) {
  const session = await protectedUserSession();
  const header = await headers();
  const protocal = header.get("x-forwarded-proto") || "http";

  const params = await searchParams;
  const page = Number(params?.page) || 1;
  const limit = Number(params?.pageSize) || 10;
  const skip = (page - 1) * limit;

  const links = await prisma.url.findMany({
    where: {
      userId: session.user.id,
    },
    include: {
      _count: {
        select: { Clicks: true },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
    take: limit,
    skip: skip,
  });

  const total = await prisma.url.count({
    where: { userId: session.user.id },
  });

  return (
    <div>
      <PageHeader title="Links">
        <Link href="/dashboard/links/new">
          <Button className="bg-blue-500 text-white font-bold px-5 rounded-md hover:bg-orange-500 hover:cursor-pointer">
            Create Link
          </Button>
        </Link>
      </PageHeader>

      <div className="mt-5 flex flex-col gap-5">
        {links.length === 0 && <NotFound title="No links found" />}
        {links.map((link) => (
          <div
            key={link.id}
            className="bg-white p-5 rounded-md flex items-start justify-between gap-4"
          >
            <div className="flex items-center justify-center p-2 border rounded-full">
              {link.icon ? (
                <Image
                  src={link.icon}
                  alt={link.title || ""}
                  width={35}
                  height={35}
                />
              ) : (
                <ImageIcon size={35} />
              )}
            </div>
            <div className="flex flex-col gap-1 flex-1">
              {/* link card header */}
              <div className="flex items-center justify-between gap-2">
                <a
                  href={link.longUrl}
                  target="_blank"
                  className="flex-1 text-xl font-semibold line-clamp-1 hover:underline"
                >
                  {link.title}
                </a>
                <div className="flex items-center justify-center gap-2">
                  <Button
                    variant={"outline"}
                    size={"sm"}
                    className="hover:cursor-pointer hover:bg-amber-600 hover:text-white"
                  >
                    <CopyIcon />
                    <span>Copy</span>
                  </Button>
                  <Button
                    variant={"outline"}
                    size={"sm"}
                    className="hover:cursor-pointer hover:bg-amber-600 hover:text-white"
                  >
                    <Share2 />
                    <span>Share</span>
                  </Button>
                  <Link href={"/dashboard/links/" + link.id}>
                    <Button
                      variant={"outline"}
                      size={"sm"}
                      className="hover:cursor-pointer hover:bg-amber-600 hover:text-white"
                    >
                      <LinkIcon />
                      <span>Details</span>
                    </Button>
                  </Link>
                </div>
              </div>
              {/* end: link card header */}

              {/* link shortened url section */}
              <div>
                <p className="line-clamp-1">
                  <a
                    href={`${protocal}://${header.get("host")}/${
                      link.shortCode
                    }`}
                    target="_blank"
                    className="text-blue-700 font-bold hover:underline"
                  >
                    {`${header.get("host")}/${link.shortCode}`}
                  </a>
                </p>
                <p className="line-clamp-1">
                  <a
                    href={link.longUrl}
                    target="_blank"
                    className="text-xs hover:underline"
                  >
                    {link.longUrl}
                  </a>
                </p>
              </div>
              {/* End: link shortened url section */}

              {/* statistics */}
              <div className="flex items-center justify-start gap-4 mt-5">
                <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                  <ChartNoAxesColumn size={16} />
                  <span>Clicks {link._count.Clicks}</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                  <Calendar size={16} />
                  <span>{new Date(link.createdAt).toDateString()}</span>
                </div>
              </div>
              {/* End: statistics */}
            </div>
          </div>
        ))}
      </div>

      {/* pagination */}
      {links.length > 0 && (
        <div className="py-10">
          <PaginationWithLinks
            page={page}
            pageSize={limit}
            totalCount={total}
            navigationMode="router"
            pageSizeSelectOptions={{
              pageSizeOptions: [10, 20, 30, 50],
            }}
          />
        </div>
      )}
      {/* pagination */}
    </div>
  );
}

export default LinksPage;
