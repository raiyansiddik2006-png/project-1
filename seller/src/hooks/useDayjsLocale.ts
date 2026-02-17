// "use client";

// import { useLocale } from "next-intl";
// import { useMemo } from "react";
// import dayjs from "@/lib/dayjs";

// export function useDayjs() {
//   const locale = useLocale();
//   const lang = locale.split("-")[0];

//   return useMemo(() => {
//     return {
//       fromNow: (date: dayjs.ConfigType) => {
//         return dayjs(date).locale(lang).fromNow();
//       },

//       format: (date: dayjs.ConfigType, format = "DD MMM YYYY") => {
//         return dayjs(date).locale(lang).format(format);
//       },

//       now: () => Date.now(),
//     };
//   }, [lang]);
// }
// "use client";

// import { useLocale } from "next-intl";
// import { useCallback } from "react";
// import baseDayjs from "@/lib/dayjs";
// import type { ConfigType } from "dayjs";

// // Extend dayjs factory type
// type DayjsFactory = ((date?: ConfigType) => baseDayjs.Dayjs) & {
//   now: () => number;
// };

// export function useDayjs(): DayjsFactory {
//   const locale = useLocale();
//   const lang = locale.split("-")[0]; // "en" or "bn"

//   const d = useCallback(
//     (date?: ConfigType) => {
//       return baseDayjs(date).locale(lang);
//     },
//     [lang],
//   ) as unknown as DayjsFactory;

//   d.now = () => Date.now();

//   return d;
// }

// "use client";

// import { useLocale } from "next-intl";
// import { useCallback } from "react";
// import baseDayjs, { localizeNumber } from "@/lib/dayjs";
// import type { ConfigType } from "dayjs";

// type DayjsFactory = ((date?: ConfigType) => baseDayjs.Dayjs) & {
//   now: () => number;
//   formatNumber: (num: number | string) => string;
// };

// export function useDayjs(): DayjsFactory {
//   const locale = useLocale();
//   const lang = locale.split("-")[0]; // "en" or "bn"

//   const d = useCallback(
//     (date?: ConfigType) => {
//       return baseDayjs(date).locale(lang);
//     },
//     [lang],
//   ) as unknown as DayjsFactory;

//   d.now = () => Date.now();
//   d.formatNumber = (num: number | string) => localizeNumber(num, lang);

//   return d;
// }

// hooks/useDayjs.ts
"use client";

import { useLocale } from "next-intl";
import { useCallback } from "react";
import dayjs from "@/lib/dayjs";
import type { ConfigType, Dayjs } from "dayjs";
import { localizeNumber } from "@/lib/dayjs";

export type DayjsWithHelpers = {
  (date?: ConfigType): Dayjs;
  now: () => number;
  formatNumber: (
    num: number | string,
    options?: Intl.NumberFormatOptions,
  ) => string;
};

export function useDayjs(): DayjsWithHelpers {
  const locale = useLocale();
  const lang = locale.split("-")[0];

  const d = useCallback(
    (date?: ConfigType) => dayjs(date).locale(lang),
    [lang],
  ) as DayjsWithHelpers;

  d.now = () => Date.now();

  d.formatNumber = (
    num: number | string,
    options?: Intl.NumberFormatOptions,
  ) => {
    const formatted = new Intl.NumberFormat(lang, options).format(Number(num));
    return localizeNumber(formatted, lang);
  };

  return d;
}
