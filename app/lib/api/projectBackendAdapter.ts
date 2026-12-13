import "server-only";

import type { CreateProjectInput, Currency, Project, ProjectStatus } from "@/app/type/projectTypes";
import { getPyApi } from "@/app/lib/api/pythonApi";

type NamedOption = { id: string; name: string; is_active: boolean };
type BillingModelOption = NamedOption & { code: string; requires_hourly_rate: boolean };
type DirectoryItem = {
  id: string;
  full_name: string;
  work_email: string;
  job_title: string | null;
  department: string | null;
};

export type ProjectLookups = {
  clients: NamedOption[];
  practices: NamedOption[];
  billingModels: BillingModelOption[];
  employees: DirectoryItem[];
};

export type ProjectFilterOption = { id: string; name: string };

export type BackendProjectInput = {
  name: string;
  project_type: "CLIENT_BILLABLE" | "INTERNAL";
  client_id: string | null;
  practice_id: string | null;
  project_code?: string;
  scope_of_work: string;
  status: string;
  priority: string;
  start_date: string | null;
  target_end_date: string | null;
  billing_model_id: string | null;
  budgeted_hours: number;
  default_rate: number;
  currency: string;
  lead_id: string | null;
  team: { employee_id: string; role_designation: string | null; weekly_capacity_hours: number }[];
  tasks: { title: string; estimated_hours: number; is_billable: boolean }[];
  enforce_task_linkage: boolean;
  require_pm_approval: boolean;
  threshold_alerts_enabled: boolean;
  alert_threshold_percent: number;
  allow_weekend_logging: boolean;
};

export type BackendProjectUpdateInput = Partial<Omit<BackendProjectInput, "tasks">>;

export type BackendProject = Omit<Partial<BackendProjectInput>, "team" | "tasks"> & {
  id: string;
  project_code?: string;
  name: string;
  status: string;
  priority?: string;
  project_type?: string;
  client_name?: string | null;
  practice_name?: string | null;
  lead_name?: string | null;
  team?: { employee_id: string; employee_name?: string; role_designation?: string | null; weekly_capacity_hours?: number }[];
  tasks?: {
    id: string;
    code?: string | null;
    title: string;
    estimated_hours?: number;
    is_billable?: boolean;
    status?: string;
  }[];
  weekly_capacity_total?: number;
  staff_count?: number;
  hours_logged?: number;
  budgeted_hours?: number | null;
  default_rate?: number | null;
  start_date?: string | null;
  target_end_date?: string | null;
  billing_model_name?: string | null;
  enforce_task_linkage?: boolean;
  require_pm_approval?: boolean;
  threshold_alerts_enabled?: boolean;
  allow_weekend_logging?: boolean;
  can_edit?: boolean;
  can_change_status?: boolean;
  can_delete?: boolean;
};

export type BackendProjectPage = {
  items: BackendProject[];
  total: number;
  page: number;
  page_size: number;
  status_counts?: Record<string, number>;
};

const projectCurrencies: readonly Currency[] = ["INR", "USD", "KWD"];

function toProjectCurrency(value: unknown): Currency | undefined {
  const code = typeof value === "string" ? value.trim().toUpperCase() : "";
  return projectCurrencies.find((currency) => currency === code);
}

export const defaultAlertThreshold = 80;

