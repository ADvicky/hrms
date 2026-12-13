"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
  type QueryClient,
} from "@tanstack/react-query";

import {
  getProjectById,
  getProjectPage,
  getProjectSummary,
  getProjects,
  getProjectStaff,
  createProject,
  addProjectTask,
  deleteProject,
  deleteProjectTask,
  getNextProjectCode,
  getProjectTasks,
  saveProjectDraft,
  updateProject,
  updateProjectStatus,
  updateProjectTask,
} from "@/app/services/projectApi";
import type {
  CreateProjectInput,
  Project,
  ProjectTaskInput,
  ProjectTaskUpdateInput,
} from "@/app/type/projectTypes";
import type { ProjectPageQuery } from "@/app/services/projectApi";
import { useSession } from "next-auth/react";

// Query key
export const projectKeys = {
  all: ["projects"] as const,
  viewer: (userId?: string) => ["projects", userId] as const,
  summary: (userId?: string) => ["project-summary", userId] as const,
  detail: (userId: string | undefined, projectId: string) => ["project", userId, projectId] as const,
};

function syncSavedProject(queryClient: QueryClient, savedProject: Project, userId?: string) {
  queryClient.setQueryData<Project[]>(projectKeys.viewer(userId), (projects) => {
    if (!projects) return projects;

    return projects.some(({ id }) => id === savedProject.id)
      ? projects.map((project) => project.id === savedProject.id ? savedProject : project)
      : [savedProject, ...projects];
  });
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: projectKeys.all }),
    queryClient.invalidateQueries({ queryKey: ["project-summary"] }),
  ]);
}

// ======================================
// GET Projects
// ======================================

export function useProjects() {
  const { data: session, status } = useSession();
  return useQuery({
    queryKey: projectKeys.viewer(session?.user?.id),
    queryFn: getProjects,
    enabled: status !== "loading",
  });
}

export function useProjectPage(query: ProjectPageQuery) {
  const { data: session, status } = useSession();
  return useQuery({
    queryKey: [
      ...projectKeys.viewer(session?.user?.id),
      "page",
      query.page,
      query.pageSize,
      query.search ?? "",
      query.status ?? "",
      query.domain ?? "",
      query.clientName ?? "",
      query.sort ?? "",
      query.order ?? "",
    ],
    queryFn: () => getProjectPage(query),
    placeholderData: (previousPage) => previousPage,
    enabled: status !== "loading",
  });
}

export function useProjectSummary() {
  const { data: session, status } = useSession();
  return useQuery({
    queryKey: projectKeys.summary(session?.user?.id),
    queryFn: getProjectSummary,
    enabled: status !== "loading",
  });
}

export function useProjectById(projectId: string, enabled = true) {
  const { data: session, status } = useSession();
  return useQuery({
    queryKey: projectKeys.detail(session?.user?.id, projectId),
    queryFn: () => getProjectById(projectId),
    enabled: status === "authenticated" && enabled,
    staleTime: 0,
    refetchOnMount: "always",
  });
}

export function useProjectStaff() {
  const { data: session, status } = useSession();
  return useQuery({
    queryKey: ["project-staff", session?.user?.id],
    queryFn: getProjectStaff,
    enabled: status === "authenticated",
  });
}

// ======================================
// POST Project
// ======================================

export function useCreateProject() {

  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createProject,

    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: projectKeys.all }),
        queryClient.invalidateQueries({ queryKey: ["project-summary"] }),
      ]);
    },
  });
}

export function useUpdateProject() {
  const queryClient = useQueryClient();
  const { data: session } = useSession();

  return useMutation({
    mutationFn: ({
      id,
      project,
    }: {
      id: string;
      project: CreateProjectInput;
    }) => updateProject(id, project),
    onSuccess: (updatedProject) => syncSavedProject(queryClient, updatedProject, session?.user?.id),
  });
}

export function useUpdateProjectStatus() {
  const queryClient = useQueryClient();
  const { data: session } = useSession();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: Project["status"] }) =>
      updateProjectStatus(id, status),
    onSuccess: (updatedProject) => syncSavedProject(queryClient, updatedProject, session?.user?.id),
  });
}

/** The backend's preview of the next project code; only fetched while creating a project. */
export function useNextProjectCode(enabled: boolean) {
  const { data: session, status } = useSession();
  return useQuery({
    queryKey: ["project-next-code", session?.user?.id],
    queryFn: getNextProjectCode,
    enabled: status === "authenticated" && enabled,
    staleTime: 0,
    retry: false,
  });
}

export function useProjectTasks(projectId: string, enabled = true) {
  const { data: session, status } = useSession();
  return useQuery({
    queryKey: [...projectKeys.detail(session?.user?.id, projectId), "tasks"],
    queryFn: () => getProjectTasks(projectId),
    enabled: status === "authenticated" && enabled && Boolean(projectId),
  });
}

function invalidateProjectTaskQueries(
  queryClient: QueryClient,
  userId: string | undefined,
  projectId: string,
) {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: projectKeys.all }),
    queryClient.invalidateQueries({ queryKey: projectKeys.detail(userId, projectId) }),
  ]);
}

export function useAddProjectTask() {
  const queryClient = useQueryClient();
  const { data: session } = useSession();

  return useMutation({
    mutationFn: ({ projectId, task }: { projectId: string; task: ProjectTaskInput }) =>
      addProjectTask(projectId, task),
    onSuccess: (_task, { projectId }) =>
      invalidateProjectTaskQueries(queryClient, session?.user?.id, projectId),
  });
}

export function useUpdateProjectTask() {
  const queryClient = useQueryClient();
  const { data: session } = useSession();

  return useMutation({
    mutationFn: ({
      projectId,
      taskId,
      task,
    }: {
      projectId: string;
      taskId: string;
      task: ProjectTaskUpdateInput;
    }) => updateProjectTask(projectId, taskId, task),
    onSuccess: (_task, { projectId }) =>
      invalidateProjectTaskQueries(queryClient, session?.user?.id, projectId),
  });
}

export function useDeleteProjectTask() {
  const queryClient = useQueryClient();
  const { data: session } = useSession();

  return useMutation({
    mutationFn: ({ projectId, taskId }: { projectId: string; taskId: string }) =>
      deleteProjectTask(projectId, taskId),
    onSuccess: (_result, { projectId }) =>
      invalidateProjectTaskQueries(queryClient, session?.user?.id, projectId),
  });
}

export function useDeleteProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteProject,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: projectKeys.all }),
        queryClient.invalidateQueries({ queryKey: ["project-summary"] }),
      ]);
    },
  });
}

export function useSaveProjectDraft() {
  const queryClient = useQueryClient();
  const { data: session } = useSession();

  return useMutation({
    mutationFn: saveProjectDraft,
    onSuccess: (savedDraft) => syncSavedProject(queryClient, savedDraft, session?.user?.id),
  });
}
