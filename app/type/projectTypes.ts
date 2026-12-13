// export type ProjectStatus =
//   | "On Track"
//   | "In Progress"
//   | "At Risk"
//   | "Planning"
//   | "Draft";


//   export interface Project {
//   id: string;
//   name: string;
//   client: string;
//   description: string;
//   domain: string;
//   lead: string;
//   staff: number;
//   weeklyHours: number;
//   loggedHours: number;
//   budgetHours: number;
//   status: ProjectStatus;
//   dueDate: string;

//   // Additional project details

//   startDate?: string;
//   billingType?: "Billable" | "Non-Billable";
//   billingRate?: number;
//   workPackages?: WorkPackage[];
//   teamMembers?: TeamMember[];
//   governance?: TimesheetGovernance;
// }

// export interface Project {
//   id: string;
//   name: string;
//   client: string;
//   description: string;
//   domain: string;
//   lead: string;
//   staff: number;
//   weeklyHours: number;
//   loggedHours: number;
//   budgetHours: number;
//   status: ProjectStatus;
//   dueDate: string;
// }

// export interface ProjectViewProps {
//   projects: Project[];
//   totalProjects: number;
// }

// export interface ProjectViewProps {
//   projects: Project[];
//   totalProjects: number;
//   onProjectClick: (project: Project) => void;
// }

// export interface ProjectViewProps {
//   projects: Project[];
//   totalProjects: number;

//   onProjectClick: (project: Project) => void;

//   onLogTime: (project: Project) => void;
// }

// export interface WorkPackage {
//   id: string;
//   name: string;
//   estimatedHours: number;
//   billing: "Billable" | "Internal";
// }

// export interface TeamMember {
//   id: string;
//   name: string;
//   role: string;
//   weeklyHours: number;
// }

// export interface TimesheetGovernance {
//   taskLinkage: boolean;
//   pmApproval: boolean;
//   budgetAlert: boolean;
//   weekendLogging: boolean;
// }

// Project Status

export type ProjectStatus =
  | "On Track"
  | "In Progress"
  | "At Risk"
  | "Completed"
  | "Planning"
  | "Draft";

export type Currency = "INR" | "USD" | "KWD";
export type CommercialBillingModel = "time" | "fixed" | "non";
export type ProjectPriority = "Low" | "Medium" | "High" | "Urgent";


// Work Package

export interface WorkPackage {
  id: string;
  name: string;
  estimatedHours: number;
  billing: "Billable" | "Internal";
  taskCode?: string;
  hours?: number;
  billable?: boolean;
  status?: string;
}


// Team Member

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  weeklyHours: number;
  designation?: string;
  hours?: number;
}

export interface ProjectFormTeamMember {
  id: number | string;
  name: string;
  designation: string;
  role: string;
  hours: number | "";
}

export interface ProjectFormWorkPackage {
  id: number | string;
  taskCode: string;
  name: string;
  hours: number | "";
  billable: boolean;
  status?: string;
}

export interface ProjectTaskInput {
  title: string;
  estimated_hours: number;
  is_billable: boolean;
}

export interface ProjectTaskUpdateInput {
  title?: string;
  estimated_hours?: number;
  is_billable?: boolean;
  status?: string;
}

export interface ProjectTaskApiResponse {
  id: string;
  code?: string;
  title: string;
  estimated_hours: number;
  is_billable: boolean;
  status?: string;
}

export interface ProjectStaffMember {
  id: number | string;
  name: string;
  designation: string;
  email: string;
  department: string;
}

export interface ProjectBillingModelOption {
  id: string;
  name: string;
  code: string;
  requiresHourlyRate: boolean;
}

export type ProjectMasterOptionKind = "clients" | "practices" | "billing-models";

export interface ProjectMasterOption {
  id: string;
  name: string;
  is_active: boolean;
  code?: string;
  requires_hourly_rate?: boolean;
}

export interface ProjectMasterOptions {
  clients: ProjectMasterOption[];
  practices: ProjectMasterOption[];
  billingModels: ProjectMasterOption[];
}

export interface ProjectMasterOptionInput {
  name?: string;
  code?: string;
  is_active?: boolean;
  requires_hourly_rate?: boolean;
}

export interface ProjectCreationDefaults {
  clients: string[];
  domains: string[];
  billingModels: ProjectBillingModelOption[];
  managerId: number | string;
  enforceTask: boolean;
  requirePM: boolean;
  proactive: boolean;
  allowWeekend: boolean;
  teamMembers: ProjectFormTeamMember[];
  workPackages: ProjectFormWorkPackage[];
}

export interface ProjectFormDraft {
  editingProjectId?: string;
  projectType: "billable" | "internal";
  projectCode?: string;
  projectName: string;
  client: string;
  description: string;
  domain: string;
  currency: Currency;
  startDate: string;
  dueDate: string;
  status: ProjectStatus;
  priority?: ProjectPriority;
  commercialBillingModel: CommercialBillingModel;
  managerId: number | string | null;
  enforceTask: boolean;
  requirePM: boolean;
  alertThreshold: number | "";
  proactive: boolean;
  allowWeekend: boolean;
  teamMembers: ProjectFormTeamMember[];
  workPackages: ProjectFormWorkPackage[];
  nextTaskId: number;
  budgetHours: number | "";
  budgetRate: number | "";
}


// Timesheet Governance

export interface TimesheetGovernance {
  taskLinkage: boolean;
  pmApproval: boolean;
  budgetAlert: boolean;
  weekendLogging: boolean;
}


// Main Project Interface

export interface Project {
  id: string;
  code?: string;
  name: string;
  client: string;
  description: string;
  domain: string;
  lead: string;
  staff: number;
  weeklyHours: number;
  loggedHours: number;
  budgetHours: number;
  status: ProjectStatus;
  priority?: ProjectPriority;
  dueDate: string;
  managerId?: number | string;
  enforceTask?: boolean;
  requirePM?: boolean;
  proactive?: boolean;
  alertThreshold?: number;
  allowWeekend?: boolean;

  // Additional project details

  startDate?: string;
  billingType?: "Billable" | "Non-Billable";
  billingRate?: number;
  currency?: Currency;
  commercialBillingModel?: CommercialBillingModel;
  workPackages?: WorkPackage[];
  teamMembers?: TeamMember[];
  governance?: TimesheetGovernance;
  /** What the signed-in viewer may do, as computed by the backend. Absent for demo data. */
  permissions?: ProjectPermissions;
}

/** Backend `can_edit`, `can_change_status` and `can_delete` flags for one project. */
export interface ProjectPermissions {
  canEdit: boolean;
  canChangeStatus: boolean;
  canDelete: boolean;
}




export interface ProjectViewProps {
  projects: Project[];
  totalProjects: number;
  onProjectClick: (project: Project) => void;
  onLogTime: (project: Project) => void;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
}

export interface ProjectPage {
  items: Project[];
  total: number;
  page: number;
  page_size: number;
  status_counts: Record<string, number>;
  domains: string[];
  clients: { id: string; name: string }[];
}

export interface ProjectSummary {
  active_projects: number;
  org_active_projects: number;
  assigned_people: number;
  team_utilization_percent: number;
  utilization_target_percent: number;
  hours_logged: number;
  hours_budget: number;
  burned_percent: number;
  on_schedule_percent: number;
  on_track: number;
  at_risk: number;
  planning: number;
}


export type CreateProjectInput = Omit<
  Project,
  "id" | "loggedHours" | "permissions"
>;

export interface SaveProjectDraftInput {
  id?: Project["id"];
  project: CreateProjectInput;
}
