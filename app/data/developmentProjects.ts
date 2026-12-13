import "server-only";

import { createHash, randomUUID } from "node:crypto";
import {
  mkdir,
  readFile,
  readdir,
  rename,
  rm,
  writeFile,
} from "node:fs/promises";
import { join } from "node:path";
import { initialProjects } from "@/app/data/projectData";
import type {
  CreateProjectInput,
  Project,
  ProjectSummary,
  ProjectTaskInput,
  ProjectTaskUpdateInput,
  WorkPackage,
} from "@/app/type/projectTypes";
import { projectDatesOutOfOrder } from "@/app/utils/projectDates";
import { canViewDemoProject } from "@/lib/auth/demoAccounts";

const storageDirectory = join(process.cwd(), ".development-data", "projects");
const deletedProjectIdsPath = join(storageDirectory, "_deleted-projects.json");

interface StoredProject {
  project: Project;
  createdAt: number;
}

function projectFilePath(projectId: string) {
  const hash = createHash("sha256").update(projectId).digest("hex");
  return join(storageDirectory, `${hash}.json`);
}

async function getDeletedProjectIds(): Promise<Set<string>> {
  try {
    const ids = JSON.parse(await readFile(deletedProjectIdsPath, "utf8")) as unknown;
    return new Set(Array.isArray(ids) ? ids.filter((id): id is string => typeof id === "string") : []);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return new Set();
    throw error;
  }
}

async function saveDeletedProjectIds(ids: Set<string>) {
  const temporaryPath = `${deletedProjectIdsPath}.${randomUUID()}.tmp`;
  await mkdir(storageDirectory, { recursive: true });

  try {
    await writeFile(temporaryPath, JSON.stringify([...ids]));
    await rename(temporaryPath, deletedProjectIdsPath);
  } catch (error) {
    await rm(temporaryPath, { force: true });
    throw error;
  }
}

