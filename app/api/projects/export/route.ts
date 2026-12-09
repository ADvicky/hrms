import { NextResponse } from "next/server";
import { getDevelopmentProjectsForUser } from "@/app/data/developmentProjects";
import { getProjectClients, getProjectPractices } from "@/app/lib/api/projectBackendAdapter";
import { getPyTextApi } from "@/app/lib/api/pythonApi";
import type { ProjectStatus } from "@/app/type/projectTypes";
import { withProjectReadAccess } from "@/lib/auth/projectWriteAccess";

const projectsEndpoint = process.env.PYTHON_PROJECTS_ENDPOINT || "projects";
const projectsExportEndpoint =
  process.env.PYTHON_PROJECTS_EXPORT_ENDPOINT?.trim() ||
  `${projectsEndpoint.replace(/\/+$/, "")}/export`;

const acceptedFilters = ["search", "status", "client_id", "practice_id", "lead_id"] as const;
const projectStatusToApi: Record<ProjectStatus, string> = {
  Draft: "DRAFT",
  Planning: "PLANNING",
  "In Progress": "IN_PROGRESS",
  "On Track": "ON_TRACK",
  "At Risk": "AT_RISK",
  Completed: "COMPLETED",
};

export const GET = withProjectReadAccess(async (request, context) => {
  const incoming = request.nextUrl.searchParams;
  const params = new URLSearchParams();

  for (const key of acceptedFilters) {
    const value = incoming.get(key)?.trim();
    if (value) params.set(key, value);
  }

  const status = params.get("status")?.toUpperCase().replaceAll(" ", "_");
  if (status) params.set("status", status);

  const clientName = incoming.get("client")?.trim();
  if (clientName) {
    const clients = await getProjectClients(context.accessToken);
    const client = clients.find(
      (item) => item.name.toLocaleLowerCase() === clientName.toLocaleLowerCase(),
    );

    if (!client) {
      return new NextResponse("", {
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Cache-Control": "private, no-store",
        },
      });
    }

    params.set("client_id", client.id);
  }

  const domain = incoming.get("domain")?.trim();
  if (domain) {
    const practices = await getProjectPractices(context.accessToken);
    const practice = practices.find(
      (item) => item.name.toLocaleLowerCase() === domain.toLocaleLowerCase(),
    );

    if (!practice) {
      return new NextResponse("", {
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Cache-Control": "private, no-store",
        },
      });
    }

    params.set("practice_id", practice.id);
  }

  const query = params.size ? `?${params.toString()}` : "";
  const csv = await getPyTextApi(`${projectsExportEndpoint}${query}`, context.accessToken);

  if (process.env.NODE_ENV === "development") {
    console.info("[Projects API] Exported project CSV", {
      filters: Object.fromEntries(params.entries()),
    });
  }

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Cache-Control": "private, no-store",
    },
  });
}, async (request, user) => {
  const incoming = request.nextUrl.searchParams;
  const search = incoming.get("search")?.trim().toLocaleLowerCase();
  const status = incoming.get("status")?.trim().toUpperCase().replaceAll(" ", "_");
  const client = (incoming.get("client") ?? incoming.get("client_id"))?.trim().toLocaleLowerCase();
  const domain = (incoming.get("domain") ?? incoming.get("practice_id"))?.trim().toLocaleLowerCase();
  const leadId = incoming.get("lead_id")?.trim();
  const projects = await getDevelopmentProjectsForUser(user.userId);
  const filtered = projects.filter((project) => {
    if (search && !`${project.name} ${project.id}`.toLocaleLowerCase().includes(search)) return false;
    if (status && projectStatusToApi[project.status] !== status) return false;
    if (client && project.client.toLocaleLowerCase() !== client) return false;
    if (domain && project.domain.toLocaleLowerCase() !== domain) return false;
    if (leadId && String(project.managerId ?? "") !== leadId) return false;
    return true;
  });
  const columns = [
    "project_code",
    "name",
    "client_name",
    "practice_name",
    "status",
    "priority",
    "lead_name",
    "staff_count",
    "weekly_capacity_total",
    "hours_logged",
    "budgeted_hours",
    "target_end_date",
  ] as const;
  const csvCell = (value: unknown) => `"${String(value ?? "").replaceAll('"', '""')}"`;
  const rows = filtered.map((project) => [
    project.id,
    project.name,
    project.client,
    project.domain,
    projectStatusToApi[project.status],
    project.priority ?? "",
    project.lead,
    project.staff,
    project.weeklyHours,
    project.loggedHours,
    project.budgetHours,
    project.dueDate,
  ]);
  const csv = [columns.map(csvCell).join(","), ...rows.map((row) => row.map(csvCell).join(","))].join("\r\n");

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Cache-Control": "private, no-store",
    },
  });
});
