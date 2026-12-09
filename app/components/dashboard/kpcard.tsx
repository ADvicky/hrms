"use client";

import { useQuery } from "@tanstack/react-query";
import { useSession } from "next-auth/react";

import { useProjectSummary } from "@/app/hook/useProjects";
import { useTimesheetDashboard } from "@/app/hook/useTimesheetDashboard";
import { getTimesheetActivity } from "@/app/services/timesheetActivity";
import { getDateKey, getOfficeDate, getWeekStart } from "@/app/utils/timesheetUtils";

type MetricCard = {
  id: string;
  title: string;
  value: string;
  denominator?: string;
  detail: string;
  detailClassName: string;
  color: string;
  sparkline: number[];
};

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

function Metric({ card, last }: { card: MetricCard; last: boolean }) {
  return (
    <article className={`grid min-h-[142px] min-w-0 grid-cols-1 content-between gap-2 px-6 py-5 sm:grid-cols-[minmax(0,1fr)_120px] ${last ? "" : "border-b border-secondary/15 sm:border-r xl:border-b-0"}`}>
      <h2 className="col-span-1 text-sm font-medium text-slate-700 sm:col-span-2">{card.title}</h2>
      <div className="flex min-w-0 items-center gap-2 self-center">
        <span className="text-3xl font-semibold leading-none tracking-tight text-slate-950">{card.value}</span>
        {card.denominator !== undefined && <span className="text-sm text-slate-700">/ {card.denominator}</span>}
      </div>
      <div className="flex items-center justify-end sm:row-span-2 sm:row-start-2">
        <Sparkline values={card.sparkline} color={card.color} id={card.id} />
      </div>
      <p className={`text-sm ${card.detailClassName}`}>{card.detail}</p>
    </article>
  );
}

export default function KpCard() {
  const { data: session, status } = useSession();
  const today = getOfficeDate();
  const dateKey = getDateKey(today);
  const weekStartKey = getDateKey(getWeekStart(today));
  const workforce = useTimesheetDashboard(dateKey);
  const projectSummary = useProjectSummary();
  const activity = useQuery({
    queryKey: ["timesheet-activity", session?.user?.id, weekStartKey],
    queryFn: () => getTimesheetActivity(weekStartKey),
    enabled: status === "authenticated",
    retry: false,
  });

  const departments = workforce.data?.departments ?? [];
  const onSite = departments.reduce((total, department) => total + department.onSite, 0);
  const remote = departments.reduce((total, department) => total + department.remote, 0);
  const present = onSite + remote;
  const headcount = departments.reduce((total, department) => total + department.headcount, 0);
  const approvals = activity.data?.approvals ?? [];
  const pendingApprovals = approvals.filter((approval) => approval.status === "Pending");
  const approvalsTotal = activity.data?.approvalTotal ?? approvals.length;
  const approvalHours = pendingApprovals.reduce(
    (total, approval) => total + approval.projects.reduce((hours, project) => hours + project.hours, 0),
    0,
  );
  const summary = projectSummary.data;

  const cards: MetricCard[] = [
    {
      id: "workforce-present",
      title: "Workforce Present",
      value: workforce.isPending || workforce.isError ? "—" : String(present),
      denominator: workforce.isPending || workforce.isError ? "—" : String(headcount),
      detail: workforce.isPending || workforce.isError ? "Workforce data unavailable" : `${onSite} On-Site · ${remote} Remote`,
      detailClassName: "text-emerald-700",
      color: "#20834b",
      sparkline: departments.map((department) => department.onSite + department.remote),
    },
    {
      id: "timesheet-approvals",
      title: "Timesheet Approvals",
      value: activity.isPending || activity.isError ? "—" : String(pendingApprovals.length),
      denominator: activity.isPending || activity.isError ? "—" : String(approvalsTotal),
      detail: activity.isPending || activity.isError ? "Approval data unavailable" : `${approvalHours.toFixed(1)}h awaiting review`,
      detailClassName: "text-amber-700",
      color: "#e67e00",
      sparkline: pendingApprovals.map((approval) => approval.projects.reduce((hours, project) => hours + project.hours, 0)),
    },
    {
      id: "leave-requests",
      title: "Leave Requests",
      value: "3",
      detail: "5.0 days open",
      detailClassName: "text-slate-700",
      color: "#2864f0",
      sparkline: [4, 3, 2, 3],
    },
    {
      id: "active-projects",
      title: "Active Projects",
      value: projectSummary.isPending || projectSummary.isError ? "—" : String(summary?.active_projects ?? 0),
      detail: projectSummary.isPending || projectSummary.isError ? "Project data unavailable" : `${summary?.at_risk ?? 0} At Risk`,
      detailClassName: projectSummary.isPending || projectSummary.isError ? "text-slate-600" : "text-red-600",
      color: "#ef3038",
      sparkline: summary ? [summary.planning, summary.on_track, summary.active_projects, summary.at_risk] : [],
    },
  ];

  return (
    <section aria-label="Workforce and project KPIs" className="grid w-full min-w-0 grid-cols-1 overflow-hidden rounded-2xl border border-[#dceee1] bg-white sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card, index) => <Metric key={card.id} card={card} last={index === cards.length - 1} />)}
    </section>
  );
}
