// export function formatNumber(num: number): string {
//   if (num < 1000) return num.toString();

//   const units = ["K", "M", "B", "T"]; // Thousand, Million, Billion, Trillion
//   let unitIndex = -1;
//   let number = num;

//   while (number >= 1000 && unitIndex < units.length - 1) {
//     number /= 1000;
//     unitIndex++;
//   }

//   // Truncate to 1 decimal (no rounding up)
//   number = Math.floor(number * 10) / 10;

//   // Remove .0 for whole numbers
//   if (number % 1 === 0) number = Math.floor(number);

//   return number + units[unitIndex];
// }

// // Examples
// console.log(formatNumber(999)); // "999"
// console.log(formatNumber(1200)); // "1.2K"
// console.log(formatNumber(12345)); // "12.3K"
// console.log(formatNumber(99999)); // "99.9K"
// console.log(formatNumber(1500000)); // "1.5M"

// export function formatNumber(num: number): string {
//   if (num < 1000) return num.toString();

//   const units = ["K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp"];
//   let unitIndex = -1;
//   let number = num;

//   while (number >= 1000 && unitIndex < units.length - 1) {
//     number /= 1000;
//     unitIndex++;
//   }

//   // Truncate to 1 decimal (no rounding up)
//   number = Math.floor(number * 10) / 10;

//   // Remove .0 for whole numbers
//   if (number % 1 === 0) number = Math.floor(number);

//   // Fallback for numbers beyond defined units
//   if (unitIndex >= units.length) {
//     return num.toLocaleString(); // 999,999,999,999,999
//   }

//   return number + units[unitIndex];
// }
// export function formatNumber(num: number): string {
//   if (num < 1000) return num.toString();

//   const units = ["K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp"];
//   let unitIndex = -1;
//   let number = num;

//   while (number >= 1000 && unitIndex < units.length - 1) {
//     number /= 1000;
//     unitIndex++;
//   }

//   // Keep up to 2 decimals, remove unnecessary trailing zeros
//   let formatted = number.toFixed(2); // 2 decimal places
//   formatted = formatted.replace(/\.?0+$/, ""); // remove trailing .0 or .00

//   // Fallback for numbers beyond defined units
//   if (unitIndex >= units.length) {
//     return num.toLocaleString();
//   }

//   return formatted + units[unitIndex];
// }

export function formatNumber(num: number, bangla: boolean = false): string {
  if (num < 1000)
    return bangla ? toBanglaDigits(num.toString()) : num.toString();

  const englishUnits = ["K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp"];
  const banglaUnits = [
    "হাজার", // K
    "মিলিয়ন", // M
    "বিলিয়ন", // B
    "ট্রিলিয়ন", // T
    "কোয়াড্রিলিয়ন", // Qa
    "কুইন্টিলিয়ন", // Qi
    "সেক্সটিলিয়ন", // Sx
    "সেপ্টিলিয়ন", // Sp
  ];

  let unitIndex = -1;
  let number = num;

  while (number >= 1000 && unitIndex < englishUnits.length - 1) {
    number /= 1000;
    unitIndex++;
  }

  // Keep up to 2 decimals and remove unnecessary zeros
  let formatted = number.toFixed(2).replace(/\.?0+$/, "");
  if (bangla) formatted = toBanglaDigits(formatted);

  // Fallback for numbers beyond defined units
  if (unitIndex >= englishUnits.length) {
    return bangla ? toBanglaDigits(num.toLocaleString()) : num.toLocaleString();
  }

  return `${formatted} ${bangla ? banglaUnits[unitIndex] : englishUnits[unitIndex]}`;
}

// Helper function to convert English digits to Bangla digits
function toBanglaDigits(str: string): string {
  const banglaDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return str.replace(/\d/g, (d) => banglaDigits[parseInt(d)]);
}
