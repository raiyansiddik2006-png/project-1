import {
  ChartLine,
  CircleQuestionMark,
  GraduationCap,
  Megaphone,
  Rocket,
  ShoppingBag,
  Store,
  User,
  UserStar,
  Wallet2,
} from "lucide-react";
import { LucideIcon } from "lucide-react";

export interface SidebarItem {
  title: { en: string; bn: string };
  path: string;
  external?: boolean;
}

export interface SidebarGroup {
  title: { en: string; bn: string };
  path: string | null;
  icon: LucideIcon;
  items: SidebarItem[];
}
export function SidebarData() {
  return [
    {
      title: { en: "Product", bn: "পণ্যসমূহ" },
      path: "/apps/product",
      icon: ShoppingBag,
      items: [
        {
          title: {
            en: "Manage Products",
            bn: "পণ্য ম্যানেজ করুন",
          },
          path: "/apps/product/manage",
          external: false,
        },
        {
          title: {
            en: "Add Products",
            bn: "পণ্য যোগ করুন",
          },
          path: "/apps/product/add",
          external: false,
        },
      ],
    },
    {
      title: { en: "Orders and Reviews", bn: "অর্ডার এবং পর্যালোচনা" },
      path: "/apps/order",
      icon: UserStar,
      items: [
        {
          title: { en: "Orders", bn: "অর্ডারগুলি" },
          path: "/apps/order/list",
          external: false,
        },

        {
          title: { en: "Return Orders", bn: "আদান-প্রদান অর্ডার ফেরত দিন" },
          path: "/apps/order/reverse",
          external: false,
        },

        {
          title: { en: "Reviews", bn: "পর্যালোচনা" },
          path: "/apps/order/review/management",
          external: false,
        },
      ],
    },
    {
      title: { en: "Marketing Center", bn: "মার্কেটিং সেন্টার" },
      path: "/portal",
      icon: Megaphone,
      items: [
        {
          title: { en: "Campaign", bn: "ক্যাম্পেইন" },
          path: "/portal/campaign/home",
          external: false,
        },
        {
          title: { en: "Flash", bn: "ফ্ল্যাশ" },
          path: "/portal/channel/home",
          external: false,
        },
        {
          title: { en: "Promotions", bn: "প্রচার" },
          path: "/portal/channel/home",
          external: false,
        },
      ],
    },
    {
      title: { en: "Marketing Solutions", bn: "মার্কেটিং সমাধানসমূহ" },
      icon: Rocket,
      path: "/sponsor",
      items: [
        {
          title: { en: "Overview", bn: "ওভারভিউ" },
          path: "/sponsor/solutions/ads/products",
          external: false,
        },
        {
          title: { en: "Ads Performance", bn: "বিজ্ঞাপন কর্মক্ষমতা" },
          path: "/sponsor/solutions/ads",
          external: false,
        },
      ],
    },
    {
      title: { en: "Data Insight", bn: "ডাটা ইনসাইট" },
      path: "/ba",
      icon: ChartLine,
      items: [
        {
          title: { en: "Business Advisor", bn: "ব্যবসা উপদেষ্টা" },
          path: "/ba/dashboard",
          external: false,
        },
        {
          title: { en: "Account Health", bn: "অ্যাকাউন্ট হেলথ" },
          path: "/apps/seller/account_health",
          external: false,
        },
      ],
    },
    {
      title: { en: "Learn and Grow", bn: "শিখুন এবং বাড়ুন" },
      path: "/university",
      icon: GraduationCap,
      items: [
        {
          title: { en: "Mozaifa University", bn: "লাজাডা বিশ্ববিদ্যালয়" },
          path: "/university",
          external: true,
        },
      ],
    },
    {
      title: { en: "Store", bn: "স্টোর" },
      path: "/site",
      icon: Store,
      items: [
        {
          title: { en: "Store Settings", bn: "স্টোর সেটিংস" },
          path: "/site/profile/info",
          external: true,
        },
      ],
    },
    {
      title: { en: "Finance", bn: "আর্থিক" },
      path: "/portal/apps",
      icon: Wallet2,
      items: [
        {
          title: { en: "MyIncome", bn: "আমার আয়" },
          path: "/portal/apps/finance/myincome",
          external: false,
        },
      ],
    },
    {
      title: { en: "Setting and Support", bn: "সমর্থন" },
      path: "/help",
      icon: CircleQuestionMark,
      items: [
        {
          title: { en: "Help Center", bn: "সাহায্য কেন্দ্র" },
          path: "/help/help_center",
          external: true,
        },
        {
          title: { en: "Live Chat", bn: "" },
          path: "/help/live_chat",
          external: true,
        },
      ],
    },
    {
      title: { en: "My Account", bn: "আমার অ্যাকাউন্ট" },
      path: "/apps/setting",
      icon: User,
      items: [
        {
          title: { en: "Settings", bn: "সেটিংস" },
          path: "/apps/setting/index",
          external: false,
        },
        {
          title: { en: "User Management", bn: "ব্যবহারকারী ব্যবস্থাপনা" },
          path: "/apps/setting/member/list",
          external: false,
        },
        {
          title: { en: "Account Settings", bn: "অ্যাকাউন্ট সেটিংস" },
          path: "/apps/setting/account",
          external: false,
        },
        {
          title: { en: "Chat Settings", bn: "চ্যাট সেটিংস" },
          path: "/apps/setting/im",
          external: false,
        },
      ],
    },
  ];
}
