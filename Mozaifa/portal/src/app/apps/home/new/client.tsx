"use client";

import { useState } from "react";
import {
  QueryClientProvider,
  HydrationBoundary,
  useQuery,
} from "@tanstack/react-query";
import { createQueryClient } from "@/lib/react-query";
import { apiClient } from "@/lib/api-client";
import Image from "next/image";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { DashboardHeader } from "@/components/dashboard/header";
import { Metrics } from "@/components/dashboard/metrics";

export default function Client({ dehydratedState }: any) {
  const [queryClient] = useState(() => createQueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <HydrationBoundary state={dehydratedState}>
        <Posts />
      </HydrationBoundary>
    </QueryClientProvider>
  );
}

function Posts() {
  const { data } = useQuery({
    queryKey: ["seller"],
    queryFn: async () => {
      const res = await apiClient.get("/seller/profile");
      return res.data;
    },
  });
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <main className="md:mx-4 p-2">
          <DashboardHeader />
          <div className="bg-white p-2  py-6 rounded-xl px-6 lg:max-w-150 w-full">
            <div className="flex md:flex-row md:items-center flex-col gap-5">
              <div className="shrink-0">
                <Image
                  src={
                    "https://images.icon-icons.com/1857/PNG/512/shop_117803.png"
                  }
                  alt=""
                  width={80}
                  height={80}
                  priority
                />
              </div>
              <h1 className="wrap-break-word md:text-xl font-bold">
                {data?.data?.shop?.storeName?.en}
              </h1>
            </div>
          </div>
          <Metrics />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
