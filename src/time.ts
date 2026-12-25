import { toBanglaDigits } from "./digits.js";

// Bengali day period boundaries from Unicode CLDR (supplemental/dayPeriods.xml).
function dayPeriod(hour: number): string {
  if (hour < 4 || hour >= 20) return "রাত";
  if (hour < 6) return "ভোর";
  if (hour < 12) return "সকাল";
  if (hour < 16) return "দুপুর";
  if (hour < 18) return "বিকাল";
  return "সন্ধ্যা";
}

/** Format a local clock time in Bangla, e.g. "সকাল ১০টা ৩০ মিনিট". */
export function formatBanglaTime(date: Date, opts: { digits?: "bn" | "en" } = {}): string {
  const hour = date.getHours();
  if (Number.isNaN(hour)) throw new RangeError("Invalid date");
  const time = `${dayPeriod(hour)} ${hour % 12 || 12}টা ${date.getMinutes()} মিনিট`;
  return opts.digits === "en" ? time : toBanglaDigits(time);
}
