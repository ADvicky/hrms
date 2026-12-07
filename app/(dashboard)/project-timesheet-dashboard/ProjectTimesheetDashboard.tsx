"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { useSession } from "next-auth/react";
import {
  ArrowRight, Clock3, FolderKanban, Plus, ShieldCheck, UsersRound,
} from "lucide-react";

import ModalDialog from "@/app/components/common/ModalDialog";
import LogTimeDialog from "@/app/components/projectManagement/LogTimeDialog";
import { useProjects } from "@/app/hook/useProjects";
import type { Project } from "@/app/type/projectTypes";
import { getBudgetPercentage, getInitials } from "@/app/utils/projectUtils";
import { getDateKey, getRowTotal } from "@/app/utils/timesheetUtils";
import { canManageProjects } from "@/lib/auth/timesheetRoles";
import { useTimesheetDashboard } from "@/app/hook/useTimesheetDashboard";
import DashboardClockButton from "./DashboardClockButton";
import { dailyGoal, dailySheetHref, emptyDashboardForDate, getOfficeDate } from "./dashboard-data";
import { CumulativeHoursChart, ProjectAllocation, WeeklyCadence, WorkforcePresence } from "./dashboard-charts";

const panel = "min-w-0 rounded-xl border border-secondary/15 bg-white dark:border-white/10 dark:bg-slate-900";
const action = "inline-flex min-h-9 items-center justify-center gap-2 rounded-lg border border-secondary/20 px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary";
const quietAction = `${action} bg-white text-primary hover:bg-light/50 dark:bg-slate-900 dark:text-green-300 dark:hover:bg-slate-800`;
const clockAction = `${action} bg-light/40 text-primary hover:bg-light dark:bg-secondary/15 dark:text-green-300 dark:hover:bg-secondary/25`;
const primaryAction = `${action} bg-secondary text-white hover:bg-primary`;
const labelMuted = "text-sm text-gray-600 dark:text-gray-400";
const formatNumber = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });

