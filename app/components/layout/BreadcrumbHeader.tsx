"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { ArrowLeft, ChevronRight } from "lucide-react";

const routeLabels: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/project-management": "Project Management",
  "/project-management/create-project": "Create New Project",
  "/project-timesheet-dashboard": "Project & Timesheet Dashboard",
  "/tasks-timesheets": "Tasks & Timesheets",
  "/employee-management": "Employee Management",
  "/employee-profile": "Employee Profile",
  "/employee-data": "Employee Data",
  "/attendance": "Attendance",
  "/leave-management": "Leave Management",
  "/payroll": "Payroll",
  "/expense-management": "Expense Management",
  "/asset-management": "Asset Management",
  "/document-center": "Document Center",
  "/recruitment": "Recruitment",
  "/reports-analytics": "Reports & Analytics",
  "/notifications": "Notifications",
};

type BreadcrumbItem = {
  href: string;
  label: string;
};

function formatRouteSegment(segment: string) {
  return segment
    .replaceAll("-", " ")
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export default function BreadcrumbHeader() {
  const pathname = (usePathname() || "/dashboard").replace(/\/+$/, "") || "/dashboard";
  const searchParams = useSearchParams();
  const segments = pathname.split("/").filter(Boolean);
  const isEditingProject =
    pathname === "/project-management/create-project" && Boolean(searchParams.get("edit"));

  const breadcrumbs: BreadcrumbItem[] = segments.map((segment, index) => {
    const href = `/${segments.slice(0, index + 1).join("/")}`;
    const label =
      isEditingProject && index === segments.length - 1
        ? "Edit Project"
        : routeLabels[href] ?? formatRouteSegment(segment);

    return { href, label };
  });

  if (breadcrumbs.length === 0) {
    breadcrumbs.push({ href: "/dashboard", label: "Dashboard" });
  }

  const currentPage = breadcrumbs[breadcrumbs.length - 1].label;

  return (
    <header className="w-full min-w-0 border-b border-emerald-100 bg-white dark:border-white/10 dark:bg-slate-900">
      {/* <div className="px-4 pt-4 pb-2 sm:px-8">
        <h1 className="text-xl font-semibold tracking-tight text-slate-950 dark:text-white">
          {currentPage}
        </h1>
      </div> */}

      <nav aria-label="Breadcrumb" className="bg-[#f4f8f5] px-4 py-2.5 sm:px-8 dark:bg-slate-950/60">
        <ol className="flex flex-wrap items-center gap-2 text-sm">
          {breadcrumbs.map((breadcrumb, index) => {
            const isCurrent = index === breadcrumbs.length - 1;

            return (
              <li key={breadcrumb.href} className="flex items-center gap-2">
                {index > 0 ? (
                  <ChevronRight size={16} aria-hidden="true" className="text-gray-400" />
                ) : null}
                {isCurrent ? (
                  <span aria-current="page" className="font-medium text-slate-950 dark:text-white">
                    {breadcrumb.label}
                  </span>
                ) : (
                  <Link
                    href={breadcrumb.href}
                    className="inline-flex min-h-8 items-center gap-2 rounded-sm text-slate-700 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:text-gray-200"
                  >
                    {index === 0 ? <ArrowLeft size={17} aria-hidden="true" /> : null}
                    <span>{breadcrumb.label}</span>
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </header>
  );
}
