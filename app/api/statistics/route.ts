import { NextResponse } from "next/server";
import httpStatus from "http-status";
import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { IClicksPerDay } from "@/types/statistics";

export async function GET(req: Request) {
  try {
    const session = await auth();
    if (!session?.user.id) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: httpStatus.UNAUTHORIZED }
      );
    }

    const { searchParams } = new URL(req.url);
    const urlId = parseInt(searchParams.get("urlId") || "");
    const startDate = new Date(searchParams.get("startDate") || "");
    const endDate = new Date(searchParams.get("endDate") || "");

    if (!urlId) {
      return NextResponse.json(
        { message: "Invalid search params. Please provide urlId" },
        { status: httpStatus.BAD_REQUEST }
      );
    }

    // find the url by id
    const url = await prisma.url.findUnique({
      where: { id: urlId },
    });

    if (!url) {
      return NextResponse.json(
        { message: "Invalid urlId" },
        { status: httpStatus.NOT_FOUND }
      );
    }

    // restrict users to view their own statistics
    if (url.userId !== session.user.id && session.user.role != "ADMIN") {
      return NextResponse.json(
        {
          message:
            "you don't have permission to view the statistics of this url.",
        },
        { status: httpStatus.BAD_REQUEST }
      );
    }

    if (!isNaN(startDate.getTime()) && !isNaN(endDate.getTime())) {
      const clicksPerDay: IClicksPerDay[] = await prisma.$queryRaw`
        SELECT 
            DATE("createdAt") AS date, 
            CAST(COUNT(*) AS INT) AS count
        FROM "Clicks"
        WHERE "createdAt" BETWEEN ${startDate} AND ${endDate}
        AND "urlId" = ${urlId}
        GROUP BY DATE("createdAt")
        ORDER BY DATE("createdAt");
        `;

      return NextResponse.json({
        statistics: clicksPerDay.map((item) => ({
          ...item,
          date: `${new Date(item.date).getFullYear()}-${
            new Date(item.date).getMonth() + 1
          }-${new Date(item.date).getDate()}`,
        })),
      });
    } else {
      const clicksPerDay: IClicksPerDay[] = await prisma.$queryRaw`
        SELECT 
            DATE("createdAt") AS date, 
            CAST(COUNT(*) AS INT) AS count
        FROM "Clicks"
        WHERE "urlId" = ${urlId}
        GROUP BY DATE("createdAt")
        ORDER BY DATE("createdAt")
        LIMIT 30;
        `;

      return NextResponse.json({
        statistics: clicksPerDay.map((item) => ({
          ...item,
          date: `${new Date(item.date).getFullYear()}-${
            new Date(item.date).getMonth() + 1
          }-${new Date(item.date).getDate()}`,
        })),
      });
    }
  } catch (error: any) {
    console.error(error);
    return NextResponse.json(
      { message: error.message },
      { status: httpStatus.INTERNAL_SERVER_ERROR }
    );
  }
}
