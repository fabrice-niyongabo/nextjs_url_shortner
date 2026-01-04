"use client";

import { returnAxiosErrorMesssage, toastMessage } from "@/lib/helpers";
import { IClicksPerDay } from "@/types/statistics";
import axios from "axios";
import { useEffect, useState } from "react";
import { DateRange } from "react-day-picker";
import Header from "./Header";
import Statistics from "./Statistics";

interface IProps {
  urlId: number;
}
const emptyStatistics: IClicksPerDay[] = [
  {
    count: 0,
    date: "May",
  },
  {
    count: 0,
    date: "June",
  },
  {
    count: 0,
    date: "July",
  },
];

function Engagement({ urlId }: IProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);
  const [statistics, setStatistics] =
    useState<IClicksPerDay[]>(emptyStatistics);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const startDate = `${dateRange?.from?.getFullYear()}-${
        (dateRange?.from?.getMonth() || 0) + 1
      }-${dateRange?.from?.getDate()}`;
      const endDate = `${dateRange?.to?.getFullYear()}-${
        (dateRange?.to?.getMonth() || 0) + 1
      }-${dateRange?.to?.getDate()}`;
      const url =
        dateRange?.from && dateRange?.to
          ? `/api/statistics?urlId=${urlId}&startDate=${startDate}&endDate=${endDate}`
          : `/api/statistics?urlId=${urlId}`;

      const res = await axios.get(url);
      setStatistics(
        res.data.statistics.length > 0 ? res.data.statistics : emptyStatistics
      );
    } catch (error) {
      toastMessage("error", returnAxiosErrorMesssage(error));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div className="mt-5 bg-white rounded-md p-10">
      <Header
        dateRange={dateRange}
        fetchData={fetchData}
        setDateRange={setDateRange}
      />
      <Statistics isLoading={isLoading} statistics={statistics} />
    </div>
  );
}

export default Engagement;
