import prisma from "@/lib/prisma";
import { ChevronLeft } from "lucide-react";
import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { UAParser } from "ua-parser-js";

interface PageProps {
  params: Promise<{ shortCode: string }>;
}

interface ILocation {
  ip?: string;
  city?: string;
  region?: string;
  country_code?: string;
  country_name?: string;
}

async function RedirectPage({ params }: PageProps) {
  const { shortCode } = await params;

  const headerList = await headers();
  const userAgent = headerList.get("user-agent") || "";

  // detect device type
  const parser = new UAParser(userAgent);
  const deviceType = parser.getDevice().type || "desktop";

  // detect user's location
  let location: ILocation | null = null;
  try {
    const res = await fetch(
      "https://api.ipstack.com/api/check?access_key=" +
        process.env.IPSTACK_API_KEY
    );
    const data = await res.json();
    if (!data?.error) {
      location = {
        ip: data.ip,
        city: data.city,
        region: data.region,
        country_code: data.country_code,
        country_name: data.country_name,
      };
    }
  } catch (error) {
    console.error(error);
  }

  const url = await prisma.url.findUnique({
    where: {
      shortCode,
    },
  });

  if (!url) {
    return (
      <div className="w-full h-screen p-5 flex items-center justify-center">
        <div className="w-1/2 p-5 rounded-lg bg-red-200">
          <h1 className="text-red-700 text-center">404 - Not Found</h1>
          <Link
            href="/"
            className="mt-5 flex items-center justify-center gap-2 text-blue-700 text-center"
          >
            <ChevronLeft />
            <span>Go back to homepage</span>
          </Link>
        </div>
      </div>
    );
  }

  await prisma.clicks.create({
    data: {
      urlId: url.id,
      country: location?.country_name,
      country_code: location?.country_code,
      region: location?.region,
      city: location?.city,
      device: deviceType,
    },
  });

  return redirect(url.longUrl);
}

export default RedirectPage;
