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
import type { CreateProjectInput, Project } from "@/app/type/projectTypes";
import { projectDatesOutOfOrder } from "@/app/utils/projectDates";

const storageDirectory = join(process.cwd(), ".development-data", "projects");

interface StoredProject {
  project: Project;
  createdAt: number;
}

function projectFilePath(projectId: string) {
  const hash = createHash("sha256").update(projectId).digest("hex");
  return join(storageDirectory, `${hash}.json`);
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

export async function getDevelopmentProjects(): Promise<Project[]> {
  let files: string[];
  try {
    files = await readdir(storageDirectory);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [...initialProjects];
    throw error;
  }

  const storedProjects = (await Promise.all(
    files
      .filter((file) => /^[\da-f]{64}\.json$/.test(file))
      .map((file) => readStoredProject(join(storageDirectory, file))),
  )).filter((entry) => entry !== null);
  const projectsById = new Map(storedProjects.map((entry) => [entry.project.id, entry]));
  const seededProjects = initialProjects.map((project) => {
    const savedProject = projectsById.get(project.id)?.project;
    projectsById.delete(project.id);
    return savedProject ?? project;
  });
  const newProjects = [...projectsById.values()]
    .sort((a, b) => b.createdAt - a.createdAt)
    .map(({ project }) => project);

  return [...newProjects, ...seededProjects];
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
