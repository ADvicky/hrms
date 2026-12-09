import { NextResponse, type NextRequest } from "next/server";
import {
  deleteDevelopmentProjectMasterOption,
  updateDevelopmentProjectMasterOption,
} from "@/app/data/developmentProjectMasterOptions";
import { deletePyApi, patchPyApi } from "@/app/lib/api/pythonApi";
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

function getPath(request: NextRequest) {
  const segments = request.nextUrl.pathname.split("/").filter(Boolean);
  const kind = segments.at(-2);
  const id = segments.at(-1);

  return {
    kind: isProjectMasterOptionKind(kind) ? kind : null,
    id: id ? decodeURIComponent(id) : "",
  };
}

function parseUpdateInput(kind: ProjectMasterOptionKind, value: unknown): ProjectMasterOptionInput | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const input = value as Record<string, unknown>;
  const allowedKeys = kind === "billing-models"
    ? new Set(["name", "code", "is_active", "requires_hourly_rate"])
    : new Set(["name", "is_active"]);
  const keys = Object.keys(input);
  if (keys.length === 0 || keys.some((key) => !allowedKeys.has(key))) return null;

  const output: ProjectMasterOptionInput = {};
  if ("name" in input) {
    if (typeof input.name !== "string" || !input.name.trim() || input.name.trim().length > 255) return null;
    output.name = input.name.trim();
  }
  if ("code" in input) {
    if (typeof input.code !== "string" || !input.code.trim() || input.code.trim().length > 64) return null;
    output.code = input.code.trim();
  }
  if ("is_active" in input) {
    if (typeof input.is_active !== "boolean") return null;
    output.is_active = input.is_active;
  }
  if ("requires_hourly_rate" in input) {
    if (typeof input.requires_hourly_rate !== "boolean") return null;
    output.requires_hourly_rate = input.requires_hourly_rate;
  }
  return output;
}

export const PATCH = withProjectWriteAccess(async (request, { accessToken }) => {
  const { kind, id } = getPath(request);
  if (!kind || !id) return NextResponse.json({ message: "Option type and id are required." }, { status: 400 });

  const input = parseUpdateInput(kind, await request.json().catch(() => null));
  if (!input) return NextResponse.json({ message: "Provide valid project option fields." }, { status: 400 });

  const option = await patchPyApi<ProjectMasterOption, ProjectMasterOptionInput>(
    `${endpoints[kind]}/${encodeURIComponent(id)}`,
    input,
    accessToken,
  );
  return NextResponse.json(option);
}, async (request) => {
  const { kind, id } = getPath(request);
  if (!kind || !id) return NextResponse.json({ message: "Option type and id are required." }, { status: 400 });

  const input = parseUpdateInput(kind, await request.json().catch(() => null));
  if (!input) return NextResponse.json({ message: "Provide valid project option fields." }, { status: 400 });

  const option = await updateDevelopmentProjectMasterOption(kind, id, input);
  if (!option) return NextResponse.json({ message: "Project option not found." }, { status: 404 });
  return NextResponse.json(option);
});

export const DELETE = withProjectWriteAccess(async (request, { accessToken }) => {
  const { kind, id } = getPath(request);
  if (!kind || !id) return NextResponse.json({ message: "Option type and id are required." }, { status: 400 });

  await deletePyApi(`${endpoints[kind]}/${encodeURIComponent(id)}`, accessToken);
  return NextResponse.json({ success: true });
}, async (request) => {
  const { kind, id } = getPath(request);
  if (!kind || !id) return NextResponse.json({ message: "Option type and id are required." }, { status: 400 });

  const deleted = await deleteDevelopmentProjectMasterOption(kind, id);
  if (!deleted) return NextResponse.json({ message: "Project option not found." }, { status: 404 });
  return NextResponse.json({ success: true });
});
