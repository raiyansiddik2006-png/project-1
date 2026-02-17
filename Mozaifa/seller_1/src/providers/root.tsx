"use client";
import { ReactQueryProvider } from "./react-query";
export function RootProvider({ children }: { children: React.ReactNode }) {
  return <ReactQueryProvider>{children}</ReactQueryProvider>;
}
