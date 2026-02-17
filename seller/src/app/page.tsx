"use client";
import { AppSidebar } from "@/components/app-sidebar";
import { Card, CardContent } from "@/components/ui/card";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import Image from "next/image";
import { HandCoins, UserPlus } from "lucide-react";
import { formatNumber } from "@/hooks/number-format";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { DashboardHeader } from "@/components/dashboard-header";
import { Metric } from "@/components/dashboard/metric";
import { useDayjs } from "@/hooks/useDayjsLocale";
import { useLocale } from "next-intl";
dayjs.extend(relativeTime);
export default function Home() {
  const d = useDayjs();
  const base = 1500;
  const sell = 1400;
  const loss = base - sell;
  const lostPar = (loss / base) * 100;
  const profit = Math.ceil(lostPar);
  const locale = useLocale();
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <div className="md:mx-4 p-2">
          <DashboardHeader />
          <Card className="mt-5 xl:w-150 w-full py-8">
            <CardContent>
              <div className="flex flex-col gap-3 ">
                <div className="flex md:items-center md:flex-row flex-col gap-5">
                  <Image
                    src="/shop.png"
                    alt="ff"
                    width={75}
                    height={75}
                    className="rounded-full"
                    priority
                    unoptimized
                  />

                  <h1 className="md:text-xl font-bols font-bold  truncate">
                    Mozaifa Mall
                  </h1>
                </div>

                {/* <div className="flex justify-between gap-1 font-sans">
                  <div className="flex items-center space-y-0.5 gap-1">
                    <HandCoins size={22} className="text-gray-500" />
                    <span className="font-sans md:font-bold ">
                      {locale === "en-BD" ? "Revenue" : "উপার্জন "}
                    </span>
                  </div>
                  <span className="font-sans md:font-bold break-all">
                    {d.formatNumber(1500000)}
                  </span>
                </div>

                <div className="flex justify-between gap-1 font-sans">
                  <div className="flex items-center space-y-0.5 gap-1">
                    <UserPlus size={22} className="text-gray-500" />
                    <span className="font-sans md:font-bold">
                      {locale === "en-BD" ? "Follower" : "সমর্থক"}
                    </span>
                  </div>
                  <h2 className="font-sans md:font-bold">
                    {formatNumber(1000000, locale === "bn-BD" ? true : false)}
                  </h2>
                </div> */}
              </div>
            </CardContent>
          </Card>
          <Metric />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
