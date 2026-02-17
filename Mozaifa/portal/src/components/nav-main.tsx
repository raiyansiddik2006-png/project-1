"use client";

import { ChevronDown, type LucideIcon } from "lucide-react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import Link from "next/link";
import { useLocale } from "next-intl";

interface NavItem {
  title: { en: string; bn: string };
  icon: LucideIcon;
  path: string;
  items: Array<{
    title: { en: string; bn: string };
    path: string;
    external: boolean;
  }>;
}

export function NavMain({ items }: { items: NavItem }) {
  const locale = useLocale();
  const { title, path, icon: Icon, items: Subitem } = items;
  return (
    <SidebarGroup className="-mb-3">
      <SidebarMenu>
        <Collapsible
          key={title[locale.split("-")[0] as "en" | "bn"]}
          asChild
          // defaultOpen={item.isActive}
          className="group/collapsible"
        >
          <SidebarMenuItem>
            <CollapsibleTrigger asChild>
              <SidebarMenuButton
                tooltip={title[locale.split("-")[0] as "en" | "bn"]}
                className="cursor-pointer"
              >
                <i>
                  <Icon size={22} />
                </i>
                <span>{title[locale.split("-")[0] as "en" | "bn"]}</span>
                <ChevronDown className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-180" />
              </SidebarMenuButton>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <SidebarMenuSub>
                {Subitem?.map((subItem) => (
                  <SidebarMenuSubItem
                    key={subItem.title[locale.split("-")[0] as "en" | "bn"]}
                  >
                    <SidebarMenuSubButton asChild>
                      <Link
                        href={subItem.path}
                        title={
                          subItem.title[locale.split("-")[0] as "en" | "bn"]
                        }
                      >
                        <span>
                          {subItem.title[locale.split("-")[0] as "en" | "bn"]}
                        </span>
                      </Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                ))}
              </SidebarMenuSub>
            </CollapsibleContent>
          </SidebarMenuItem>
        </Collapsible>
      </SidebarMenu>
    </SidebarGroup>
  );
}
