# Backend integration for projects and timesheets

The browser calls Next.js at `/api/projects` and `/api/timesheets/activity`. Next.js looks up the signed-in user's session and can forward the user's access token to your Python API. Keep those browser URLs so the existing forms, query refreshes, and toasts continue to work.

Project endpoints already forward to Python. Timesheets currently read and write the development file store and return HTTP 503 outside demo mode. Configure the project routes first, then add the timesheet adapter in section 4.

## 1. Configure the Python API

Put these settings in `.env.local` for local development or in the Next.js server's environment for deployment. Replace the example origin, path, and secret with your own values.

```dotenv
DEV_AUTH_BYPASS=false
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=replace-with-a-generated-secret

PYTHON_API_BASE_URL=http://localhost:8000
PYTHON_API_DEFAULT_URL=/api/v1/

# Optional overrides for the existing routes
PYTHON_REFRESH_ENDPOINT=auth/refresh
PYTHON_PROJECTS_ENDPOINT=projects
PYTHON_PROJECT_CREATION_DEFAULTS_ENDPOINT=projects/create-defaults
# PYTHON_PROJECT_DRAFTS_ENDPOINT=projects/drafts
```

Set `NEXTAUTH_URL` to the deployed frontend origin in production. The server joins the two Python URL variables directly. With the example above, project requests go to `http://localhost:8000/api/v1/projects`. If the two services run in separate containers, use a Python origin reachable from the Next.js container. Use relative paths such as `projects` for endpoint overrides. Restart Next.js after changing the environment. Keep the Python settings and NextAuth secret on the server. Configure the URL variables before running a production build.

The one-click demo accounts are enabled only when `DEV_AUTH_BYPASS=true` in Next.js development mode. To test the real API, sign in through the regular form with a user from your backend. [Python HTTP client](../app/lib/api/pythonApi.ts) · [Demo mode configuration](../lib/auth/authConfig.ts)

## 2. Connect sign-in and role data

The regular sign-in sends `POST auth/login` with an email and password. The form's username field is sent as `email`. If your backend expects a `username` field, change the payload in the NextAuth credentials provider.

```json
{
  "statusCode": 200,
  "statusMessage": "OK",
  "data": {
    "access_token": "user-access-token",
    "refresh_token": "user-refresh-token",
    "token_type": "bearer",
    "expires_in": 3600,
    "userDetails": {
      "userId": "employee-101",
      "username": "Example Employee",
      "email": "employee@example.com",
      "roleName": "employee",
      "organizationId": "org-1",
      "organizationName": "Example Company",
      "permissions": {}
    }
  }
}
```

Supply a positive `expires_in` in seconds or a numeric `expires_at` Unix timestamp in seconds or milliseconds. The refresh route receives `{"refresh_token":"..."}` and returns the new access token and expiry inside `data`. Include a new `refresh_token` when your backend rotates it. The NextAuth JWT callback refreshes a token nearing expiry during session checks. The API wrapper reads the session token and rejects requests when its access token is missing or expired.

Use stable user IDs and these canonical role values in `userDetails.roleName`. Map backend-specific role names in the auth adapter if needed.

| Role value | Project access | Timesheet access |
| --- | --- | --- |
| employee | Read assigned projects | Own drafts, submissions, and time logs |
| project_manager | Read, create, and edit projects | Own records and authorized employee submissions |
| hr_manager | Read the portfolio | Own records and authorized approvals or payroll finalization |
| super_admin | Read, create, and edit projects | Own records and organization-level reviews |

Apply these checks to the Python endpoints as well. Look up roles, project membership, and organization scope from the authenticated user. Derive the timesheet owner and reviewer from that identity. The UI uses the reviewer's name and role from the saved approval. [NextAuth provider](../lib/auth/auth.ts) · [Refresh adapter](../lib/auth/refreshToken.ts) · [Route authentication](../lib/middleware/withAuthApi.ts) · [Role normalization](../lib/auth/timesheetRoles.ts)

## 3. Connect projects

The following Python paths are relative to the configured base URL.

| Browser request | Python request | Expected response |
| --- | --- | --- |
| GET /api/projects | GET projects | A JSON array of Project objects scoped to the signed-in user |
| POST /api/projects | POST projects | The saved Project, including its server-generated id and loggedHours |
| PUT /api/projects/{id} | PUT projects/{id} | The full updated Project with the same id |
| GET /api/projects/create-defaults | GET projects/create-defaults | The ProjectCreationDefaults object |
| POST /api/projects/drafts | POST the configured drafts endpoint, if set | The saved Project with status Draft |
| POST /api/projects/drafts without an override | POST projects for a new draft, or PUT projects/{id} for an existing draft | The saved Project with status Draft |

For create and update, send the editable fields from the following example. The server supplies `id` and `loggedHours` in the response. The frontend expects the object or array directly. If your Python API wraps records in `data` or uses snake_case, map its response in the Next.js route before returning it to the browser.

