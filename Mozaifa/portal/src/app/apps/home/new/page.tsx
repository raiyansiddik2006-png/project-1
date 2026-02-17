import { createQueryClient } from "@/lib/react-query";
import Client from "./client";
import { dehydrate } from "@tanstack/react-query";
import { createServerApi } from "@/lib/api-server";
import { redirect } from "next/navigation";

export default async function Home() {
  const queryClient = createQueryClient();
  const api = await createServerApi();
  await queryClient.prefetchQuery({
    queryKey: ["seller"],
    queryFn: async () => {
      try {
        const res = await api.get("/seller/profile");
        return res.data;
      } catch (error: unknown) {
        redirect("/apps/seller/login");
      }
    },
  });
  const dehydratedState = dehydrate(queryClient);
  return <Client dehydratedState={dehydratedState} />;
}