function Panel({ title, subtitle, children, href, linkLabel }: {
  title: string;
  subtitle: string;
  children: ReactNode;
  href?: string;
  linkLabel?: ReactNode;
}) {
  return (
    <section className={`${panel} p-5`}>
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-secondary/15 pb-4 dark:border-white/10">
        <div>
          <h2 className="font-semibold">{title}</h2>
          <p className={labelMuted}>{subtitle}</p>
        </div>
        {href && linkLabel && (
          <Link href={href} prefetch={false} className="inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-secondary hover:underline focus-visible:outline-2 focus-visible:outline-secondary dark:text-green-300">
            {linkLabel}
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

export default function ProjectTimesheetDashboard() {
  const { data: session, status: sessionStatus } = useSession();
  const { data: projects = [], isPending, isError, refetch } = useProjects();
  const [today] = useState(getOfficeDate);
  const dateKey = getDateKey(today);
  const dashboard = useTimesheetDashboard(dateKey);
  const week = dashboard.data ?? emptyDashboardForDate(today);
  const [choosingProject, setChoosingProject] = useState(false);
  const [loggingProject, setLoggingProject] = useState<Project | null>(null);

  const user = session?.user;
  const projectManagementAllowed = canManageProjects(user?.role);
  const name = user?.name?.trim() || user?.username?.trim() || "Admin";
  const role = user?.role?.replace(/[-_]/g, " ") || "Admin";
  const clockScope = JSON.stringify([user?.organizationId, user?.userId || user?.id || user?.email || "workspace"]);
  const date = today.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
  const weekLoggedHours = week.cadence.at(-1)?.current ?? 0;
  const activeProjects = projects.filter(({ status }) => status !== "Completed" && status !== "Draft");
  const atRisk = activeProjects.filter(({ status }) => status === "At Risk").length;
  const staffingHours = activeProjects.reduce((sum, project) => sum + project.weeklyHours, 0);
  const loggedHours = activeProjects.reduce((sum, project) => sum + project.loggedHours, 0);
  const dailyProgress = Math.min(100, Math.round((week.todayHours / (week.dailyGoal || dailyGoal)) * 100));
  const metricValue = (value: number) => isPending || isError ? "—" : formatNumber.format(value);
  const staffingByDomain = new Map<string, number>();
  for (const project of activeProjects) {
    const domain = project.domain || "General";
    staffingByDomain.set(domain, (staffingByDomain.get(domain) ?? 0) + project.weeklyHours);
  }
  const domainRows = [...staffingByDomain.entries()].sort((a, b) => b[1] - a[1]);

  const metrics = [
    { label: "Weekly Timesheet", value: dashboard.isPending || dashboard.isError ? "—" : `${formatNumber.format(week.weeklyHours)}h`, detail: "Logged hours this week", icon: Clock3, href: "/tasks-timesheets" },
    { label: "Hours Logged", value: metricValue(loggedHours), detail: "On active projects", icon: ShieldCheck, href: "/project-management" },
    { label: "Weekly Staffing", value: metricValue(staffingHours), detail: "Hours allocated per week", icon: UsersRound, href: "/project-management" },
    { label: "Active Projects", value: metricValue(activeProjects.length), detail: isPending || isError ? "Project portfolio" : `${atRisk} at risk`, icon: FolderKanban, href: "/project-management" },
  ];

  return (
    <div id="workspace-overview" className="mx-auto flex w-full min-w-0 max-w-[1600px] flex-col gap-6 p-4 sm:p-6">
      <section aria-labelledby="workspace-welcome" className={`${panel} relative isolate grid grid-cols-1 items-center gap-6 overflow-hidden bg-linear-to-r from-white to-light/28 p-5 sm:p-7 dark:from-slate-900 dark:to-secondary/10 xl:grid-cols-[minmax(0,1fr)_350px]`}>
        <div className="pointer-events-none absolute -right-10 -top-24 -z-10 size-72 rounded-full border border-secondary/10" aria-hidden="true" />
        <div className="pointer-events-none absolute right-28 -top-56 -z-10 size-96 rounded-full border border-secondary/5" aria-hidden="true" />
        <div className="min-w-0">
          <div className="flex items-start gap-3 sm:gap-4">
            <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-xl border border-secondary/15 bg-light/35 sm:size-14 dark:bg-secondary/15">
              <span className="grid size-10 place-items-center rounded-full bg-primary text-sm font-bold text-white sm:size-12">{getInitials(name)}</span>
            </span>
            <div className="min-w-0">
              <p className={`${labelMuted} mb-1 flex flex-wrap items-center gap-x-2 gap-y-1`}>
                <time dateTime={dateKey}>{date}</time>
                <span aria-hidden="true">·</span>
                <span className="font-medium capitalize text-secondary dark:text-green-300">{role}</span>
                {user?.organizationName && <><span aria-hidden="true">·</span><span>{user.organizationName}</span></>}
              </p>
              <h1 id="workspace-welcome" className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">Welcome back, {name}</h1>
            </div>
          </div>
          <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
            {isPending || isError ? "Manage projects, staffing, and weekly timesheets." : `${activeProjects.length} active projects · ${atRisk} at risk · ${formatNumber.format(staffingHours)} staffed hours per week.`}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <DashboardClockButton key={clockScope} scope={clockScope} loading={sessionStatus === "loading"} className={clockAction} />
            {projectManagementAllowed && <Link href="/project-management/create-project" prefetch={false} className={primaryAction}><Plus size={16} aria-hidden="true" /> New Project</Link>}
            <Link href={dailySheetHref(dateKey)} prefetch={false} className={quietAction}><Clock3 size={16} aria-hidden="true" /> My Daily Sheet</Link>
            <button type="button" className={quietAction} onClick={() => setChoosingProject(true)}>
              <Clock3 size={16} aria-hidden="true" /> Quick Log Time
            </button>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-5 border-t border-secondary/15 pt-5 sm:flex-nowrap dark:border-white/10 xl:border-l xl:border-t-0 xl:pl-6 xl:pt-0">
          <div className="relative grid size-28 shrink-0 place-items-center">
            <svg viewBox="0 0 112 112" aria-hidden="true" className="absolute inset-0 size-full">
              <circle cx="56" cy="56" r="49" fill="none" stroke="var(--color-light)" strokeWidth="9" />
              {dailyProgress > 0 && (
                <circle cx="56" cy="56" r="49" fill="none" stroke="var(--color-secondary)" strokeWidth="9" strokeLinecap="round" pathLength="100" strokeDasharray={`${dailyProgress} 100`} transform="rotate(-90 56 56)" />
              )}
            </svg>
            <div className="relative grid justify-items-center">
              <span className="font-mono text-xl font-semibold">{dashboard.isPending || dashboard.isError ? "—" : `${week.todayHours.toFixed(1)}h`}</span>
              <span className="text-xs font-medium text-secondary dark:text-green-300">{dailyProgress}% of {week.dailyGoal || dailyGoal}h</span>
              <span className="text-xs text-gray-600 dark:text-gray-400">Daily Goal</span>
            </div>
          </div>
          <div className="min-w-0 space-y-1 border-l border-secondary/15 pl-4 dark:border-white/10">
            <p className={labelMuted}>This Week</p>
            <p className="font-mono text-lg font-semibold">{dashboard.isPending || dashboard.isError ? "—" : `${weekLoggedHours.toFixed(1)}h`} <span className="text-sm font-normal text-gray-600 dark:text-gray-400">/ {(week.weeklyGoal || 40).toFixed(1)}h</span></p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Logged hours</p>
          </div>
        </div>
      </section>

      {isError && (
        <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
          Projects could not be loaded.
          <button type="button" className="font-semibold underline" onClick={() => void refetch()}>Retry</button>
        </div>
      )}

      {dashboard.isError && (
        <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
          Timesheet dashboard data could not be loaded.
          <button type="button" className="font-semibold underline" onClick={() => void dashboard.refetch()}>Retry</button>
        </div>
      )}

      <section aria-label="Workspace metrics" className={`${panel} grid grid-cols-1 overflow-hidden sm:grid-cols-2 xl:grid-cols-4`}>
        {metrics.map(({ label, value, detail, icon: Icon, href }) => (
          <Link key={label} href={href} prefetch={false} className="flex min-w-0 items-center justify-between gap-4 border-b border-secondary/15 p-5 transition-colors hover:bg-light/30 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary sm:border-r xl:border-b-0 last:border-r-0 dark:border-white/10 dark:hover:bg-secondary/10">
            <span className="min-w-0">
              <span className={`block ${labelMuted}`}>{label}</span>
              <span className="mt-1 block text-2xl font-semibold tracking-tight">{value}</span>
              <span className="mt-1 block text-sm text-secondary dark:text-green-300">{detail}</span>
            </span>
            <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-light/70 text-secondary dark:bg-secondary/20 dark:text-green-300"><Icon size={18} aria-hidden="true" /></span>
          </Link>
        ))}
      </section>

      <div className="grid min-w-0 grid-cols-1 items-stretch gap-6 xl:grid-cols-[minmax(0,1.42fr)_minmax(0,1fr)]">
        <WeeklyCadence days={week.days} weekLabel={week.weekLabel} />
        <ProjectAllocation projects={activeProjects} isLoading={isPending} />
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.42fr)]">
        <WorkforcePresence departments={week.departments} isLoading={dashboard.isPending} />

        <Panel
          title="Cumulative Hours Velocity vs Prior Week"
          subtitle={`Logged hours compared with the prior week and ${week.weeklyGoal}h pace`}
          href="/tasks-timesheets"
          linkLabel={<>Weekly Matrix <ArrowRight aria-hidden="true" size={15} /></>}
        >
          <CumulativeHoursChart days={week.cadence} />
        </Panel>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-6 xl:grid-cols-2">
        <Panel title="Project Budget Utilization" subtitle="Logged hours against project budgets" href="/project-management" linkLabel="Projects">
          {activeProjects.length ? (
            <ul className="space-y-4 pt-4">
              {activeProjects.slice(0, 6).map((project) => {
                const percent = getBudgetPercentage(project.loggedHours, project.budgetHours);
                return (
                  <li key={project.id}>
                    <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-sm">
                      {projectManagementAllowed
                        ? <Link href={`/project-management/create-project?edit=${encodeURIComponent(project.id)}`} prefetch={false} className="font-medium hover:text-secondary hover:underline">{project.name}</Link>
                        : <span className="font-medium">{project.name}</span>}
                      <span className="font-mono text-xs text-gray-600 dark:text-gray-400">{formatNumber.format(project.loggedHours)} / {formatNumber.format(project.budgetHours)}h</span>
                    </div>
                    <progress
                      aria-label={`${project.name} budget used`}
                      aria-valuetext={project.budgetHours > 0 ? `${percent}% of budget used` : "Budget unavailable"}
                      value={Math.min(100, Math.max(0, percent))}
                      max={100}
                      className={`h-2 w-full overflow-hidden rounded-full bg-light dark:bg-slate-800 [&::-webkit-progress-bar]:rounded-full [&::-webkit-progress-bar]:bg-transparent [&::-webkit-progress-value]:rounded-full [&::-moz-progress-bar]:rounded-full ${project.status === "At Risk" || percent > 90 ? "[&::-webkit-progress-value]:bg-red-600 [&::-moz-progress-bar]:bg-red-600" : "[&::-webkit-progress-value]:bg-secondary [&::-moz-progress-bar]:bg-secondary"}`}
                    />
                  </li>
                );
              })}
            </ul>
          ) : <p className={`pt-4 ${labelMuted}`}>{isPending ? "Loading projects…" : isError ? "Project data unavailable." : "No active projects with budget data."}</p>}
        </Panel>

        <Panel title="Department Capacity Load" subtitle="Sample allocated hours against weekly team capacity" href="/employee-management" linkLabel="Directory">
          <ul className="space-y-4 pt-4">
          {week.departments.map(({ name, headcount, allocatedHours, capacityHours }) => {
              const percent = Math.round(allocatedHours / capacityHours * 100);
              const overloaded = allocatedHours > capacityHours;

              return (
                <li key={name}>
                  <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-sm">
                    <span className="font-medium">{name} <span className={labelMuted}>· {headcount} staff</span></span>
                    <span className="font-mono text-xs">
                      {allocatedHours} / {capacityHours}h <span className={overloaded ? "font-semibold text-red-700 dark:text-red-300" : "text-gray-600 dark:text-gray-400"}>{percent}%</span>
                    </span>
                  </div>
                  <progress
                    aria-label={`${name} capacity load`}
                    aria-valuetext={`${allocatedHours} of ${capacityHours} hours allocated, ${percent}% of capacity`}
                    value={Math.min(allocatedHours, capacityHours)}
                    max={capacityHours}
                    className={`block h-2 w-full overflow-hidden rounded-full bg-light dark:bg-slate-800 [&::-webkit-progress-bar]:bg-transparent [&::-webkit-progress-value]:rounded-full [&::-moz-progress-bar]:rounded-full ${overloaded ? "[&::-webkit-progress-value]:bg-red-600 [&::-moz-progress-bar]:bg-red-600" : "[&::-webkit-progress-value]:bg-secondary [&::-moz-progress-bar]:bg-secondary"}`}
                  />
                </li>
              );
            })}
          </ul>
        </Panel>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-2">
        <Panel title="Timesheet Review Queue" subtitle="Entries marked in review this week" href="/tasks-timesheets" linkLabel="Open Timesheets">
          {week.reviewRows.length ? (
            <ul className="divide-y divide-secondary/15 dark:divide-white/10">
              {week.reviewRows.slice(0, 5).map((row) => (
                <li key={row.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                  <div><p className="font-medium">{row.description}</p><p className={labelMuted}>{row.projectId} · {row.taskId}</p></div>
                  <span className="rounded-md bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800 dark:bg-amber-900/30 dark:text-amber-300">{getRowTotal(row)}h · In Review</span>
                </li>
              ))}
            </ul>
          ) : <p className={`pt-4 ${labelMuted}`}>No entries awaiting review for this week.</p>}
        </Panel>

        <Panel title="Project Staffing by Domain" subtitle="Weekly hours allocated to active projects" href="/project-management" linkLabel="Portfolio">
          {domainRows.length ? (
            <ul className="divide-y divide-secondary/15 dark:divide-white/10">
              {domainRows.map(([domain, hours]) => (
                <li key={domain} className="flex items-center justify-between gap-3 py-3 text-sm">
                  <span className="flex items-center gap-2 font-medium"><span className="size-2 rounded-full bg-secondary" />{domain}</span>
                  <span className="shrink-0 font-mono text-xs text-gray-600 dark:text-gray-400">{formatNumber.format(hours)}h / week</span>
                </li>
              ))}
            </ul>
          ) : <p className={`pt-4 ${labelMuted}`}>{isPending ? "Loading staffing…" : isError ? "Staffing data unavailable." : "No staffing allocations yet."}</p>}
        </Panel>
      </div>
      <ModalDialog open={choosingProject} onOpenChange={setChoosingProject} title="Quick Log Time" description="Choose an active project to open its time entry form.">
        <div className="space-y-2">
          {activeProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              className="flex w-full items-center justify-between gap-3 rounded-lg border border-secondary/15 p-3 text-left text-sm hover:bg-light/50 focus-visible:outline-2 focus-visible:outline-secondary dark:hover:bg-slate-800"
              onClick={() => { setChoosingProject(false); setLoggingProject(project); }}
            >
              <span className="font-medium">{project.name}</span><Clock3 size={16} className="shrink-0 text-secondary" aria-hidden="true" />
            </button>
          ))}
          {!activeProjects.length && <p className={labelMuted}>{isPending ? "Loading projects…" : isError ? "Project data unavailable." : "No active projects available."}</p>}
          <Link href="/tasks-timesheets" prefetch={false} className={quietAction}>Open Timesheets</Link>
        </div>
      </ModalDialog>
      {loggingProject && <LogTimeDialog open project={loggingProject} onOpenChange={(open) => { if (!open) setLoggingProject(null); }} />}
    </div>
  );
}
