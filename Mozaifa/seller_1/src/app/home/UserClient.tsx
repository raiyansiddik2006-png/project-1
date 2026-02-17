"use client";

import {
  QueryClientProvider,
  useQuery,
  hydrate,
  DehydratedState,
} from "@tanstack/react-query";
import { createQueryClient } from "@/lib/react-query";
import { ReactNode } from "react";
import api from "@/lib/api";

const queryClient = createQueryClient();

export default function UserClient({
  dehydratedState,
}: {
  dehydratedState: DehydratedState;
}) {
  // Apply server-side state to client
  hydrate(queryClient, dehydratedState);

  return (
    <QueryClientProvider client={queryClient}>
      <User />
    </QueryClientProvider>
  );
}

function User() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["user"],
    queryFn: () =>
      api
        .get("/seller/profile", { withCredentials: true })
        .then((res) => res.data),
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error!</div>;

  return (
    <div>
      <h1>{data.name}</h1>
      <p>{data.email}</p>
    </div>
  );
}
