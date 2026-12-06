import { NextResponse } from "next/server";

import { projectCreationDefaults } from "@/app/data/projectCreationDefaults";
import { getPyApi } from "@/app/lib/api/pythonApi";
import type { ProjectCreationDefaults } from "@/app/type/projectTypes";
import { withProjectWriteAccess } from "@/lib/auth/projectWriteAccess";

const defaultsEndpoint =
  process.env.PYTHON_PROJECT_CREATION_DEFAULTS_ENDPOINT ||
  "projects/create-defaults";

export const GET = withProjectWriteAccess(async (_request, context) => {
  const defaults = await getPyApi<ProjectCreationDefaults>(
    defaultsEndpoint,
    context.accessToken,
  );

  return NextResponse.json(defaults);
}, async () => NextResponse.json(projectCreationDefaults));
