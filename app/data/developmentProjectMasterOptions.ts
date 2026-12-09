import "server-only";

import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type {
  ProjectMasterOption,
  ProjectMasterOptionInput,
  ProjectMasterOptionKind,
  ProjectMasterOptions,
} from "@/app/type/projectTypes";

const storageDirectory = join(process.cwd(), ".development-data");
const storagePath = join(storageDirectory, "project-master-options.json");

const initialOptions: ProjectMasterOptions = {
  clients: [
    "Apex Financial Group",
    "Nordic Financial Group",
    "EcoSphere Systems",
    "Veritas Health",
    "BioTerra Labs",
    "Meridian Logistics",
    "Core HR & Operations",
    "Engineering Services",
  ].map((name, index) => ({ id: `dev-client-${index + 1}`, name, is_active: true })),
  practices: [
    "Cloud & DevOps",
    "Digital Banking",
    "CleanEnergy Infra",
    "HealthTech Core",
    "Sustainability Intelligence",
    "Enterprise ERP",
    "Internal Enablement",
  ].map((name, index) => ({ id: `dev-practice-${index + 1}`, name, is_active: true })),
  billingModels: [
    {
      id: "dev-billing-time-hourly",
      code: "TM_HOURLY",
      name: "Time & Materials (Hourly Rate)",
      requires_hourly_rate: true,
      is_active: true,
    },
    {
      id: "dev-billing-fixed-fee",
      code: "FIXED_FEE",
      name: "Fixed Fee",
      requires_hourly_rate: false,
      is_active: true,
    },
    {
      id: "dev-billing-non-billable",
      code: "NON_BILLABLE",
      name: "Non-Billable",
      requires_hourly_rate: false,
      is_active: true,
    },
  ],
};

type ProjectMasterOptionKey = keyof ProjectMasterOptions;

function optionKey(kind: ProjectMasterOptionKind): ProjectMasterOptionKey {
  return kind === "billing-models" ? "billingModels" : kind;
}

function copyInitialOptions(): ProjectMasterOptions {
  return {
    clients: initialOptions.clients.map((option) => ({ ...option })),
    practices: initialOptions.practices.map((option) => ({ ...option })),
    billingModels: initialOptions.billingModels.map((option) => ({ ...option })),
  };
}

async function readOptions(): Promise<ProjectMasterOptions> {
  try {
    return JSON.parse(await readFile(storagePath, "utf8")) as ProjectMasterOptions;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return copyInitialOptions();
    throw error;
  }
}

async function saveOptions(options: ProjectMasterOptions) {
  const temporaryPath = `${storagePath}.${randomUUID()}.tmp`;
  await mkdir(storageDirectory, { recursive: true });

  try {
    await writeFile(temporaryPath, JSON.stringify(options, null, 2), "utf8");
    await rename(temporaryPath, storagePath);
  } catch (error) {
    await rm(temporaryPath, { force: true });
    throw error;
  }
}

export async function getDevelopmentProjectMasterOptions(): Promise<ProjectMasterOptions> {
  return readOptions();
}

export async function createDevelopmentProjectMasterOption(
  kind: ProjectMasterOptionKind,
  input: ProjectMasterOptionInput,
): Promise<ProjectMasterOption> {
  const options = await readOptions();
  const option: ProjectMasterOption = {
    id: randomUUID(),
    name: input.name?.trim() ?? "",
    is_active: true,
    ...(kind === "billing-models"
      ? {
          code: input.code?.trim() ?? "",
          requires_hourly_rate: input.requires_hourly_rate ?? false,
        }
      : {}),
  };
  const key = optionKey(kind);
  const updatedOptions = {
    ...options,
    [key]: [...options[key], option],
  } as ProjectMasterOptions;

  await saveOptions(updatedOptions);
  return option;
}

export async function updateDevelopmentProjectMasterOption(
  kind: ProjectMasterOptionKind,
  id: string,
  input: ProjectMasterOptionInput,
): Promise<ProjectMasterOption | null> {
  const options = await readOptions();
  const key = optionKey(kind);
  const existing = options[key].find((option) => option.id === id);
  if (!existing) return null;

  const updatedOption: ProjectMasterOption = {
    ...existing,
    ...(input.name !== undefined ? { name: input.name.trim() } : {}),
    ...(input.code !== undefined ? { code: input.code.trim() } : {}),
    ...(input.is_active !== undefined ? { is_active: input.is_active } : {}),
    ...(input.requires_hourly_rate !== undefined
      ? { requires_hourly_rate: input.requires_hourly_rate }
      : {}),
  };
  const updatedOptions = {
    ...options,
    [key]: options[key].map((option) => option.id === id ? updatedOption : option),
  } as ProjectMasterOptions;

  await saveOptions(updatedOptions);
  return updatedOption;
}

export async function deleteDevelopmentProjectMasterOption(
  kind: ProjectMasterOptionKind,
  id: string,
): Promise<boolean> {
  const options = await readOptions();
  const key = optionKey(kind);
  const remainingOptions = options[key].filter((option) => option.id !== id);
  if (remainingOptions.length === options[key].length) return false;

  await saveOptions({ ...options, [key]: remainingOptions } as ProjectMasterOptions);
  return true;
}