```json
{
  "id": "PRJ-1001",
  "name": "Example Portal",
  "client": "Example Company",
  "description": "Build the customer portal",
  "domain": "Engineering",
  "lead": "Example Manager",
  "managerId": 42,
  "staff": 2,
  "weeklyHours": 20,
  "loggedHours": 0,
  "budgetHours": 240,
  "status": "Planning",
  "startDate": "2027-01-04",
  "dueDate": "2027-03-31",
  "billingType": "Billable",
  "workPackages": [
    { "id": "WP-1001", "name": "Portal setup", "estimatedHours": 40, "billing": "Billable" }
  ],
  "teamMembers": [
    { "id": "employee-101", "name": "Example Employee", "role": "Developer", "weeklyHours": 20 }
  ]
}
```

- Keep project and work-package IDs stable. The timesheet uses those IDs to associate assignments and time logs. Use the same date format for startDate and dueDate. Validate that dueDate is on or after startDate.
- Return the saved status exactly as the UI expects. Supported values are On Track, In Progress, At Risk, Completed, Planning, and Draft. Saving a draft uses Draft. Publishing an existing draft updates its original ID to the selected status.
- A dedicated drafts endpoint receives {"project": createProjectInput}, adding "id" when updating a draft. With the fallback routes, Python receives the project object directly.
- Creation defaults provide clients, domains, managerId, enforceTask, requirePM, proactive, allowWeekend, teamMembers, and workPackages. The project form still has a static projectManagers roster for lead and team-member selection. To load those choices from your backend, return a list of eligible staff from an authorized lookup or extend the defaults response and its TypeScript type. Replace the static roster with that list and keep its manager IDs consistent with managerId from the defaults.

[Project DTOs](../app/type/projectTypes.ts) · [Project routes](../app/api/projects/route.ts) · [Project draft route](../app/api/projects/drafts/route.ts) · [Defaults example](../app/data/projectCreationDefaults.ts) · [Project form](../app/components/projectManagement/CreateNewProject.tsx)

## 4. Connect timesheets and time logs

### Backend contract

A Python endpoint such as `timesheets/activity` can accept both GET and POST. GET returns the signed-in user's logs, own submissions, and drafts, plus the review queue that user is authorized to see. Always return all four arrays. Keep a submitted or approved week's saved matrix and daily rows in `drafts` as a snapshot so the employee can still read the locked entries. `ownSubmissions` drives the week status and lock.

```json
{
  "logs": [],
  "approvals": [],
  "ownSubmissions": [
    {
      "id": "approval-42",
      "ownerId": "employee-101",
      "name": "Example Employee",
      "position": "Developer",
      "week": "2027-01-04",
      "submittedAt": "2027-01-08T10:30:00Z",
      "status": "Approved",
      "reviewer": { "name": "Example Reviewer", "role": "hr_manager" },
      "reviewedAt": "2027-01-08T11:00:00Z",
      "projects": [{ "id": "PRJ-1001", "hours": 4, "billable": 4 }]
    }
  ],
  "drafts": [
    {
      "week": "2027-01-04",
      "rows": [
        {
          "id": "row-1",
          "projectId": "PRJ-1001",
          "taskId": "WP-1001",
          "description": "Portal setup",
          "status": "Completed",
          "mode": "On-Site",
          "billable": true,
          "hours": [4, 0, 0, 0, 0, 0, 0]
        }
      ],
      "entries": []
    }
  ]
}
```

The week is a Monday in YYYY-MM-DD format. The matrix hours array contains seven numbers from Monday through Sunday. Daily-task entries include id, date, projectId, taskId, description, assignedBy, status, mode, billable, login, and logout. Times use 24-hour HH:mm strings. Task status must be In Progress, In Review, Blocked, or Completed. Work mode must be Remote, On-Site, or Client Site.

For a detailed log, send the following input. For duration-only logs, send startTime and endTime as null. GET logs return the entry fields plus id and ownerId.

```json
{
  "action": "log",
  "entry": {
    "date": "2027-01-04",
    "projectId": "PRJ-1001",
    "taskId": "WP-1001",
    "assignedBy": "Example Manager",
    "taskStatus": "Completed",
    "hours": 4,
    "startTime": "09:00",
    "endTime": "13:00",
    "location": "On-Site",
    "billable": true,
    "description": "Configured the portal build and ran the integration tests."
  }
}
```

| POST action | Browser body | Backend behavior |
| --- | --- | --- |
| saveDraft | {"action":"saveDraft","draft":{"week":"2027-01-04","rows":[],"entries":[]}} | Upsert the signed-in user's week and preserve both sets of entries |
| submit | {"action":"submit","week":"2027-01-04","draft":{...}} | Validate and store a snapshot, compute totals, and transition to Pending |
| review | {"action":"review","id":"approval-42","decision":"Approved"} | Approve a pending week and record the authenticated reviewer's name, role, and review time |
| review | {"action":"review","id":"approval-42","decision":"Changes Requested","note":"Please check Friday's entries."} | Send the week back for editing and save the note |
| log | {"action":"log","entry":{...}} | Create a detailed log for the authenticated user |
| delete | {"action":"delete","id":"log-42"} | Delete a log owned by the authenticated user when its week is editable |

