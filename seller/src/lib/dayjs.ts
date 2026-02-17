// import dayjs from "dayjs";
// import relativeTime from "dayjs/plugin/relativeTime";

// import "dayjs/locale/en";
// import "dayjs/locale/bn";

// dayjs.extend(relativeTime);

// export default dayjs;
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import updateLocale from "dayjs/plugin/updateLocale";

// 🔥 Import locales
import "dayjs/locale/en";
import "dayjs/locale/bn";

dayjs.extend(relativeTime);
dayjs.extend(updateLocale);

// Bangla relativeTime
dayjs.updateLocale("bn", {
  relativeTime: {
    future: "%s পরে",
    past: "%s আগে",
    s: "কয়েক সেকেন্ড",
    m: "এক মিনিট",
    mm: "%d মিনিট",
    h: "এক ঘণ্টা",
    hh: "%d ঘণ্টা",
    d: "এক দিন",
    dd: "%d দিন",
    M: "এক মাস",
    MM: "%d মাস",
    y: "এক বছর",
    yy: "%d বছর",
  },
});

// Convert digits to Bangla
export function localizeNumber(num: number | string, locale: string) {
  if (locale.startsWith("bn")) {
    const banglaDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
    return String(num).replace(/\d/g, (d) => banglaDigits[parseInt(d)]);
  }
  return String(num);
}

export default dayjs;
