"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type {
  Project,
  ProjectCreationDefaults,
  ProjectFormDraft,
} from "@/app/type/projectTypes";

type ProjectStore = {
  createdProjects: Project[];
  projectToEdit: Project | null;
  creationDefaults: ProjectCreationDefaults | null;
  projectFormDraft: ProjectFormDraft | null;
  addCreatedProject: (project: Project) => void;
  updateCreatedProject: (project: Project) => void;
  setProjectToEdit: (project: Project | null) => void;
  clearProjectToEdit: () => void;
  setCreationDefaults: (defaults: ProjectCreationDefaults) => void;
  setProjectFormDraft: (draft: ProjectFormDraft) => void;
  clearProjectFormDraft: () => void;
};

export const useProjectStore = create<ProjectStore>()(
  persist(
    (set) => ({
      createdProjects: [],
      projectToEdit: null,
      creationDefaults: null,
      projectFormDraft: null,
      addCreatedProject: (project) =>
        set((state) =>
          state.createdProjects.some(({ id }) => id === project.id)
            ? state
            : { createdProjects: [project, ...state.createdProjects] },
        ),
      updateCreatedProject: (project) =>
        set((state) => ({
          createdProjects: state.createdProjects.map((createdProject) =>
            createdProject.id === project.id ? project : createdProject,
          ),
        })),
      setProjectToEdit: (project) => set({ projectToEdit: project }),
      clearProjectToEdit: () => set({ projectToEdit: null }),
      setCreationDefaults: (defaults) => set({ creationDefaults: defaults }),
      setProjectFormDraft: (draft) => set({ projectFormDraft: draft }),
      clearProjectFormDraft: () => set({ projectFormDraft: null }),
    }),
    {
      name: "hrms-project-management",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (state) => ({
        createdProjects: state.createdProjects,
        projectToEdit: state.projectToEdit,
        projectFormDraft: state.projectFormDraft,
      }),
    },
  ),
);
