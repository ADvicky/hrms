import { NextResponse } from "next/server";
import { getProjectClients, getProjectPractices } from "@/app/lib/api/projectBackendAdapter";
import { getPyTextApi } from "@/app/lib/api/pythonApi";
import { withAuthApi } from "@/lib/middleware/withAuthApi";

const projectsEndpoint = process.env.PYTHON_PROJECTS_ENDPOINT || "projects";
const projectsExportEndpoint =
  process.env.PYTHON_PROJECTS_EXPORT_ENDPOINT?.trim() ||
  `${projectsEndpoint.replace(/\/+$/, "")}/export`;

const acceptedFilters = ["search", "status", "client_id", "practice_id", "lead_id"] as const;

export const GET = withAuthApi(async (request, context) => {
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
});
