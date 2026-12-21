import { WEEKLY_HOURS, type WeeklyHour } from "@/data/store";

export interface IstStatus {
  isOpen: boolean;
  label: string;
  detail: string;
  todayDayIndex: number;
  todayHours: WeeklyHour;
}

function formatTime12(hour24: number, minute: number): string {
  const period = hour24 >= 12 ? "PM" : "AM";
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  const minStr = minute === 0 ? "" : `:${minute.toString().padStart(2, "0")}`;
  return `${hour12}${minStr} ${period}`;
}

export function getIstOpenStatus(now: Date = new Date()): IstStatus {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekdayStr = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  let hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  if (hour === 24) hour = 0;

  const dayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  const todayDayIndex = dayMap[weekdayStr] ?? 1;
  const todayHours =
    WEEKLY_HOURS.find((h) => h.dayIndex === todayDayIndex) ?? WEEKLY_HOURS[0];

  const currentMins = hour * 60 + minute;
  const openMins = todayHours.openHour * 60 + todayHours.openMinute;
  const closeMins = todayHours.closeHour * 60 + todayHours.closeMinute;

  if (currentMins >= openMins && currentMins < closeMins) {
    return {
      isOpen: true,
      label: "Open Now",
      detail: `Closes at ${formatTime12(todayHours.closeHour, todayHours.closeMinute)} IST`,
      todayDayIndex,
      todayHours,
    };
  }

  if (currentMins < openMins) {
    return {
      isOpen: false,
      label: `Opens ${formatTime12(todayHours.openHour, todayHours.openMinute)}`,
      detail: `Closed right now · Opens today at ${formatTime12(todayHours.openHour, todayHours.openMinute)} IST`,
      todayDayIndex,
      todayHours,
    };
  }

  // After closing time -> check tomorrow
  const tomorrowIndex = (todayDayIndex + 1) % 7;
  const tomorrowHours =
    WEEKLY_HOURS.find((h) => h.dayIndex === tomorrowIndex) ?? WEEKLY_HOURS[0];

  const tomorrowOpenStr = formatTime12(
    tomorrowHours.openHour,
    tomorrowHours.openMinute
  );

  return {
    isOpen: false,
    label: `Closed · ${tomorrowOpenStr}`,
    detail: `Opens tomorrow (${tomorrowHours.shortDay}) at ${tomorrowOpenStr} IST`,
    todayDayIndex,
    todayHours,
  };
}
