"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
  type QueryClient,
} from "@tanstack/react-query";

import {
  getProjectById,
  getProjects,
  getProjectStaff,
  createProject,
  deleteProject,
  saveProjectDraft,
  updateProject,
} from "@/app/services/projectApi";
import type { CreateProjectInput, Project } from "@/app/type/projectTypes";
import { useSession } from "next-auth/react";

// Query key
export const projectKeys = {
  all: ["projects"] as const,
  viewer: (userId?: string) => ["projects", userId] as const,
  detail: (userId: string | undefined, projectId: string) => ["project", userId, projectId] as const,
};

function syncSavedProject(queryClient: QueryClient, savedProject: Project, userId?: string) {
  queryClient.setQueryData<Project[]>(projectKeys.viewer(userId), (projects) => {
    if (!projects) return projects;

    return projects.some(({ id }) => id === savedProject.id)
      ? projects.map((project) => project.id === savedProject.id ? savedProject : project)
      : [savedProject, ...projects];
  });
  return queryClient.invalidateQueries({ queryKey: projectKeys.all });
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

export function useProjectById(projectId: string, enabled = true) {
  const { data: session, status } = useSession();
  return useQuery({
    queryKey: projectKeys.detail(session?.user?.id, projectId),
    queryFn: () => getProjectById(projectId),
    enabled: status === "authenticated" && enabled,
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
      await queryClient.invalidateQueries({
        queryKey: projectKeys.all,
      });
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

export function useDeleteProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteProject,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: projectKeys.all });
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
