"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Area, CartesianGrid, ComposedChart, Line, ResponsiveContainer, Sector, Tooltip,
  XAxis, YAxis, useActiveTooltipLabel, useIsTooltipActive,
} from "recharts";
import type {
  AllocationSlice, CadenceDay, CumulativeDay, DepartmentHeadcount, WorkforcePresence as Presence,
} from "@/app/type/timesheetDashboard";
import { dailySheetHref } from "./dashboard-data";

const panelClass =
  "min-w-0 rounded-xl border border-secondary/20 bg-white p-5 dark:border-white/15 dark:bg-slate-900";
const linkClass =
  "shrink-0 rounded-md text-sm font-semibold text-secondary hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary dark:text-green-300";
const hours = new Intl.NumberFormat("en", { maximumFractionDigits: 1, minimumFractionDigits: 1 });

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function revealInOrder(container: Element, selector: string, keyframes: Keyframe[]) {
  if (prefersReducedMotion()) return;

  const animations = Array.from(container.querySelectorAll(selector), (element, index) => {
    const animation = element.animate(keyframes, {
      duration: 320,
      delay: index * 95,
      easing: "cubic-bezier(0.2, 0.75, 0.25, 1)",
      fill: "backwards",
    });
    animation.pause();
    animation.currentTime = 0;
    return animation;
  });
  const play = () => animations.forEach((animation) => animation.play());

  const threshold = 0.18;
  const observer = "IntersectionObserver" in window
    ? new IntersectionObserver(([entry], activeObserver) => {
        if (entry.isIntersecting && entry.intersectionRatio >= threshold) {
          activeObserver.disconnect();
          play();
        }
      }, { threshold })
    : null;

  if (observer) observer.observe(container);
  else play();

  return () => {
    observer?.disconnect();
    animations.forEach((animation) => animation.cancel());
  };
}

