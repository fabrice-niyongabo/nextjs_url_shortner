import { NextResponse } from "next/server";
import httpStatus from "http-status";
import { auth } from "@/auth";
import { nanoid } from "nanoid";
import prisma from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const session = await auth();

    if (!session?.user.id) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: httpStatus.UNAUTHORIZED }
      );
    }

    const { url, title, icon } = await req.json();
    if (!url || url.trim() === "") {
      return NextResponse.json(
        {
          message: "URL is required",
        },
        { status: httpStatus.BAD_REQUEST }
      );
    }

    if (!title || title.trim() === "") {
      return NextResponse.json(
        { message: "Please provide the URL title" },
        { status: httpStatus.BAD_REQUEST }
      );
    }

    const shortCode = nanoid(6);
    await prisma.url.create({
      data: {
        userId: session.user.id,
        shortCode,
        longUrl: url,
        title,
        icon,
      },
    });

    return NextResponse.json(
      {
        messate: "Success",
        urlData: { url, shortCode, title, icon },
      },
      { status: httpStatus.CREATED }
    );
  } catch (error: any) {
    console.error(error);
    return NextResponse.json(
      { message: error.message },
      { status: httpStatus.INTERNAL_SERVER_ERROR }
    );
  }
}
