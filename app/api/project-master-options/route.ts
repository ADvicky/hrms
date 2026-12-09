import { NextResponse } from "next/server";
import { getDevelopmentProjectMasterOptions } from "@/app/data/developmentProjectMasterOptions";
import { getPyApi } from "@/app/lib/api/pythonApi";
import type { ProjectMasterOptions } from "@/app/type/projectTypes";
import { withProjectWriteAccess } from "@/lib/auth/projectWriteAccess";

const clientsEndpoint = process.env.PYTHON_PROJECT_CLIENTS_ENDPOINT?.trim() || "clients";
const practicesEndpoint = process.env.PYTHON_PROJECT_PRACTICES_ENDPOINT?.trim() || "practices";
const billingModelsEndpoint = process.env.PYTHON_BILLING_MODELS_ENDPOINT?.trim() || "billing-models";

export const GET = withProjectWriteAccess(async (_request, { accessToken }) => {
  const [clients, practices, billingModels] = await Promise.all([
    getPyApi<ProjectMasterOptions["clients"]>(clientsEndpoint, accessToken),
    getPyApi<ProjectMasterOptions["practices"]>(practicesEndpoint, accessToken),
    getPyApi<ProjectMasterOptions["billingModels"]>(billingModelsEndpoint, accessToken),
  ]);

  return NextResponse.json({ clients, practices, billingModels }, {
    headers: { "Cache-Control": "private, no-store" },
  });
}, async () => NextResponse.json(await getDevelopmentProjectMasterOptions(), {
  headers: { "Cache-Control": "private, no-store" },
}));