export function WeeklyCadence({
  days,
  weekLabel,
  dailyTarget,
}: {
  days: CadenceDay[];
  weekLabel: string;
  dailyTarget: number;
}) {
  const barsRef = useRef<HTMLUListElement>(null);
  const [previewDay, setPreviewDay] = useState<CadenceDay | null>(null);
  const chartMax = Math.max(10, dailyTarget, ...days.map((day) => day.billable + day.internal));
  const defaultDay = days.find((day) => day.isToday) ?? days[0];

  useEffect(() => {
    const bars = barsRef.current;
    if (!bars || prefersReducedMotion() || !("IntersectionObserver" in window)) return;

    let animations: Animation[] = [];
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect();
        animations = Array.from(bars.querySelectorAll("[data-cadence-bar]"), (bar, index) =>
          bar.animate(
            [{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }],
            { duration: 440, delay: index * 40, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)", fill: "backwards" },
          )
        );
      }
    }, { threshold: 0.1 });

    observer.observe(bars);
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
  }, [days.length]);

  return (
    <section aria-labelledby="weekly-cadence-heading" className={panelClass}>
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-secondary/20 pb-4 dark:border-white/15">
        <div>
          <h2 id="weekly-cadence-heading" className="text-base font-semibold">Weekly Hours &amp; Billable Cadence</h2>
          <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
            {weekLabel}
          </p>
        </div>
        {defaultDay && <Link href={dailySheetHref(defaultDay.dateKey)} prefetch={false} className={linkClass}>Open Daily Sheet</Link>}
      </div>
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-600 dark:text-slate-300">
        <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-secondary" />Billable</span>
        <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-accent/70" />Internal</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-3 border-t border-dashed border-slate-500" />{hours.format(dailyTarget)}h target</span>
      </div>
      <div className="mt-2 min-h-5 text-xs font-medium text-slate-600 dark:text-slate-300">
        {previewDay && (
          <p>
            {previewDay.label} {previewDay.dateLabel} · {hours.format(previewDay.billable)}h billable · {hours.format(previewDay.internal)}h internal
          </p>
        )}
      </div>
      <div className="mt-2 overflow-x-auto pb-1">
        {days.length === 0 ? (
          <p className="py-12 text-center text-sm text-slate-600 dark:text-slate-300">No timesheet entries for this week.</p>
        ) : (
          <ul ref={barsRef} className="grid min-w-[28rem] grid-cols-7 gap-2">
            {days.map((day) => {
              const total = day.billable + day.internal;
              const label = `${day.label} ${day.dateLabel}: ${hours.format(total)} hours, ${hours.format(day.billable)} billable and ${hours.format(day.internal)} internal`;
              return (
                <li key={day.dateKey}>
                  <Link
                    href={dailySheetHref(day.dateKey)}
                    prefetch={false}
                    aria-label={`${label}. Open Daily Sheet.`}
                    onPointerEnter={(event) => { if (event.pointerType !== "touch") setPreviewDay(day); }}
                    onPointerLeave={() => setPreviewDay(null)}
                    onFocus={() => setPreviewDay(day)}
                    onBlur={() => setPreviewDay(null)}
                    className={`group block rounded-lg border p-2 text-left transition-colors hover:border-secondary hover:bg-secondary/5 focus-visible:outline-2 focus-visible:outline-secondary ${day.isToday ? "border-secondary bg-secondary/5" : "border-secondary/20 dark:border-white/15"}`}
                  >
                    <div className="flex justify-between gap-1 font-mono text-xs uppercase text-slate-600 dark:text-slate-300">
                      <span>{day.label}</span><span>{day.dateLabel}</span>
                    </div>
                    <div aria-hidden="true" className="relative mt-3 h-24 overflow-hidden rounded-sm">
                      <div className="absolute inset-y-0 left-1/4 right-1/4 rounded-sm bg-secondary/5" />
                      <div
                        className="absolute inset-x-0 z-10 border-t border-dashed border-slate-500/60"
                        style={{ bottom: `${dailyTarget / chartMax * 100}%` }}
                      />
                      <div className="absolute inset-x-1/4 inset-y-0 motion-safe:transition-transform motion-safe:group-hover:scale-x-110 motion-safe:group-focus-visible:scale-x-110">
                        <div data-cadence-bar className="flex h-full origin-bottom flex-col justify-end overflow-hidden rounded-sm">
                          <div className="bg-accent/70" style={{ height: `${day.internal / chartMax * 100}%` }} />
                          <div className="bg-secondary" style={{ height: `${day.billable / chartMax * 100}%` }} />
                        </div>
                      </div>
                    </div>
                    <div className="mt-2 text-center font-mono text-xs font-semibold">{hours.format(total)}h</div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}

const axisTick = { fontSize: 11, fontFamily: "var(--font-mono)", fill: "var(--payroll-axis)" };
const currentDot = { fill: "var(--color-secondary)", stroke: "var(--payroll-tooltip-bg)", strokeWidth: 2 };

function CumulativeReadout({ days, host }: { days: CumulativeDay[]; host: HTMLDivElement | null }) {
  const active = useIsTooltipActive();
  const label = useActiveTooltipLabel();
  const day = (active ? days.find((entry) => entry.day === label) : undefined)
    ?? days.findLast((entry) => entry.current !== null)
    ?? days[0];

  if (!host || !day) return null;

  return createPortal(
    <p className="font-mono text-xs tabular-nums text-slate-600 dark:text-slate-300">
      {day.day}: <span className="font-semibold text-primary dark:text-green-300">{day.current === null ? "—" : `${hours.format(day.current)}h`}</span> vs {hours.format(day.prior)}h prior
    </p>,
    host,
  );
}

export function CumulativeHoursChart({ days }: { days: CumulativeDay[] }) {
  const gradientId = useId();
  const [readoutHost, setReadoutHost] = useState<HTMLDivElement | null>(null);

  return (
    <>
      <div className="mb-2 mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
          <li className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-secondary" />Current Week</li>
          <li className="flex items-center gap-1.5"><span className="h-0.5 w-3 bg-accent" />Prior Week</li>
          <li className="flex items-center gap-1.5"><span className="w-3 border-t border-dashed border-slate-500" />Target Pace</li>
        </ul>
        <div ref={setReadoutHost} role="status" aria-atomic="true" className="min-h-4" />
      </div>

      <div className="h-60 w-full min-w-0" role="group" aria-label="Cumulative weekly hours chart">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={days} margin={{ top: 12, right: 15, bottom: 5, left: 0 }}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-secondary)" stopOpacity={0.27} />
                <stop offset="100%" stopColor="var(--color-secondary)" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="color-mix(in srgb, var(--payroll-grid), var(--color-accent) 15%)" />
            <XAxis dataKey="day" tickMargin={8} axisLine={false} tickLine={false} tick={axisTick} interval="preserveStartEnd" />
            <YAxis width={28} tickCount={5} allowDecimals={false} axisLine={false} tickLine={false} tick={axisTick} />
            <Tooltip cursor={{ stroke: "var(--color-accent)", strokeDasharray: "3 4" }} content={() => null} />
            <CumulativeReadout days={days} host={readoutHost} />
            <Area
              name="Current Week" type="bumpX" dataKey="current"
              stroke="var(--color-secondary)" strokeWidth={3} fill={`url(#${gradientId})`}
              dot={{ ...currentDot, r: 4 }} activeDot={{ ...currentDot, r: 6 }}
              isAnimationActive="auto" animationBegin={0} animationDuration={440}
            />
            <Line
              name="Prior Week" type="bumpX" dataKey="prior"
              stroke="var(--color-accent)" strokeWidth={2} dot={false} activeDot={false}
              isAnimationActive="auto" animationBegin={0} animationDuration={440}
            />
            <Line
              name="Target Pace" type="bumpX" dataKey="target"
              stroke="var(--color-slate-muted)" strokeOpacity={0.8} strokeDasharray="4 4"
              strokeWidth={1.7} dot={false} activeDot={false}
              isAnimationActive="auto" animationBegin={0} animationDuration={440}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </>
  );
}

const sliceColors = [
  "var(--color-secondary)",
  "var(--color-primary)",
  "var(--color-chart-yellow)",
  "var(--color-accent)",
  "var(--color-chart-blue)",
  "var(--color-slate-muted)",
];

type ChartType = "Donut" | "Pie";

type DistributionSlice = {
  id: string;
  label: string;
  value: number;
  detail?: string;
  color?: string;
};

const toggleGroupClass = "inline-flex rounded-lg border border-secondary/20 bg-secondary/5 p-0.5 dark:border-white/15";

function toggleClass(pressed: boolean) {
  return `rounded-md px-2.5 py-1 text-xs font-medium motion-safe:transition-colors focus-visible:outline-2 focus-visible:outline-secondary ${pressed ? "bg-white text-secondary shadow-sm dark:bg-slate-800 dark:text-green-300" : "text-slate-600 hover:bg-secondary/10 dark:text-slate-300"}`;
}

function ChartTypePicker({ value, onChange }: { value: ChartType; onChange: (value: ChartType) => void }) {
  return (
    <div role="group" aria-label="Chart type" className={toggleGroupClass}>
      {(["Pie", "Donut"] as const).map((type) => (
        <button key={type} type="button" aria-pressed={type === value} onClick={() => onChange(type)} className={toggleClass(type === value)}>
          {type}
        </button>
      ))}
    </div>
  );
}

function DistributionChart({ slices, chartType, label, totalLabel, formatValue, formatTotal = formatValue }: {
  slices: DistributionSlice[];
  chartType: ChartType;
  label: string;
  totalLabel: string;
  formatValue: (value: number) => string;
  formatTotal?: (value: number) => string;
}) {
  const targetRadius = chartType === "Donut" ? 48 : 0;
  const [innerRadius, setInnerRadius] = useState(targetRadius);
  const currentRadius = useRef(targetRadius);
  const chartRef = useRef<SVGSVGElement>(null);
  const legendRef = useRef<HTMLUListElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [previewId, setPreviewId] = useState<string | null>(null);
  const total = slices.reduce((sum, slice) => sum + slice.value, 0);
  const selected = slices.find((slice) => slice.id === selectedId);
  const highlighted = slices.find((slice) => slice.id === previewId) ?? selected;
  const highlightedId = highlighted?.id;
  const toggleSlice = (id: string) => setSelectedId((current) => current === id ? null : id);
  const clearPreview = (id: string) => setPreviewId((current) => current === id ? null : current);
  const gap = slices.length > 1 ? 2 : 0;
  const sweep = 360 - gap * slices.length;

  useEffect(() => {
    const chart = chartRef.current;
    if (!chart) return;

    return revealInOrder(chart, "[data-slice-entrance]", [
      { opacity: 0, transform: "scale(0.86)" },
      { opacity: 1, transform: "scale(1)" },
    ]);
  }, [chartType]);

  useEffect(() => {
    const legend = legendRef.current;
    if (!legend) return;

    return revealInOrder(legend, ":scope > li", [
      { opacity: 0, transform: "translateY(6px)" },
      { opacity: 1, transform: "translateY(0)" },
    ]);
  }, []);

  useEffect(() => {
    const startRadius = currentRadius.current;
    if (startRadius === targetRadius) return;

    const duration = prefersReducedMotion() ? 0 : 360;
    let startTime: number | undefined;
    let frame = requestAnimationFrame(updateRadius);

    function updateRadius(time: number) {
      startTime ??= time;
      const progress = duration ? Math.min((time - startTime) / duration, 1) : 1;
      const eased = 1 - (1 - progress) ** 3;
      const radius = startRadius + (targetRadius - startRadius) * eased;
      currentRadius.current = radius;
      setInnerRadius(radius);

      if (progress < 1) frame = requestAnimationFrame(updateRadius);
    }

    return () => cancelAnimationFrame(frame);
  }, [targetRadius]);

  useEffect(() => {
    const detail = detailRef.current;
    if (!detail || prefersReducedMotion()) return;

    const animation = detail.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" });
    return () => animation.cancel();
  }, [chartType, highlightedId]);

  return (
    <div className="mt-4 grid grid-cols-1 items-center gap-4 @sm:grid-cols-[minmax(7rem,0.62fr)_minmax(0,1fr)]">
      <div
        role="img"
        aria-label={`${label}. ${slices.map((slice) => `${slice.label}: ${formatValue(slice.value)}`).join(", ")}.`}
        className="relative mx-auto aspect-square w-full max-w-44"
      >
        <svg ref={chartRef} viewBox="-5 -5 186 186" aria-hidden="true" className="block size-full">
          {slices.map((slice, index) => {
            const valueBefore = slices.slice(0, index).reduce((sum, previous) => sum + previous.value, 0);
            const startAngle = 90 - sweep * (valueBefore / total) - gap * index;
            const endAngle = startAngle - sweep * (slice.value / total);
            const direction = -(startAngle + endAngle) * Math.PI / 360;
            const offset = slice === highlighted ? (slice === selected ? 10 : 8) : 0;
            const geometry = { cx: 88, cy: 88, innerRadius, outerRadius: 80, startAngle, endAngle };
            return (
              <g
                key={slice.id}
                onClick={() => toggleSlice(slice.id)}
                onPointerEnter={(event) => { if (event.pointerType !== "touch") setPreviewId(slice.id); }}
                onPointerLeave={() => clearPreview(slice.id)}
                className="cursor-pointer"
              >
                {/* Retain the original hit area while the colored slice moves. */}
                <Sector {...geometry} fill="transparent" />
                <g data-slice-entrance style={{ transformBox: "view-box", transformOrigin: "center" }}>
                  <Sector
                    {...geometry}
                    fill={slice.color ?? sliceColors[index]}
                    className="transition-[transform,opacity,filter] duration-300 ease-out motion-reduce:transition-none"
                    style={{
                      transform: `translate(${Math.cos(direction) * offset}px, ${Math.sin(direction) * offset}px)`,
                      opacity: highlighted && slice !== highlighted ? 0.5 : 1,
                      filter: slice === highlighted ? "drop-shadow(0 2px 2px var(--shadow-accent))" : undefined,
                    }}
                  />
                </g>
              </g>
            );
          })}
        </svg>
        {chartType === "Donut" && (
          <div ref={detailRef} className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-mono text-base font-bold">{highlighted ? formatValue(highlighted.value) : formatTotal(total)}</span>
            <span className="text-xs text-slate-600 dark:text-slate-300">{highlighted ? `${Math.round(highlighted.value / total * 100)}% share` : totalLabel}</span>
          </div>
        )}
      </div>
      <ul ref={legendRef} className="space-y-1">
        {slices.map((slice, index) => (
          <li key={slice.id}>
            <button
              type="button"
              aria-pressed={slice === selected}
              onClick={() => toggleSlice(slice.id)}
              onPointerEnter={(event) => { if (event.pointerType !== "touch") setPreviewId(slice.id); }}
              onPointerLeave={() => clearPreview(slice.id)}
              onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) setPreviewId(slice.id); }}
              onBlur={() => clearPreview(slice.id)}
              className={`flex w-full items-center gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-secondary ${slice === highlighted ? "border-secondary bg-secondary/5" : "border-transparent hover:bg-secondary/5"}`}
            >
              <span
                aria-hidden="true"
                className={`size-2.5 shrink-0 rounded-sm motion-safe:transition-transform motion-safe:duration-150 ${previewId === slice.id ? "scale-125" : ""}`}
                style={{ backgroundColor: slice.color ?? sliceColors[index] }}
              />
              <span className="min-w-0 flex-1">
                <span title={slice.label} className="block truncate text-sm font-medium">{slice.label}</span>
                {slice.detail && <span className="block text-xs text-slate-600 dark:text-slate-300">{slice.detail}</span>}
              </span>
              <span className="shrink-0 text-right font-mono text-xs">
                {formatValue(slice.value)} <span className="text-slate-600 dark:text-slate-300">{Math.round(slice.value / total * 100)}%</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const formatHours = (value: number) => `${hours.format(value)}h`;
const formatStaff = (value: number) => `${value} staff`;

export function ProjectAllocation({ allocation, isLoading }: { allocation: AllocationSlice[]; isLoading: boolean }) {
  const [chartType, setChartType] = useState<ChartType>("Donut");
  const allocated = allocation
    .filter((slice) => slice.hours > 0)
    .sort((a, b) => b.hours - a.hours);
  const slices: DistributionSlice[] = allocated.slice(0, 5).map(({ id, label, hours }) => ({ id, label, value: hours }));
  if (allocated.length > 5) {
    slices.push({
      id: "other-projects",
      label: "Other projects",
      value: allocated.slice(5).reduce((total, slice) => total + slice.hours, 0),
    });
  }

  return (
    <section aria-labelledby="project-allocation-heading" className={`${panelClass} @container`}>
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-secondary/20 pb-4 dark:border-white/15">
        <div>
          <h2 id="project-allocation-heading" className="text-base font-semibold">Project Allocation Split</h2>
          <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">Weekly hours by project</p>
        </div>
        <ChartTypePicker value={chartType} onChange={setChartType} />
      </div>
      {isLoading || !slices.length ? (
        <p role="status" className="py-12 text-center text-sm text-slate-600 dark:text-slate-300">
          {isLoading ? "Loading project allocations…" : "No weekly project allocations yet."}
        </p>
      ) : (
        <DistributionChart slices={slices} chartType={chartType} label="Project allocation chart" totalLabel="Weekly Hours" formatValue={formatHours} />
      )}
      <Link href="/project-management" className={`mt-4 inline-block ${linkClass}`}>View projects</Link>
    </section>
  );
}

const workforceViews = ["Today Presence", "Departments"] as const;

export function WorkforcePresence({ presence, headcounts, isLoading }: {
  presence: Presence | null;
  headcounts: DepartmentHeadcount[];
  isLoading: boolean;
}) {
  const [view, setView] = useState<(typeof workforceViews)[number]>("Today Presence");
  const [chartType, setChartType] = useState<ChartType>("Pie");
  const showDepartments = view === "Departments";
  const presenceSlices: DistributionSlice[] = [
    {
      id: "on-site",
      label: "On-Site Office",
      detail: "Working at the office",
      value: presence?.onSite ?? 0,
      color: "var(--color-primary)",
    },
    {
      id: "remote",
      label: "Remote / WFH",
      detail: "Working remotely",
      value: presence?.remote ?? 0,
      color: "var(--color-secondary)",
    },
    {
      id: "client-site",
      label: "Client Site",
      detail: "Working at a client location",
      value: presence?.clientSite ?? 0,
      color: "var(--color-chart-blue)",
    },
  ].filter(({ value }) => value > 0);
  const departmentSlices: DistributionSlice[] = headcounts
    .filter(({ headcount }) => headcount > 0)
    .map(({ name, headcount, capacityHours }, index) => ({
      id: name,
      label: name,
      detail: capacityHours === undefined ? undefined : `${capacityHours}h weekly capacity`,
      value: headcount,
      color: sliceColors[index % sliceColors.length],
    }));
  const slices = showDepartments ? departmentSlices : presenceSlices;
  const emptyMessage = showDepartments
    ? "No department data available."
    : presence ? "No one has clocked in yet today." : "Today’s presence is not available.";

  return (
    <section aria-labelledby="workforce-heading" className={`${panelClass} @container`}>
      <div className="border-b border-secondary/20 pb-4 dark:border-white/15">
        <h2 id="workforce-heading" className="text-base font-semibold">Workforce Presence &amp; Departments</h2>
        <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">Attendance and department headcount</p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <div role="group" aria-label="Workforce breakdown" className={toggleGroupClass}>
            {workforceViews.map((option) => (
              <button key={option} type="button" aria-pressed={option === view} onClick={() => setView(option)} className={toggleClass(option === view)}>
                {option}
              </button>
            ))}
          </div>
          <ChartTypePicker value={chartType} onChange={setChartType} />
        </div>
      </div>
      {isLoading ? (
        <p role="status" className="py-12 text-center text-sm text-slate-600 dark:text-slate-300">Loading workforce data…</p>
      ) : slices.length === 0 ? (
        <p className="py-12 text-center text-sm text-slate-600 dark:text-slate-300">{emptyMessage}</p>
      ) : (
        <DistributionChart
          key={view}
          slices={slices}
          chartType={chartType}
          label={showDepartments ? "Department headcount chart" : "Workforce presence chart"}
          totalLabel={showDepartments ? "Total Headcount" : "Staff Present"}
          formatValue={formatStaff}
          formatTotal={String}
        />
      )}
    </section>
  );
}
