"use client";
import React from "react";
import { AntdProvider } from "./antd";
import { ReactQueryProvider } from "./react-query";

export const RootProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <ReactQueryProvider>
        <AntdProvider>{children}</AntdProvider>
      </ReactQueryProvider>
    </>
  );
};
