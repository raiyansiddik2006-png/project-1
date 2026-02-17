"use client";

import { LucideIcon, Package2, Truck, UserStar } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { useLocale } from "next-intl";
import clsx from "clsx";
import { useDayjs } from "@/hooks/useDayjsLocale";

interface MetricListType {
  title: { en: string; bn: string };
  count: number;
  icon?: LucideIcon;
  bg?: string;
  color?: string;
}
function Metrics() {
  const locale = useLocale();
  const d = useDayjs();
  const MetricList: MetricListType[] = [
    {
      title: { en: "Pending Order", bn: "পেন্ডিং অর্ডার" },
      count: 1,
      icon: Package2,
      bg: "bg-rose-100",
      color: "text-rose-400",
    },
    {
      title: { en: "Ready to Shipped", bn: "পাঠানোর জন্য প্রস্তুত" },
      count: 10,
      icon: Truck,
      bg: "bg-indigo-100",
      color: "text-indigo-400",
    },
    {
      title: { en: "Pending Return", bn: "পেন্ডিং রিটার্ন" },
      count: 0,
      icon: Truck,
      bg: "bg-rose-100",
      color: "text-rose-400",
    },

    {
      title: { en: "New Reviews", bn: "নতুন পর্যালোচনা" },
      count: 500,
      icon: UserStar,
      bg: "bg-yellow-100",
      color: "text-yellow-400",
    },
  ];
  return (
    <>
      <div className="grid grid-cols-1 xl:grid-cols-4 md:grid-cols-2 gap-4 mt-5">
        {MetricList.map((item, i) => (
          <Card key={i}>
            <CardContent>
              <div className="flex flex-col gap-2 items-start">
                <div
                  className={clsx(
                    "icon flex justify-center items-center size-12 rounded-full bg-accent mb-2",
                    item.bg,
                    item.color,
                  )}
                >
                  {item.icon && <item.icon />}
                </div>
                <h1 className="title text-base font-sans">
                  {item.title[locale.split("-")[0] as "en" | "bn"]}
                </h1>
                <h2 className="text-base font-sans font-bold">
                  {d.formatNumber(item.count)}
                </h2>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
export { Metrics };
