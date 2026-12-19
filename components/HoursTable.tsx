"use client";

import React, { useEffect, useState } from "react";
import { WEEKLY_HOURS } from "@/data/store";
import { getIstOpenStatus } from "@/lib/hours";

export function HoursTable() {
  const [todayIdx, setTodayIdx] = useState<number | null>(null);

  useEffect(() => {
    setTodayIdx(getIstOpenStatus().todayDayIndex);
  }, []);

  return (
    <div className="overflow-hidden rounded-2xl border border-[#EAE0CE] bg-[#FDF8F0]/60">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-[#EAE0CE] bg-[#F5E9C6]/50 text-xs uppercase tracking-wider text-[#6E5D4B]">
          <tr>
            <th className="px-4 py-3 font-semibold">Day</th>
            <th className="px-4 py-3 text-right font-semibold">
              Hours (IST)
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#EAE0CE]">
          {WEEKLY_HOURS.map((row) => {
            const isToday = todayIdx === row.dayIndex;
            return (
              <tr
                key={row.day}
                className={
                  isToday
                    ? "bg-[#F5E9C6]/75 font-semibold text-[#2A2118]"
                    : "text-[#6E5D4B]"
                }
              >
                <td className="px-4 py-3">
                  <span className="inline-flex items-center gap-2">
                    <span>{row.day}</span>
                    {isToday && (
                      <span className="rounded-full bg-[#C59B27] px-2 py-0.5 text-[10px] font-semibold text-[#FFFDF9]">
                        Today
                      </span>
                    )}
                  </span>
                </td>
                <td className="px-4 py-3 text-right whitespace-nowrap text-[#2A2118]">
                  {row.display}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
