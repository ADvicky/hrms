"use client";

import { useState } from "react";
import { Check, ChevronDown, CircleCheck, LogIn, LogOut } from "lucide-react";
import { DropdownMenu } from "radix-ui";
import { toast } from "sonner";
import { useClock } from "@/app/hook/useTimesheetDashboard";
import type { ClockState } from "@/app/type/timesheetDashboard";
import type { WorkMode } from "@/app/type/timesheetTypes";

const clockModes: readonly WorkMode[] = ["On-Site", "Remote", "Client Site"];
const toastId = "project-dashboard-clock";
const clockTime = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kolkata",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

const formatClock = (time: string | null) => time ? clockTime.format(new Date(time)) : null;

export default function DashboardClockButton({ clock, dailyGoal, loading, className }: {
  clock: ClockState;
  dailyGoal: number;
  loading: boolean;
  className: string;
}) {
  const [modeOverride, setModeOverride] = useState<WorkMode | null>(null);
  const mutation = useClock();
  const active = clock.state === "ACTIVE";
  const disabled = loading || mutation.isPending;
  const clockOutTime = active && clock.checkIn
    ? clockTime.format(new Date(clock.checkIn).getTime() + dailyGoal * 60 * 60 * 1000)
    : null;
  const mode = modeOverride ?? clock.workMode ?? clock.plannedMode ?? "On-Site";
  const Icon = active ? LogOut : LogIn;
  const checkIn = formatClock(clock.checkIn);
  const checkOut = formatClock(clock.checkOut);
  const times = [checkIn && `Clocked in ${checkIn}`, checkOut && `clocked out ${checkOut}`].filter(Boolean).join(", ");

  function handleClock() {
    mutation.mutate(active ? null : mode, {
      onError: (error) => toast.error(error.message, { id: toastId }),
      onSuccess: (saved) => {
        const time = `${formatClock(active ? saved.checkOut : saved.checkIn) ?? clockTime.format(new Date())} IST`;
        toast.success(active ? `Clocked out for today at ${time}.` : `Clocked in for today (${saved.workMode ?? mode}) at ${time}.`, {
          id: toastId,
          closeButton: false,
          icon: <CircleCheck aria-hidden="true" size={18} className="text-accent" />,
          style: {
            background: "color-mix(in srgb, var(--color-primary) 65%, var(--color-black))",
            borderColor: "var(--color-accent)",
            color: "var(--color-white)",
            fontSize: "0.9375rem",
            fontWeight: 600,
            width: "max-content",
            maxWidth: "100%",
          },
        });
      },
    });
  }

  return (
    <div className="inline-flex">
      <button
        type="button"
        disabled={disabled}
        onClick={handleClock}
        title={times || undefined}
        className={`${className} ${active ? "" : "rounded-r-none"} disabled:cursor-wait disabled:opacity-60`}
      >
        <Icon size={16} aria-hidden="true" />
        {active ? `Clock Out${clockOutTime ? ` (${clockOutTime})` : ""}` : `Clock In (${mode})`}
      </button>
      {!active && (
        <DropdownMenu.Root modal={false}>
          <DropdownMenu.Trigger asChild>
            <button
              type="button"
              disabled={disabled}
              aria-label="Change clock-in work mode"
              title="Change work mode"
              className={`${className} rounded-l-none border-l-0 data-[state=open]:bg-light disabled:cursor-wait disabled:opacity-60 dark:data-[state=open]:bg-secondary/25`}
            >
              <ChevronDown size={16} aria-hidden="true" />
            </button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Portal>
            <DropdownMenu.Content align="end" sideOffset={4} className="z-50 min-w-32 rounded-lg border border-primary/15 bg-white p-1 text-sm text-gray-900 shadow-lg dark:border-white/15 dark:bg-slate-900 dark:text-gray-100">
              <DropdownMenu.RadioGroup value={mode} aria-label="Clock-in work mode">
                {clockModes.map((option) => (
                  <DropdownMenu.RadioItem
                    key={option}
                    value={option}
                    onSelect={() => setModeOverride(option)}
                    className="flex cursor-pointer items-center justify-between gap-3 rounded-md px-2.5 py-2 outline-none data-[highlighted]:bg-light dark:data-[highlighted]:bg-secondary/25"
                  >
                    {option}
                    <DropdownMenu.ItemIndicator><Check size={15} aria-hidden="true" /></DropdownMenu.ItemIndicator>
                  </DropdownMenu.RadioItem>
                ))}
              </DropdownMenu.RadioGroup>
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>
      )}
    </div>
  );
}
