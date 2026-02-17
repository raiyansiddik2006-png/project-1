"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { SidebarTrigger, useSidebar } from "./ui/sidebar";
import dayjs from "dayjs";
import { Bell, Check, Languages, Settings2 } from "lucide-react";
import { Badge, ConfigProvider, Radio } from "antd";
import clsx from "clsx";
import { SetLocale } from "@/i18n/setLocale";
import { useLocale, useTranslations } from "next-intl";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "./ui/separator";
import Link from "next/link";
import { useDayjs } from "@/hooks/useDayjsLocale";
export function DashboardHeader() {
  return (
    <>
      <Card className="py-2.75 mb-5">
        <CardContent className="px-4">
          <div className="flex justify-between items-center">
            <div className="toggle">
              <SidebarTrigger className="md:invisible" />
            </div>

            <div className="actions flex items-center gap-3">
              {/*language switch*/}
              <LanguageSwtch />
              {/*Notification*/}
              <Notification />
              {/*Profile*/}
              <Profile />
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}

function LanguageSwtch() {
  const { isMobile } = useSidebar();
  const [open, setOpen] = useState(false);
  const locale = useLocale();
  const handleLocale = (locale: string) => {
    SetLocale(locale);
    setOpen(false);
  };
  if (isMobile) {
    return (
      <ConfigProvider
        theme={{
          components: { Radio: { fontSize: 16, colorPrimary: "#000" } },
        }}
      >
        <Drawer open={open} onOpenChange={setOpen}>
          <DrawerTrigger asChild>
            <button
              role="button"
              aria-label="languages"
              className="size-10 rounded-full hover:bg-accent flex items-center justify-center cursor-pointer"
            >
              <Languages size={23} />
            </button>
          </DrawerTrigger>
          <DrawerContent className="max-h-[90dvh] min-h-[70dvh] bg-white">
            <DrawerHeader>
              <DrawerTitle className="text-xl font-sans">
                Language Switch
              </DrawerTitle>
              <DrawerDescription>
                You want to change the language.
              </DrawerDescription>
              <div className="flex justify-center mt-5">
                <Radio.Group
                  vertical
                  defaultValue={locale || "en-BD"}
                  onChange={(e) => handleLocale(e.target.value)}
                  options={[
                    { label: "English", value: "en-BD" },
                    { label: "Bengali", value: "bn-BD" },
                  ]}
                  className="text-lg!"
                />
              </div>
            </DrawerHeader>
          </DrawerContent>
        </Drawer>
      </ConfigProvider>
    );
  } else {
    return (
      <>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger aria-label="languages">
            <div className="size-10 rounded-full hover:bg-accent flex items-center justify-center cursor-pointer">
              <Languages size={23} />
            </div>
          </PopoverTrigger>
          <PopoverContent align="end" sideOffset={15} className="max-w-26 p-0">
            <ul className="py-1">
              <li
                title="English"
                onClick={() => handleLocale("en-BD")}
                className={clsx(
                  "p-1 px-2 hover:bg-accent  font-sans cursor-pointer flex justify-between items-center",
                  {
                    "bg-accent": locale === "en-BD",
                  },
                )}
              >
                <span>English</span>
                <Check
                  size={15}
                  className={clsx(locale === "en-BD" ? "" : "hidden")}
                />
              </li>
              <li
                title="Bangla"
                onClick={() => handleLocale("bn-BD")}
                className={clsx(
                  "p-1 px-2 hover:bg-accent  font-sans cursor-pointer flex justify-between items-center",
                  {
                    "bg-accent": locale === "bn-BD",
                  },
                )}
              >
                <span>Bangla</span>
                <Check
                  size={15}
                  className={locale === "bn-BD" ? "" : "hidden"}
                />
              </li>
            </ul>
          </PopoverContent>
        </Popover>
      </>
    );
  }
}

function Notification() {
  const d = useDayjs();
  const [data, setData] = React.useState([]);
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("all");
  const t = useTranslations();
  const { isMobile } = useSidebar();
  React.useEffect(() => {
    const api = async () => {
      const res = await fetch(
        "https://fake-json-api.mock.beeceptor.com/notifications",
      );
      const data = await res.json();
      setData(data);
    };
    api();
  }, []);
  if (isMobile) {
    return (
      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerTrigger asChild>
          <button
            aria-label="notifications"
            className="size-10 rounded-full hover:bg-accent flex items-center justify-center cursor-pointer"
          >
            <Badge count={5} size="small">
              <Bell />
            </Badge>
          </button>
        </DrawerTrigger>
        <DrawerContent className="max-h-[90dvh] min-h-[60dvh] bg-white">
          <DrawerHeader>
            <DrawerTitle className="flex text-xl" asChild>
              <div className="flex justify-between items-center">
                <h1>{t("DashboardHeader.Notifications.title")}</h1>

                <Settings2 size={20} />
              </div>
            </DrawerTitle>
            <DrawerDescription asChild>
              <div className="flex flex-row gap-2 mt-4">
                <button
                  onClick={() => setStatus("all")}
                  className={clsx(
                    "px-2 py-1.5 rounded-full focus:ring-1 focus:ring-white",
                    {
                      "bg-slate-950! text-white": status === "all",
                    },
                  )}
                >
                  {t("DashboardHeader.Notifications.label.all")}
                </button>

                <button
                  onClick={() => setStatus("unread")}
                  className={clsx(
                    "px-2 py-1.5 rounded-full focus:ring-1 focus:ring-white",
                    {
                      "bg-slate-950! text-white": status === "unread",
                    },
                  )}
                >
                  {t("DashboardHeader.Notifications.label.unread")}
                </button>
              </div>
            </DrawerDescription>
          </DrawerHeader>

          <div className="no-scrollbar  overflow-y-auto px-4">
            {data?.map((item: INotification, i) => (
              <div className="flex flex-col p-2" key={i}>
                <h1 className="font-sans">{item.title}</h1>
                <h2>{item.message}</h2>
                <h3 className="text-sm">{d(item.timestamp).fromNow()}</h3>
              </div>
            ))}
          </div>

          {/* <DrawerFooter>
            <button>Submit</button>
            <DrawerClose asChild>
              <button>Cancel</button>
            </DrawerClose>
          </DrawerFooter> */}
        </DrawerContent>
      </Drawer>
    );
  } else {
    return (
      <>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger>
            <div className="size-10 rounded-full hover:bg-accent flex items-center justify-center cursor-pointer">
              <Badge count={data?.length} offset={[-1, -3]} size="small">
                <Bell />
              </Badge>
            </div>
          </PopoverTrigger>
          <PopoverContent
            align="end"
            sideOffset={15}
            className="max-w-96 min-w-96 p-0"
          >
            <div className="header p-4 sticky top-0 space-y-3">
              <div className="flex justify-between items-center">
                <h1 className="text-xl font-bold">
                  {t("DashboardHeader.Notifications.title")}
                </h1>
                <Settings2 size={20} />
              </div>

              <div className="flex gap-1.5">
                <button
                  onClick={() => setStatus("all")}
                  className={clsx(
                    "rounded-full  py-1.5 p-2 text-sm hover:bg-accent",
                    {
                      "bg-slate-950 text-white hover:bg-slate-950":
                        status === "all",
                    },
                  )}
                >
                  {t("DashboardHeader.Notifications.label.all")}
                </button>

                <button
                  onClick={() => setStatus("unread")}
                  className={clsx(
                    "rounded-full py-1.5 p-2 text-sm hover:bg-accent",
                    {
                      "bg-slate-950 text-white hover:bg-slate-950":
                        status === "unread",
                    },
                  )}
                >
                  {t("DashboardHeader.Notifications.label.unread")}
                </button>
              </div>
            </div>
            <div className="min-h-90 max-h-90 overflow-auto scroll px-4 pb-2">
              {data?.map((item: INotification, i) => (
                <div
                  className="flex flex-col p-2 hover:bg-accent rounded-md cursor-pointer"
                  key={i}
                >
                  <h1 className="font-sans text-sm">{item.title}</h1>
                  <h2 className="text-sm">{item.message}</h2>
                  <h3 className="text-xs">{d(item.timestamp).fromNow()}</h3>
                </div>
              ))}
            </div>
          </PopoverContent>
        </Popover>
      </>
    );
  }
}

function Profile() {
  const profileData = [
    { title: { en: "Profile", bn: "প্রোফাইল" }, url: "#" },
    {
      title: { en: "User Management", bn: "ব্যবহারকারী ব্যবস্থাপনা" },
      url: "#",
    },
    {
      title: { en: "Account Settings", bn: "অ্যাকাউন্ট সেটিংস" },
      url: "#",
    },
    {
      title: { en: "Chat Settings", bn: "চ্যাট সেটিংস" },
      url: "#",
    },
  ];
  const [open, setOpen] = useState(false);
  const { isMobile } = useSidebar();
  const locale = useLocale();
  const handleLogout = async () => {
    setOpen(false);
  };
  if (isMobile) {
    return (
      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerTrigger asChild>
          <Image
            src="/default_store.svg"
            alt="Store"
            width={40}
            height={40}
            className="rounded-full"
            priority
          />
        </DrawerTrigger>
        <DrawerContent className="bg-white max-h-[90dhv] min-h-[60dvh]">
          <DrawerHeader>
            <DrawerTitle className="text-base font-sans">
              {locale === "en-BD" ? "My Account" : "আমার অ্যাকাউন্ট"}
            </DrawerTitle>
            <DrawerDescription className="sr-only">44</DrawerDescription>
            <div className="">
              <div className="mt-3 flex flex-col gap-3">
                {profileData.map((item, i) => (
                  <Link href={item.url} key={i} className="text-sm font-sans">
                    {item.title[locale.split("-")[0] as "en" | "bn"]}
                  </Link>
                ))}
                <p
                  onClick={() => handleLogout()}
                  className="text-sm font-sans text-rose-400"
                >
                  {locale === "en-BD" ? "Log Out" : "প্রস্থান"}
                </p>
              </div>
            </div>
          </DrawerHeader>
        </DrawerContent>
      </Drawer>
    );
  } else {
    return (
      <>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild className="cursor-pointer">
            <Image
              src="/default_store.svg"
              alt="Store"
              width={40}
              height={40}
              className="rounded-full"
              priority
            />
          </PopoverTrigger>
          <PopoverContent align="end" sideOffset={15} className="p-0 max-w-50">
            <div className="flex flex-col py-1 p-1 space-y-1">
              <p className="mb-1 px-2 text-base font-sans">
                {locale === "en-BD" ? "My Account" : "আমার অ্যাকাউন্ট"}
              </p>
              <Separator />
              {profileData.map((item, i) => (
                <div
                  title={item.title[locale.split("-")[0] as "en" | "bn"]}
                  className="p-1 px-2 text-sm font-sans rounded-md hover:bg-accent cursor-pointer"
                  key={i}
                >
                  {item.title[locale.split("-")[0] as "en" | "bn"]}
                </div>
              ))}
              <Separator />
              <p
                title={locale === "en-BD" ? "Log Out" : "প্রস্থান"}
                className="p-1 px-2 text-sm font-sans rounded-md hover:bg-accent cursor-pointer  text-rose-400"
              >
                {locale === "en-BD" ? "Log Out" : "প্রস্থান"}
              </p>
            </div>
          </PopoverContent>
        </Popover>
      </>
    );
  }
}
