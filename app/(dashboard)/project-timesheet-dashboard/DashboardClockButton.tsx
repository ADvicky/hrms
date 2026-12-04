"use client";

import { useState, useSyncExternalStore } from "react";
import { Check, ChevronDown, CircleCheck, LogIn, LogOut } from "lucide-react";
import { DropdownMenu } from "radix-ui";
import { toast } from "sonner";
import type { WorkMode } from "@/app/type/dailyTaskTypes";
import { dailyGoal } from "./dashboard-data";

const clockModes = ["On-Site", "Remote"] as const satisfies readonly WorkMode[];
type ClockMode = (typeof clockModes)[number];

type ClockEntry = {
  clockedInAt: number;
  clockedOutAt: number | null;
  mode?: ClockMode;
};

const clockChanged = "project-dashboard-clock-changed";
const shiftDurationMs = dailyGoal * 60 * 60 * 1000;
const clockTime = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kolkata",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(clockChanged, onChange);

  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(clockChanged, onChange);
  };
}

function readClock(key: string) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function clockEntries(snapshot: string | null): ClockEntry[] {
  try {
    const parsed: unknown = snapshot ? JSON.parse(snapshot) : [];
    if (!Array.isArray(parsed)) return [];

    return parsed.filter((entry): entry is ClockEntry =>
      entry !== null &&
      typeof entry === "object" &&
      Number.isFinite(entry.clockedInAt) &&
      (entry.clockedOutAt === null || Number.isFinite(entry.clockedOutAt))
    );
  } catch {
    return [];
  }
}

export default function DashboardClockButton({ scope, loading, className }: {
  scope: string;
  loading: boolean;
  className: string;
}) {
  const key = `iprotecs:clock:${scope}`;
  const snapshot = useSyncExternalStore(subscribe, () => readClock(key), () => null);
  const [modeOverride, setModeOverride] = useState<ClockMode | null>(null);
  const lastEntry = clockEntries(snapshot).at(-1);
  const activeEntry = lastEntry?.clockedOutAt === null ? lastEntry : null;
  const clockOutTime = activeEntry ? clockTime.format(activeEntry.clockedInAt + shiftDurationMs) : null;
  const lastMode = lastEntry?.mode === "Remote" ? "Remote" : "On-Site";
  const mode = modeOverride ?? lastMode;
  const Icon = activeEntry ? LogOut : LogIn;

  function handleClock() {
    const entries = clockEntries(readClock(key));
    const current = entries.at(-1);
    const clockingOut = current?.clockedOutAt === null;
    if (clockingOut !== Boolean(activeEntry)) return;

    const now = Date.now();
    if (clockingOut) entries[entries.length - 1] = { ...current, clockedOutAt: now };
    else entries.push({ clockedInAt: now, clockedOutAt: null, mode });

    try {
      window.localStorage.setItem(key, JSON.stringify(entries));
    } catch {
      toast.error("Couldn’t save your clock entry. Try again.", { id: clockChanged });
      return;
    }

    window.dispatchEvent(new Event(clockChanged));
    const time = `${clockTime.format(now)} IST`;
    toast.success(clockingOut ? `Clocked out for today at ${time}.` : `Clocked in for today (${mode}) at ${time}.`, {
      id: clockChanged,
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
  }

  return (
    <div className="inline-flex">
      <button
        type="button"
        disabled={loading}
        onClick={handleClock}
        className={`${className} ${activeEntry ? "" : "rounded-r-none"} disabled:cursor-wait disabled:opacity-60`}
      >
        <Icon size={16} aria-hidden="true" />
        {clockOutTime ? `Clock Out (${clockOutTime})` : `Clock In (${mode})`}
      </button>
      {!activeEntry && (
        <DropdownMenu.Root modal={false}>
          <DropdownMenu.Trigger asChild>
            <button
              type="button"
              disabled={loading}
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
