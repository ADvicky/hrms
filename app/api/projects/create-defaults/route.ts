import { connection, NextResponse } from "next/server";

import { projectCreationDefaults } from "@/app/data/projectCreationDefaults";
import { getPyApi } from "@/app/lib/api/pythonApi";
import type { ProjectCreationDefaults } from "@/app/type/projectTypes";
import { isAuthBypassed } from "@/lib/auth/authConfig";
import { withAuthApi } from "@/lib/middleware/withAuthApi";

const defaultsEndpoint =
  process.env.PYTHON_PROJECT_CREATION_DEFAULTS_ENDPOINT ||
  "projects/create-defaults";

const getPythonDefaults = withAuthApi(async (_request, context) => {
  const defaults = await getPyApi<ProjectCreationDefaults>(
    defaultsEndpoint,
    context.accessToken,
  );

  return NextResponse.json(defaults);
});

export const GET = isAuthBypassed
  ? async () => {
      await connection();
      return NextResponse.json(projectCreationDefaults);
    }
  : getPythonDefaults;
