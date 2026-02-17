// app/HomeClient.tsx
"use client";
import api from "@/lib/api";
import { useQuery, HydrationBoundary } from "@tanstack/react-query";
import Image from "next/image";
export default function HomeClient({
  dehydratedState,
}: {
  dehydratedState?: any;
}) {
  return (
    <HydrationBoundary state={dehydratedState}>
      <HomeClientContent />
    </HydrationBoundary>
  );
}

function HomeClientContent() {
  const { data, isPending } = useQuery({
    queryKey: ["profile"],
    queryFn: () =>
      api
        .get("/seller/profile", {
          withCredentials: true,
        })
        .then((res) => res.data),
  });
  return (
    <div className="min-h-screen bg-zinc-100 dark:bg-black">
      <main className="container mx-auto pt-20">
        <div className="bg-white py-5 p-2">
          <div className="flex flex-col gap-5">
            <div className="shrink-0 overflow-hidden relative size-20 rounded-full">
              {isPending && (
                <div className="absolute inset-0 bg-gray-200 rounded-full z-10"></div>
              )}
              {data?.data?.shop?.storeLogo && (
                <Image
                  src={data?.data?.shop?.storeLogo}
                  alt="logo"
                  width={80}
                  height={80}
                  priority
                  className="rounded-full object-cover"
                />
              )}
            </div>

            <div className="relative h-10">
              {isPending && (
                <div className="absolute h-auto w-auto bg-gray-200  z-10"></div>
              )}
              <h1 className="md:text-lg font-sans md:font-bold">
                {data?.data?.shop?.storeName?.en || "Shop Name"}
              </h1>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <div className="bg-white p-2">
            <h1 className="text-lg font-sans font-bold">Products</h1>
          </div>
        </div>
      </main>

      {/* <h1 className="text-lg font-sans font-bold">Products</h1> */}
    </div>
  );
}
