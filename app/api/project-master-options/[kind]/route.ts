import { NextResponse, type NextRequest } from "next/server";
import { createDevelopmentProjectMasterOption } from "@/app/data/developmentProjectMasterOptions";
import { postPyApi } from "@/app/lib/api/pythonApi";
import type {
  ProjectMasterOption,
  ProjectMasterOptionInput,
  ProjectMasterOptionKind,
} from "@/app/type/projectTypes";
import { withProjectWriteAccess } from "@/lib/auth/projectWriteAccess";

const endpoints: Record<ProjectMasterOptionKind, string> = {
  clients: process.env.PYTHON_PROJECT_CLIENTS_ENDPOINT?.trim() || "clients",
  practices: process.env.PYTHON_PROJECT_PRACTICES_ENDPOINT?.trim() || "practices",
  "billing-models": process.env.PYTHON_BILLING_MODELS_ENDPOINT?.trim() || "billing-models",
};

function isProjectMasterOptionKind(value: string | undefined): value is ProjectMasterOptionKind {
  return value === "clients" || value === "practices" || value === "billing-models";
}

function getKind(request: NextRequest): ProjectMasterOptionKind | null {
  const kind = request.nextUrl.pathname.split("/").filter(Boolean).at(-1);
  return isProjectMasterOptionKind(kind) ? kind : null;
}

function parseCreateInput(kind: ProjectMasterOptionKind, value: unknown): ProjectMasterOptionInput | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const input = value as Record<string, unknown>;
  if (typeof input.name !== "string" || !input.name.trim() || input.name.trim().length > 255) return null;

  if (kind !== "billing-models") return { name: input.name.trim() };
  if (
    typeof input.code !== "string" ||
    !input.code.trim() ||
    input.code.trim().length > 64 ||
    typeof input.requires_hourly_rate !== "boolean"
  ) return null;

  return {
    name: input.name.trim(),
    code: input.code.trim(),
    requires_hourly_rate: input.requires_hourly_rate,
  };
}

export const POST = withProjectWriteAccess(async (request, { accessToken }) => {
  const kind = getKind(request);
  if (!kind) return NextResponse.json({ message: "Choose a valid project option type." }, { status: 404 });

  const input = parseCreateInput(kind, await request.json().catch(() => null));
  if (!input) return NextResponse.json({ message: "Provide a valid name and all required option fields." }, { status: 400 });

  const option = await postPyApi<ProjectMasterOption, ProjectMasterOptionInput>(
    endpoints[kind],
    input,
    accessToken,
  );
  return NextResponse.json(option, { status: 201 });
}, async (request) => {
  const kind = getKind(request);
  if (!kind) return NextResponse.json({ message: "Choose a valid project option type." }, { status: 404 });

  const input = parseCreateInput(kind, await request.json().catch(() => null));
  if (!input) return NextResponse.json({ message: "Provide a valid name and all required option fields." }, { status: 400 });

  const option = await createDevelopmentProjectMasterOption(kind, input);
  return NextResponse.json(option, { status: 201 });
});
