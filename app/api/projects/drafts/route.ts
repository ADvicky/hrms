import { NextResponse, type NextRequest } from "next/server";

import { addDevelopmentProject, updateDevelopmentProject } from "@/app/data/developmentProjects";
import { postPyApi, putPyApi } from "@/app/lib/api/pythonApi";
import type { CreateProjectInput, Project, SaveProjectDraftInput } from "@/app/type/projectTypes";
import { projectDateOrderMessage, projectDatesOutOfOrder } from "@/app/utils/projectDates";
import { isAuthBypassed } from "@/lib/auth/authConfig";
import { withAuthApi } from "@/lib/middleware/withAuthApi";

const projectsEndpoint = process.env.PYTHON_PROJECTS_ENDPOINT || "projects";
const draftsEndpoint = process.env.PYTHON_PROJECT_DRAFTS_ENDPOINT?.trim();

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

const savePythonDraft = withAuthApi((request, { accessToken }) =>
  saveDraft(request, (draft) => {
    if (draftsEndpoint) {
      return postPyApi<Project, SaveProjectDraftInput>(draftsEndpoint, draft, accessToken);
    }

    const { id, project } = draft;
    if (id) {
      return putPyApi<Project, CreateProjectInput>(
        `${projectsEndpoint}/${encodeURIComponent(id)}`,
        project,
        accessToken,
      );
    }
    return postPyApi<Project, CreateProjectInput>(projectsEndpoint, project, accessToken);
  }),
);

export const POST = isAuthBypassed ? saveMockDraft : savePythonDraft;
