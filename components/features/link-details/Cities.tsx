import prisma from "@/lib/prisma";
import { minifyNumber } from "@/lib/helpers";

interface IProps {
  urlId: number;
}

async function Cities({ urlId }: IProps) {
  const results = await prisma.$queryRaw<{ city: string; clicks: bigint }[]>`
        SELECT 
            COALESCE(city, 'Unknown') AS city,
            COUNT(*) AS clicks
        FROM "Clicks"
        WHERE "urlId" = ${urlId}
        GROUP BY city
        ORDER BY clicks DESC
    `;

  // convert Bigint values to number for rendering
  const total = results.reduce((sum, r) => sum + Number(r.clicks), 0);
  const formatted = results.map((r, index) => {
    return {
      id: index + 1,
      city: r.city,
      clicks: Number(r.clicks),
      percentage: total ? (Number(r.clicks) / total) * 100 : 0,
    };
  });
  return (
    <div className="bg-white p-10 rounded-md mt-5">
      <h2 className="text-lg font-semibold mb-4">Cities</h2>

      <div className="space-y-2">
        {formatted.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-2 mb-2"
          >
            <p className="w-20">{item.city}</p>
            <div className="flex-1 relative h-2.5 rounded-full bg-gray-300">
              <div
                className="h-full bg-blue-600 transition-all duration-700 rounded-full"
                style={{ width: `${item.percentage}%` }}
              ></div>
            </div>
            <p className="text-right" title={String(item.clicks)}>
              {minifyNumber(item.clicks)}
            </p>
            <p className="font-semibold text-right">
              {item.percentage.toFixed(1)}%
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Cities;
