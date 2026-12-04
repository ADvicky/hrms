"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
  type QueryClient,
} from "@tanstack/react-query";

import {
  getProjects,
  createProject,
  saveProjectDraft,
  updateProject,
} from "@/app/services/projectApi";
import type { CreateProjectInput, Project } from "@/app/type/projectTypes";

// Query key
export const projectKeys = {
  all: ["projects"] as const,
};

function syncSavedProject(queryClient: QueryClient, savedProject: Project) {
  queryClient.setQueryData<Project[]>(projectKeys.all, (projects) => {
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
  return useQuery({
    queryKey: projectKeys.all,
    queryFn: getProjects,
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

  return useMutation({
    mutationFn: ({
      id,
      project,
    }: {
      id: string;
      project: CreateProjectInput;
    }) => updateProject(id, project),
    onSuccess: (updatedProject) => syncSavedProject(queryClient, updatedProject),
  });
}

export function useSaveProjectDraft() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saveProjectDraft,
    onSuccess: (savedDraft) => syncSavedProject(queryClient, savedDraft),
  });
}