async function readStoredProject(filePath: string): Promise<StoredProject | null> {
  try {
    return JSON.parse(await readFile(filePath, "utf8")) as StoredProject;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

async function saveStoredProject(project: Project, createdAt: number) {
  const filePath = projectFilePath(project.id);
  const temporaryPath = `${filePath}.${randomUUID()}.tmp`;
  await mkdir(storageDirectory, { recursive: true });

  try {
    await writeFile(temporaryPath, JSON.stringify({ project, createdAt }));
    await rename(temporaryPath, filePath);
  } catch (error) {
    await rm(temporaryPath, { force: true });
    throw error;
  }
}

async function getDevelopmentProject(projectId: string) {
  const stored = await readStoredProject(projectFilePath(projectId));
  const project = stored?.project ?? initialProjects.find(({ id }) => id === projectId);
  return project ? { project, createdAt: stored?.createdAt ?? Date.now() } : null;
}

export async function getDevelopmentProjectById(projectId: string): Promise<Project | null> {
  const existing = await getDevelopmentProject(projectId);
  return existing?.project ?? null;
}

export async function getDevelopmentProjectByIdForUser(
  projectId: string,
  userId: string,
): Promise<Project | null> {
  const project = await getDevelopmentProjectById(projectId);
  return project && canViewDemoProject(userId, project) ? project : null;
}

export async function addDevelopmentProjectTask(
  projectId: string,
  input: ProjectTaskInput,
): Promise<WorkPackage | null> {
  const existing = await getDevelopmentProject(projectId);
  if (!existing) return null;

  const tasks = existing.project.workPackages ?? [];
  const usedCodes = new Set(tasks.map((task) => task.taskCode));
  let taskNumber = 101;
  while (usedCodes.has(`TSK-${taskNumber}`)) taskNumber += 1;

  const task: WorkPackage = {
    id: randomUUID(),
    taskCode: `TSK-${taskNumber}`,
    name: input.title,
    estimatedHours: input.estimated_hours,
    hours: input.estimated_hours,
    billable: input.is_billable,
    billing: input.is_billable ? "Billable" : "Internal",
    status: "NOT_STARTED",
  };

  await saveStoredProject(
    { ...existing.project, workPackages: [...tasks, task] },
    existing.createdAt,
  );
  return task;
}

export async function updateDevelopmentProjectTask(
  projectId: string,
  taskId: string,
  input: ProjectTaskUpdateInput,
): Promise<WorkPackage | null> {
  const existing = await getDevelopmentProject(projectId);
  if (!existing) return null;

  const tasks = existing.project.workPackages ?? [];
  const taskIndex = tasks.findIndex((task) => task.id === taskId);
  if (taskIndex < 0) return null;

  const currentTask = tasks[taskIndex];
  const updatedTask: WorkPackage = {
    ...currentTask,
    ...(input.title !== undefined ? { name: input.title } : {}),
    ...(input.estimated_hours !== undefined
      ? { estimatedHours: input.estimated_hours, hours: input.estimated_hours }
      : {}),
    ...(input.is_billable !== undefined
      ? {
          billable: input.is_billable,
          billing: input.is_billable ? "Billable" : "Internal",
        }
      : {}),
    ...(input.status !== undefined ? { status: input.status } : {}),
  };

  const updatedTasks = [...tasks];
  updatedTasks[taskIndex] = updatedTask;
  await saveStoredProject(
    { ...existing.project, workPackages: updatedTasks },
    existing.createdAt,
  );
  return updatedTask;
}

export async function deleteDevelopmentProjectTask(
  projectId: string,
  taskId: string,
): Promise<boolean> {
  const existing = await getDevelopmentProject(projectId);
  if (!existing) return false;

  const tasks = existing.project.workPackages ?? [];
  const updatedTasks = tasks.filter((task) => task.id !== taskId);
  if (updatedTasks.length === tasks.length) return false;

  await saveStoredProject(
    { ...existing.project, workPackages: updatedTasks },
    existing.createdAt,
  );
  return true;
}

export async function getDevelopmentProjects(): Promise<Project[]> {
  const deletedProjectIds = await getDeletedProjectIds();
  let files: string[];
  try {
    files = await readdir(storageDirectory);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return initialProjects.filter(({ id }) => !deletedProjectIds.has(id));
    }
    throw error;
  }

  const storedProjects = (await Promise.all(
    files
      .filter((file) => /^[\da-f]{64}\.json$/.test(file))
      .map((file) => readStoredProject(join(storageDirectory, file))),
  )).filter((entry) => entry !== null);
  const projectsById = new Map(storedProjects.map((entry) => [entry.project.id, entry]));
  const seededProjects = initialProjects.filter(({ id }) => !deletedProjectIds.has(id)).map((project) => {
    const savedProject = projectsById.get(project.id)?.project;
    projectsById.delete(project.id);
    return savedProject ?? project;
  });
  const newProjects = [...projectsById.values()]
    .sort((a, b) => b.createdAt - a.createdAt)
    .map(({ project }) => project);

  return [...newProjects, ...seededProjects];
}

export async function getDevelopmentProjectsForUser(userId: string): Promise<Project[]> {
  const projects = await getDevelopmentProjects();
  return projects.filter((project) => canViewDemoProject(userId, project));
}

export async function getDevelopmentProjectSummary(userId: string): Promise<ProjectSummary> {
  const projects = await getDevelopmentProjectsForUser(userId);
  const activeProjects = projects.filter(
    (project) => project.status !== "Draft" && project.status !== "Completed",
  );
  const onTrack = activeProjects.filter((project) => project.status === "On Track").length;
  const atRisk = activeProjects.filter((project) => project.status === "At Risk").length;
  const planning = activeProjects.filter((project) => project.status === "Planning").length;
  const hoursLogged = projects.reduce((total, project) => total + (project.loggedHours ?? 0), 0);
  const hoursBudget = projects.reduce((total, project) => total + (project.budgetHours ?? 0), 0);
  const weeklyCapacity = activeProjects.reduce((total, project) => total + (project.weeklyHours ?? 0), 0);
  const assignedPeople = new Set(
    activeProjects.flatMap((project) => {
      if (project.teamMembers?.length) {
        return project.teamMembers.map((member) => String(member.id || member.name));
      }
      return Array.from(
        { length: Math.max(0, project.staff ?? 0) },
        (_, index) => `${project.id}-staff-${index}`,
      );
    }),
  ).size;

  return {
    active_projects: activeProjects.length,
    org_active_projects: activeProjects.length,
    assigned_people: assignedPeople,
    team_utilization_percent: assignedPeople > 0
      ? (weeklyCapacity / (assignedPeople * 40)) * 100
      : 0,
    utilization_target_percent: 80,
    hours_logged: hoursLogged,
    hours_budget: hoursBudget,
    burned_percent: hoursBudget > 0 ? (hoursLogged / hoursBudget) * 100 : 0,
    on_schedule_percent: activeProjects.length > 0
      ? ((activeProjects.length - atRisk) / activeProjects.length) * 100
      : 0,
    on_track: onTrack,
    at_risk: atRisk,
    planning,
  };
}

export async function deleteDevelopmentProject(projectId: string): Promise<boolean> {
  const storedProject = await readStoredProject(projectFilePath(projectId));
  const isSeedProject = initialProjects.some(({ id }) => id === projectId);
  if (!storedProject && !isSeedProject) return false;

  await rm(projectFilePath(projectId), { force: true });

  if (isSeedProject) {
    const deletedProjectIds = await getDeletedProjectIds();
    deletedProjectIds.add(projectId);
    await saveDeletedProjectIds(deletedProjectIds);
  }

  return true;
}

export async function addDevelopmentProject(
  input: CreateProjectInput,
): Promise<Project> {
  const project: Project = {
    ...input,
    id: `PRJ-${randomUUID()}`,
    loggedHours: 0,
  };
  await saveStoredProject(project, Date.now());
  return project;
}

/** Change only the status of a demo project, as PATCH /projects/{id}/status does. */
export async function setDevelopmentProjectStatus(
  projectId: string,
  status: Project["status"],
): Promise<Project | null> {
  const existing = await getDevelopmentProject(projectId);
  if (!existing) return null;
  const project: Project = { ...existing.project, status };
  await saveStoredProject(project, existing.createdAt);
  return project;
}

/** Preview of the next PRJ-YYYY-NNN code among the demo projects, like GET /projects/next-code. */
export async function getDevelopmentNextProjectCode(): Promise<string> {
  const prefix = `PRJ-${new Date().getFullYear()}-`;
  const highest = (await getDevelopmentProjects()).reduce((max, project) => {
    const code = project.code?.trim().toUpperCase() ?? "";
    const serial = code.startsWith(prefix) ? Number.parseInt(code.slice(prefix.length), 10) : Number.NaN;
    return Number.isFinite(serial) ? Math.max(max, serial) : max;
  }, 0);
  return `${prefix}${String(highest + 1).padStart(3, "0")}`;
}

export async function updateDevelopmentProject(
  projectId: string,
  input: CreateProjectInput,
): Promise<Project | null> {
  const storedProject = await readStoredProject(projectFilePath(projectId));
  const existingProject =
    storedProject?.project ?? initialProjects.find(({ id }) => id === projectId);
  const project: Project = {
    ...existingProject,
    ...input,
    id: projectId,
    loggedHours: existingProject?.loggedHours ?? 0,
  };
  if (projectDatesOutOfOrder(project.startDate, project.dueDate)) return null;

  await saveStoredProject(project, storedProject?.createdAt ?? Date.now());
  return project;
}
