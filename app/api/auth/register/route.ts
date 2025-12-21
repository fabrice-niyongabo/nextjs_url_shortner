import { NextRequest, NextResponse } from "next/server";
import httpStatus from "http-status";
import { getPrismaErrorMessage } from "@/lib/prismaErrorHandler";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(request: NextRequest) {
  try {
    const { name, email, password } = await request.json();

    if (!password || !email || !name) {
      return NextResponse.json(
        {
          message: "Invalid request body",
        },
        {
          status: httpStatus.BAD_REQUEST,
        }
      );
    }

    const existingUser = await prisma.user.findFirst({
      where: {
        email,
      },
    });

    if (existingUser) {
      return NextResponse.json(
        {
          message: "User with the same email already exists.",
        },
        { status: httpStatus.BAD_REQUEST }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        email,
        name,
        password: hashedPassword,
      },
    });

    return NextResponse.json(
      {
        message: "Your account has been registered",
        user: { email, name, createdAt: user.createdAt },
      },
      { status: httpStatus.CREATED }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: getPrismaErrorMessage(error) },
      { status: httpStatus.INTERNAL_SERVER_ERROR }
    );
  }
}