/** Alert threshold as a whole percentage between 1 and 100; falls back to the default. */
export function normalizeAlertThreshold(value: unknown): number {
  const threshold = Number(value);
  if (value === "" || value === null || value === undefined || !Number.isFinite(threshold)) {
    return defaultAlertThreshold;
  }
  return Math.min(100, Math.max(1, Math.round(threshold)));
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function employeeText(value: unknown): string | null {
  if (typeof value === "string" && value.trim()) return value.trim();
  if (isRecord(value) && typeof value.name === "string" && value.name.trim()) {
    return value.name.trim();
  }
  return null;
}

function employeeRecords(payload: unknown): unknown[] {
  if (Array.isArray(payload)) return payload;
  if (!isRecord(payload)) return [];

  for (const key of ["items", "employees", "results", "data"] as const) {
    const value = payload[key];
    if (Array.isArray(value)) return value;
    if (isRecord(value)) {
      const nested = employeeRecords(value);
      if (nested.length) return nested;
    }
  }

  return [];
}

function normalizeEmployee(value: unknown): DirectoryItem | null {
  if (!isRecord(value)) return null;

  const id = value.id ?? value.employee_id;
  const firstName = typeof value.first_name === "string" ? value.first_name.trim() : "";
  const lastName = typeof value.last_name === "string" ? value.last_name.trim() : "";
  const fullName = employeeText(value.full_name) ??
    employeeText(value.name) ??
    [firstName, lastName].filter(Boolean).join(" ");

  if ((typeof id !== "string" && typeof id !== "number") || !fullName) return null;

  return {
    id: String(id),
    full_name: fullName,
    work_email: employeeText(value.work_email) ?? employeeText(value.email) ?? "",
    job_title: employeeText(value.job_title) ?? employeeText(value.designation) ?? employeeText(value.position),
    department: employeeText(value.department) ?? employeeText(value.department_name),
  };
}

export async function getProjectEmployees(accessToken: string): Promise<DirectoryItem[]> {
  const payload = await getPyApi<unknown>("employees", accessToken);
  return employeeRecords(payload)
    .map(normalizeEmployee)
    .filter((employee): employee is DirectoryItem => employee !== null);
}

export async function getProjectPractices(accessToken: string) {
  const practices = await getPyApi<NamedOption[]>("practices", accessToken);
  return practices
    .filter((practice) => practice.is_active)
    .map(({ id, name }) => ({ id, name }));
}

export async function getProjectClients(accessToken: string): Promise<ProjectFilterOption[]> {
  const clients = await getPyApi<NamedOption[]>("clients", accessToken);
  return clients
    .filter((client) => client.is_active)
    .map(({ id, name }) => ({ id, name }));
}

export async function getProjectLookups(accessToken: string): Promise<ProjectLookups> {
  const [clients, practices, billingModels, employees] = await Promise.all([
    getPyApi<NamedOption[]>("clients", accessToken),
    getPyApi<NamedOption[]>("practices", accessToken),
    getPyApi<BillingModelOption[]>("billing-models", accessToken),
    getProjectEmployees(accessToken),
  ]);

  return {
    clients: clients.filter((option) => option.is_active),
    practices: practices.filter((option) => option.is_active),
    billingModels: billingModels.filter((option) => option.is_active),
    employees,
  };
}

function findNamedOption(options: NamedOption[], name: string) {
  const normalized = name.trim().toLocaleLowerCase();
  return options.find((option) => option.name.trim().toLocaleLowerCase() === normalized);
}

function findBillingModel(models: BillingModelOption[], selection: string) {
  const tokens = selection === "time"
    ? ["time", "hour", "t&m"]
    : selection === "fixed"
      ? ["fixed"]
      : ["non", "internal"];

  return models.find((model) => {
    const value = `${model.code} ${model.name}`.toLocaleLowerCase();
    return tokens.some((token) => value.includes(token));
  });
}

function findEmployee(employees: DirectoryItem[], id: string | number, name: string) {
  const idText = String(id);
  const normalizedName = name.trim().toLocaleLowerCase();
  return employees.find((employee) => employee.id === idText) ??
    employees.find((employee) => employee.full_name.trim().toLocaleLowerCase() === normalizedName);
}

const statusToApi: Record<ProjectStatus, string> = {
  Draft: "DRAFT",
  Planning: "PLANNING",
  "In Progress": "IN_PROGRESS",
  "On Track": "ON_TRACK",
  "At Risk": "AT_RISK",
  Completed: "COMPLETED",
};

export function isProjectStatus(value: unknown): value is ProjectStatus {
  return typeof value === "string" && Object.hasOwn(statusToApi, value);
}

/** The backend ProjectStatus value, e.g. "In Progress" → "IN_PROGRESS". */
export function toBackendProjectStatus(status: ProjectStatus): string {
  return statusToApi[status];
}

export function toBackendProjectInput(input: CreateProjectInput, lookups: ProjectLookups): BackendProjectInput {
  const billable = input.billingType !== "Non-Billable";
  const isDraft = input.status === "Draft";
  const client = findNamedOption(lookups.clients, input.client);
  const practice = findNamedOption(lookups.practices, input.domain);
  const billingModel = findBillingModel(
    lookups.billingModels,
    input.commercialBillingModel ?? (billable ? "time" : "non"),
  );
  const lead = findEmployee(lookups.employees, input.managerId ?? "", input.lead);

  if (!isDraft && !client) throw new Error(`Client "${input.client}" was not found in the backend options.`);
  if (input.domain && !practice) throw new Error(`Practice "${input.domain}" was not found in the backend options.`);
  if (!isDraft && !billingModel) throw new Error("The selected billing model was not found in the backend options.");
  if (!lead) throw new Error(`Project lead "${input.lead}" was not found in the employee directory.`);

  const team = (input.teamMembers ?? []).map((member) => {
    const employee = findEmployee(lookups.employees, member.id, member.name);
    if (!employee) throw new Error(`Team member "${member.name}" was not found in the employee directory.`);
    return {
      employee_id: employee.id,
      role_designation: member.role || member.designation || null,
      weekly_capacity_hours: Number(member.hours) || 0,
    };
  });

  return {
    name: input.name,
    ...(input.code?.trim() ? { project_code: input.code.trim() } : {}),
    project_type: billable ? "CLIENT_BILLABLE" : "INTERNAL",
    client_id: client?.id ?? null,
    practice_id: practice?.id ?? null,
    scope_of_work: input.description,
    status: statusToApi[input.status],
    priority: (input.priority ?? "Medium").toUpperCase(),
    start_date: input.startDate || null,
    target_end_date: input.dueDate || null,
    billing_model_id: billingModel?.id ?? null,
    budgeted_hours: input.budgetHours,
    default_rate: input.billingRate ?? 0,
    currency: input.currency ?? "USD",
    lead_id: lead.id,
    team,
    tasks: (input.workPackages ?? []).filter((task) => task.name.trim()).map((task) => ({
      title: task.name.trim(),
      estimated_hours: Number(task.hours ?? task.estimatedHours) || 0,
      is_billable: task.billable ?? task.billing === "Billable",
    })),
    enforce_task_linkage: input.enforceTask ?? input.governance?.taskLinkage ?? false,
    require_pm_approval: input.requirePM ?? input.governance?.pmApproval ?? false,
    threshold_alerts_enabled: input.proactive ?? input.governance?.budgetAlert ?? false,
    alert_threshold_percent: normalizeAlertThreshold(input.alertThreshold),
    allow_weekend_logging: input.allowWeekend ?? input.governance?.weekendLogging ?? false,
  };
}

export function toBackendProjectUpdateInput(
  input: CreateProjectInput,
  lookups: ProjectLookups,
): BackendProjectUpdateInput {
  const { tasks, ...updateInput } = toBackendProjectInput(input, lookups);
  void tasks;
  return updateInput;
}

function comparableProjectValue(key: string, value: unknown): unknown {
  if (value === undefined || value === null) return null;

  if (key === "team" && Array.isArray(value)) {
    return value
      .map((member) => {
        const teamMember = member as {
          employee_id: string;
          role_designation?: string | null;
          weekly_capacity_hours?: number | string | null;
        };
        return {
          employee_id: teamMember.employee_id,
          role_designation: teamMember.role_designation ?? null,
          weekly_capacity_hours: Number(teamMember.weekly_capacity_hours) || 0,
        };
      })
      .sort((left, right) => left.employee_id.localeCompare(right.employee_id));
  }

  if (["budgeted_hours", "default_rate", "alert_threshold_percent"].includes(key)) {
    const numericValue = Number(value);
    return Number.isFinite(numericValue) ? numericValue : value;
  }

  return value;
}

export function diffBackendProjectUpdate(
  current: BackendProject,
  desired: BackendProjectUpdateInput,
): BackendProjectUpdateInput {
  const currentRecord = current as Record<string, unknown>;
  const desiredRecord = desired as Record<string, unknown>;
  const changedFields: Record<string, unknown> = {};

  for (const [key, desiredValue] of Object.entries(desiredRecord)) {
    if (
      JSON.stringify(comparableProjectValue(key, currentRecord[key])) !==
      JSON.stringify(comparableProjectValue(key, desiredValue))
    ) {
      changedFields[key] = desiredValue;
    }
  }

  return changedFields as BackendProjectUpdateInput;
}

function projectStatus(status: string): ProjectStatus {
  const statuses: Record<string, ProjectStatus> = {
    DRAFT: "Draft",
    PLANNING: "Planning",
    IN_PROGRESS: "In Progress",
    ON_TRACK: "On Track",
    AT_RISK: "At Risk",
    COMPLETED: "Completed",
  };
  return statuses[status] ?? "Planning";
}

export function fromBackendProject(project: BackendProject): Project {
  const isInternal = project.project_type === "INTERNAL";
  const workPackages = (project.tasks ?? []).map((task) => {
    const taskCode = task.code?.trim();
    const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    const isIdentifier = uuidPattern.test(taskCode ?? "") || Boolean(
      taskCode?.startsWith("TSK-") && uuidPattern.test(taskCode.slice(4)),
    ) || Boolean(uuidPattern.test(task.id) && (taskCode === task.id || taskCode === `TSK-${task.id}`));
    return {
      id: task.id,
      taskCode: taskCode && !isIdentifier ? taskCode : undefined,
      name: task.title,
      estimatedHours: task.estimated_hours ?? 0,
      hours: task.estimated_hours ?? 0,
      billable: task.is_billable ?? !isInternal,
      status: task.status,
      billing: task.is_billable === false || isInternal ? "Internal" as const : "Billable" as const,
    };
  });
  const teamMembers = (project.team ?? []).map((member) => ({
    id: member.employee_id,
    name: member.employee_name ?? member.employee_id,
    designation: member.role_designation ?? "Team Member",
    role: member.role_designation ?? "Team Member",
    hours: member.weekly_capacity_hours ?? 0,
    weeklyHours: member.weekly_capacity_hours ?? 0,
  }));
  const billingName = project.billing_model_name?.toLocaleLowerCase() ?? "";
  const commercialBillingModel = billingName.includes("fixed") ? "fixed" : isInternal ? "non" : "time";

  return {
    id: project.id,
    code: project.project_code,
    name: project.name,
    client: project.client_name ?? "Internal",
    description: project.scope_of_work ?? "",
    domain: project.practice_name ?? "General",
    lead: project.lead_name ?? "",
    staff: project.staff_count ?? teamMembers.length,
    weeklyHours: project.weekly_capacity_total ?? teamMembers.reduce((sum, member) => sum + member.weeklyHours, 0),
    loggedHours: project.hours_logged ?? 0,
    budgetHours: project.budgeted_hours ?? 0,
    status: projectStatus(project.status),
    priority: project.priority ? project.priority.charAt(0) + project.priority.slice(1).toLocaleLowerCase() as Project["priority"] : undefined,
    dueDate: project.target_end_date ?? "",
    startDate: project.start_date ?? undefined,
    managerId: project.lead_id ?? undefined,
    billingType: isInternal ? "Non-Billable" : "Billable",
    billingRate: project.default_rate ?? undefined,
    currency: toProjectCurrency(project.currency),
    commercialBillingModel,
    workPackages,
    teamMembers,
    enforceTask: project.enforce_task_linkage,
    requirePM: project.require_pm_approval,
    proactive: project.threshold_alerts_enabled,
    alertThreshold: normalizeAlertThreshold(project.alert_threshold_percent),
    allowWeekend: project.allow_weekend_logging,
    governance: {
      taskLinkage: project.enforce_task_linkage ?? false,
      pmApproval: project.require_pm_approval ?? false,
      budgetAlert: project.threshold_alerts_enabled ?? false,
      weekendLogging: project.allow_weekend_logging ?? false,
    },
    // The backend defaults each flag to false, so a missing flag means "not allowed".
    ...([project.can_edit, project.can_change_status, project.can_delete].some(flag => typeof flag === "boolean")
      ? {
          permissions: {
            canEdit: project.can_edit === true,
            canChangeStatus: project.can_change_status === true,
            canDelete: project.can_delete === true,
          },
        }
      : {}),
  };
}

export type BackendProjectTask = NonNullable<BackendProject["tasks"]>[number];
