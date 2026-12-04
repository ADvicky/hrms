"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  getProjects,
  createProject,
  updateProject,
} from "@/app/services/projectApi";
import type { CreateProjectInput } from "@/app/type/projectTypes";

// Query key
export const projectKeys = {
  all: ["projects"] as const,
};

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
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: projectKeys.all,
      });
    },
  });
}