Use {"saved":true} after a successful write, then return the new state on the next GET. A week without a submission is shown as Draft. Pending and Approved weeks are read-only. Changes Requested allows editing and resubmission. Store one submission and draft per organization, employee, and week. Check the current status in the same database transaction as each write or review so concurrent requests cannot change a locked week. Return HTTP 409 for a locked edit or duplicate submission and HTTP 403 for an unauthorized action.

Compute hours from stored entries under your business rules. The current demo totals the matrix first, falls back to daily entries when the matrix has no hours, and then falls back to detailed logs when neither contains hours. Keep that precedence if you want the existing totals and approval behavior. In the projects and timesheets UI, HR's Finalize Payroll button sends the same Approved decision. Any payroll export or synchronization belongs in the backend.

[Activity and approval DTOs](../app/type/timesheetActivity.ts) · [Matrix row DTO](../app/type/timesheetTypes.ts) · [Daily task DTO](../app/type/dailyTaskTypes.ts) · [Existing action request types](../app/services/timesheetActivity.ts)

### Connect the Next.js route

In `app/api/timesheets/activity/route.ts`, change the current exported GET and POST functions to local functions named `getDemoActivity` and `postDemoActivity` to retain the local demo. Add these imports and handlers in the same file. The proposed `PYTHON_TIMESHEET_ACTIVITY_ENDPOINT` variable takes effect after you add this adapter.

```ts
import { getPyApi, postPyApi } from "@/app/lib/api/pythonApi";
import type { TimesheetActivity } from "@/app/type/timesheetActivity";
import { withAuthApi } from "@/lib/middleware/withAuthApi";

const endpoint = process.env.PYTHON_TIMESHEET_ACTIVITY_ENDPOINT?.trim() || "timesheets/activity";
const actions = new Set(["saveDraft", "submit", "review", "log", "delete"]);

const getPythonActivity = withAuthApi(async (_request, { accessToken }) => {
  const activity = await getPyApi<TimesheetActivity>(endpoint, accessToken);
  return NextResponse.json(activity, {
    headers: { "Cache-Control": "private, no-store" },
  });
});

const postPythonActivity = withAuthApi(async (request, { accessToken }) => {
  const input: unknown = await request.json().catch(() => null);
  if (
    !input || typeof input !== "object" || !("action" in input) ||
    typeof input.action !== "string" || !actions.has(input.action)
  ) {
    return NextResponse.json({ message: "Invalid timesheet action." }, { status: 400 });
  }

  const result = await postPyApi<{ saved: true }>(endpoint, input, accessToken);
  return NextResponse.json(result);
});

export const GET = isAuthBypassed ? getDemoActivity : getPythonActivity;
export const POST = isAuthBypassed ? postDemoActivity : postPythonActivity;
```

If your backend already exposes separate routes, dispatch by action in postPythonActivity and assemble the four GET arrays in getPythonActivity. Normalize field names and status values at this adapter. Keep the real backend responsible for validation, ownership, and permission checks. If it returns a data envelope, unwrap it here as with the project routes. [Current timesheet route](../app/api/timesheets/activity/route.ts)

In the tasks and timesheets page, scope `initialWeeklyData` and `initialDailyTasks` to demo sessions. The current `showSamples` expression also enables sample rows for a regular session. Set it to `session?.demo === true && session.user.id === "demo-employee"` so users without a saved week start empty. For a production-like project check, use a clean browser profile and a production build. The development project list can merge project records from the browser's local store. [Tasks and timesheets page](../app/(dashboard)/tasks-timesheets/page.tsx) · [Project Management page](../app/(dashboard)/project-management/page.tsx)

## 5. Verify the connection

1. Start Python, restart Next.js, and sign in with a real employee. In the browser's Network tab, confirm GET /api/projects returns only assigned projects and GET /api/timesheets/activity returns the four arrays.
2. Sign in as a project manager in a separate browser profile. Create a project, save a project draft, and publish the draft. Refresh to confirm the project retains its ID and the backend status is reflected in the list.
3. As the employee, enter matrix and daily task data. Save Draft, reload the page, and confirm both sets of data return. Submit for approval and confirm the week becomes Pending.
4. Approve as an authorized reviewer. Confirm the employee sees Approved & locked and the correct reviewer. Confirm edit controls are disabled and the backend returns 409 if a write is attempted for that week.
5. Sign in as a different employee and confirm they cannot see the first employee's draft, logs, or projects they are unassigned to. Confirm employees and HR receive 403 for project writes.

| Symptom | What to check |
| --- | --- |
| Python API URL is not configured | Both Python URL variables are set on the Next.js server and the server has been restarted |
| Project list is empty or fails to render | The request returns a bare array of Project objects with the expected field names and a project belongs to this user |
| Sign-in fails or project requests return 401 | The login response contains data.access_token, userDetails.userId, userDetails.roleName, and a valid expiry; the refresh endpoint returns a fresh token |
| Timesheets return 503 | The demo-only handler is still active for the real session; connect the Python branch in section 4 |
| Approval succeeded but the week still shows Draft | The employee's GET response includes their week in ownSubmissions, the week is in YYYY-MM-DD format, and its status is exactly Approved |
