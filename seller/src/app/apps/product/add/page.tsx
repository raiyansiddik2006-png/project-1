"use client";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BreadcrumbCard } from "@/components/ui/breadcrumb-card";
import { ConfigProvider, Input } from "antd";
import { Label } from "@/components/ui/label";

export default function Add() {
  return (
    <ConfigProvider theme={{ components: { Input: { borderRadius: 8 } } }}>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <div className="md:mx-4 p-2  min-h-[150vh]">
            <BreadcrumbCard title="Add Product" />
            <div className="title space-y-3 mb-3 md:block hidden">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                      <Link href="/">Home</Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                      <Link href="/apps/product/manage">Manage Product</Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>Add Product</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
              <h1 className="text-lg font-sans">Add Product</h1>
            </div>
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-12 gap-3">
                <div className="xl:col-span-9 col-span-12">
                  <Card className="gap-0 py-3 pb-5" id="product">
                    <CardHeader className="px-4">
                      <CardTitle className="text-lg font-bold font-sans">
                        Basic Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="px-4">
                      <div className="name">
                        <div className="en">
                          <Label required>Product Name</Label>
                          <Input showCount maxLength={255} />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                <div className="xl:col-span-3 ">
                  <Card className="sticky top-5">
                    <CardContent>
                      <div className="flex flex-col gap-3">
                        <Link
                          href="#product"
                          onClick={(e) => {
                            e.preventDefault();
                            document
                              .getElementById("product")
                              ?.scrollIntoView({
                                behavior: "smooth",
                                block: "center",
                                inline: "nearest",
                              });
                          }}
                        >
                          Basic Information
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </form>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </ConfigProvider>
  );
}
