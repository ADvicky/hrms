import { NextResponse } from "next/server";

import { projectCreationDefaults } from "@/app/data/projectCreationDefaults";
import { getPyApi } from "@/app/lib/api/pythonApi";
import { getProjectLookups } from "@/app/lib/api/projectBackendAdapter";
import type { ProjectCreationDefaults } from "@/app/type/projectTypes";
import { withProjectWriteAccess } from "@/lib/auth/projectWriteAccess";

const defaultsEndpoint = process.env.PYTHON_PROJECT_CREATION_DEFAULTS_ENDPOINT?.trim();

export const GET = withProjectWriteAccess(async (_request, { accessToken }) => {
  if (defaultsEndpoint) {
    const defaults = await getPyApi<ProjectCreationDefaults>(defaultsEndpoint, accessToken);
    return NextResponse.json(defaults);
  }

  const lookups = await getProjectLookups(accessToken);
  const defaults: ProjectCreationDefaults = {
    ...projectCreationDefaults,
    clients: lookups.clients.map(({ name }) => name),
    domains: lookups.practices.map(({ name }) => name),
    managerId: lookups.employees[0]?.id ?? "",
    teamMembers: [],
  };
  return NextResponse.json(defaults);
}, async () => NextResponse.json(projectCreationDefaults));
