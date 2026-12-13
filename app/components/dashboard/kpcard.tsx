"use client";

import { useTimesheetDashboard } from "@/app/hook/useTimesheetDashboard";
import type { DashboardKpi } from "@/app/type/timesheetDashboard";
import { getDateKey, getOfficeDate } from "@/app/utils/timesheetUtils";

const formatValue = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });
const cardColors = ["#20834b", "#e67e00", "#2864f0", "#7c3aed"];
const alertColor = "#ef3038";

function Sparkline({ values, color, id }: { values: number[]; color: string; id: string }) {
  const width = 120;
  const height = 40;
  const padding = 4;
  const points = values.length > 1 ? values : [values[0] ?? 0, values[0] ?? 0];
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  const coordinates = points.map((value, index) => ({
    x: (index / (points.length - 1)) * width,
    y: height - padding - ((value - min) / range) * (height - padding * 2),
  }));
  const line = coordinates
    .map(({ x, y }, index) => `${index === 0 ? "M" : "L"} ${x} ${y}`)
    .join(" ");
  const last = coordinates.at(-1) ?? { x: width, y: height / 2 };
  const gradientId = `kpi-gradient-${id}`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true" focusable="false" className="h-10 w-[120px] shrink-0 overflow-visible">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${line} L ${width} ${height} L 0 ${height} Z`} fill={`url(#${gradientId})`} />
      <path d={line} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={last.x} cy={last.y} r="2.5" fill={color} stroke="white" strokeWidth="1.5" />
    </svg>
  );
}

function Metric({ kpi, index }: { kpi: DashboardKpi; index: number }) {
  return (
    <article className="grid min-h-[142px] min-w-0 grid-cols-1 content-between gap-2 bg-white px-6 py-5 sm:grid-cols-[minmax(0,1fr)_120px]">
      <h2 className="col-span-1 text-sm font-medium text-slate-700 sm:col-span-2">{kpi.label}</h2>
      <div className="flex min-w-0 items-center gap-2 self-center">
        <span className="text-3xl font-semibold leading-none tracking-tight text-slate-950">{formatValue.format(kpi.value)}</span>
        {kpi.of !== null && <span className="text-sm text-slate-700">/ {formatValue.format(kpi.of)}</span>}
      </div>
      <div className="flex items-center justify-end sm:col-start-2 sm:row-span-2 sm:row-start-2">
        {kpi.trend.length > 0 && (
          <Sparkline values={kpi.trend} color={kpi.alert ? alertColor : cardColors[index % cardColors.length]} id={kpi.key} />
        )}
      </div>
      <p className={`text-sm ${kpi.alert ? "text-red-600" : "text-slate-700"}`}>{kpi.caption}</p>
    </article>
  );
}

export default function KpCard() {
  const { data, isError } = useTimesheetDashboard(getDateKey(getOfficeDate()));

  if (!data?.kpis.length) {
    return (
      <p role="status" className="grid min-h-[142px] place-items-center rounded-2xl border border-[#dceee1] bg-white px-6 text-sm text-slate-700">
        {isError ? "KPI data unavailable." : data ? "No KPIs for your role." : "Loading KPIs…"}
      </p>
    );
  }

  return (
    <section aria-label="Workforce and project KPIs" className="grid w-full min-w-0 grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#dceee1] bg-[#dceee1] sm:grid-cols-2 xl:grid-cols-4">
      {data.kpis.map((kpi, index) => <Metric key={kpi.key} kpi={kpi} index={index} />)}
    </section>
  );
}
