import { dehydrate } from "@tanstack/react-query";
import { createQueryClient } from "@/lib/react-query";
import UserClient from "./UserClient";
import api from "@/lib/api";

export const revalidate = 0; // optional: fetch fresh data each request

export default async function Page() {
  const queryClient = createQueryClient();

  // Pre-fetch data on server
  await queryClient.fetchQuery({
    queryKey: ["user"],
    queryFn: () =>
      api
        .get("/seller/profile", { withCredentials: true })
        .then((res) => res.data),
  });

  return <UserClient dehydratedState={dehydrate(queryClient)} />;
}
