import { NextResponse } from "next/server";

import { projectCreationDefaults } from "@/app/data/projectCreationDefaults";
import { getDevelopmentProjectMasterOptions } from "@/app/data/developmentProjectMasterOptions";
import { getPyApi } from "@/app/lib/api/pythonApi";
import { getProjectLookups } from "@/app/lib/api/projectBackendAdapter";
import type { ProjectCreationDefaults } from "@/app/type/projectTypes";
import { withProjectWriteAccess } from "@/lib/auth/projectWriteAccess";

const defaultsEndpoint = process.env.PYTHON_PROJECT_CREATION_DEFAULTS_ENDPOINT?.trim();

export const GET = withProjectWriteAccess(async (_request, { accessToken }) => {
  const configuredDefaultsPromise: Promise<Partial<ProjectCreationDefaults>> =
    defaultsEndpoint
      ? getPyApi<Partial<ProjectCreationDefaults>>(defaultsEndpoint, accessToken)
      : Promise.resolve({});

  const [configuredDefaults, lookups] = await Promise.all([
    configuredDefaultsPromise,
    getProjectLookups(accessToken),
  ]);

  const defaults: ProjectCreationDefaults = {
    ...projectCreationDefaults,
    ...configuredDefaults,
    clients: lookups.clients.map(({ name }) => name),
    domains: lookups.practices.map(({ name }) => name),
    billingModels: lookups.billingModels.map(({ id, name, code, requires_hourly_rate }) => ({
      id,
      name,
      code,
      requiresHourlyRate: requires_hourly_rate,
    })),
    managerId: configuredDefaults.managerId ?? lookups.employees[0]?.id ?? "",
    teamMembers: configuredDefaults.teamMembers ?? [],
    workPackages: configuredDefaults.workPackages ?? [],
  };

  return NextResponse.json(defaults);
}, async () => {
  const options = await getDevelopmentProjectMasterOptions();
  return NextResponse.json({
    ...projectCreationDefaults,
    clients: options.clients.filter((option) => option.is_active).map(({ name }) => name),
    domains: options.practices.filter((option) => option.is_active).map(({ name }) => name),
    billingModels: options.billingModels
      .filter((option) => option.is_active)
      .map(({ id, name, code = "", requires_hourly_rate = false }) => ({
        id,
        name,
        code,
        requiresHourlyRate: requires_hourly_rate,
      })),
  });
});
