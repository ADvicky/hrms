import { NextResponse, type NextRequest } from "next/server";

import { addDevelopmentProject, updateDevelopmentProject } from "@/app/data/developmentProjects";
import { getPyApi, patchPyApi, postPyApi } from "@/app/lib/api/pythonApi";
import {
  diffBackendProjectUpdate,
  fromBackendProject,
  getProjectLookups,
  toBackendProjectInput,
  toBackendProjectUpdateInput,
  type BackendProject,
} from "@/app/lib/api/projectBackendAdapter";
import type { Project, SaveProjectDraftInput } from "@/app/type/projectTypes";
import { projectDateOrderMessage, projectDatesOutOfOrder } from "@/app/utils/projectDates";
import { withProjectWriteAccess } from "@/lib/auth/projectWriteAccess";

const projectsEndpoint = process.env.PYTHON_PROJECTS_ENDPOINT || "projects";

async function saveDraft(
  request: NextRequest,
  persistDraft: (draft: SaveProjectDraftInput) => Promise<Project | null>,
) {
  const input = (await request.json().catch(() => null)) as SaveProjectDraftInput | null;
  if (
    !input?.project || typeof input.project !== "object" ||
    Array.isArray(input.project) ||
    (input.id !== undefined && (typeof input.id !== "string" || !input.id.trim()))
  ) {
    return NextResponse.json({ message: "Invalid project draft request" }, { status: 400 });
  }

  const { id, project } = input;
  const requiredFields = [project.name, project.client, project.lead, project.dueDate];
  if (
    requiredFields.some((value) => typeof value !== "string" || !value.trim()) ||
    typeof project.description !== "string" || typeof project.domain !== "string" ||
    ![project.staff, project.weeklyHours, project.budgetHours].every(Number.isFinite)
  ) {
    return NextResponse.json({ message: "Please fill all required fields" }, { status: 400 });
  }

  if (projectDatesOutOfOrder(project.startDate, project.dueDate)) {
    return NextResponse.json({ message: projectDateOrderMessage }, { status: 400 });
  }

  const saved = await persistDraft({ id, project: { ...project, status: "Draft" } });
  if (!saved) {
    return NextResponse.json({ message: projectDateOrderMessage }, { status: 400 });
  }

  return NextResponse.json(saved, { status: id ? 200 : 201 });
}

const saveMockDraft = (request: NextRequest) =>
  saveDraft(request, ({ id, project }) =>
    id ? updateDevelopmentProject(id, project) : addDevelopmentProject(project),
  );

export const POST = withProjectWriteAccess((request, { accessToken }) =>
  saveDraft(request, (draft) => {
    const { id, project } = draft;
    return getProjectLookups(accessToken).then((lookups) => {
      if (id) {
        return getPyApi<BackendProject>(
          `${projectsEndpoint}/${encodeURIComponent(id)}`,
          accessToken,
        ).then(async (currentProject) => {
          const desiredInput = toBackendProjectUpdateInput(project, lookups);
          const apiInput = diffBackendProjectUpdate(currentProject, desiredInput);
          if (Object.keys(apiInput).length === 0) return fromBackendProject(currentProject);

          const updatedProject = await patchPyApi<BackendProject, typeof apiInput>(
            `${projectsEndpoint}/${encodeURIComponent(id)}`,
            apiInput,
            accessToken,
          );
          return fromBackendProject(updatedProject);
        });
      }

      const apiInput = toBackendProjectInput(project, lookups);
      return postPyApi<BackendProject, typeof apiInput>(
        projectsEndpoint,
        apiInput,
        accessToken,
      ).then(fromBackendProject);
    });
  }), saveMockDraft,
);
