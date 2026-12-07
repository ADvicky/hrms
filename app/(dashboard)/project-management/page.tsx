"use client";

import React, { useRef, useState } from "react";
// import { Plus, Search,LayoutGrid, List, ArrowUpDown, ArrowDownToLine } from "lucide-react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import {
  Plus,
  Search,
  LayoutGrid,
  List,
  FolderKanban,
  UsersRound,
  Clock,
  CircleCheck,
  ArrowUpDown,
  ArrowDownToLine,
  CalendarDays,
  TriangleAlert,
  Check,
  ChevronDown,
} from "lucide-react";
import DashboardKpiCards, {
  type KpiCard,
} from "@/app/components/DashboardKpiCards";
import type { Project, ProjectStatus } from "@/app/type/projectTypes";

import ProjectListView from "@/app/components/projectManagement/ProjectListView";

import ProjectGridView from "@/app/components/projectManagement/ProjectGridView";
import * as XLSX from "xlsx";

import ProjectDetailsDrawer from "@/app/components/projectManagement/ProjectDetailsDrawer";

import LogTimeDialog from "@/app/components/projectManagement/LogTimeDialog";
import { useDeleteProject, useProjects, useUpdateProject } from "@/app/hook/useProjects";
import { canManageProjects, getTimesheetRole } from "@/lib/auth/timesheetRoles";
import ModalDialog from "@/app/components/common/ModalDialog";

type SortType =
  | "date-asc"
  | "date-desc"
  | "name-asc"
  | "name-desc"
  | "hours-asc"
  | "hours-desc";

const sortOptions: {
  label: string;
  value: SortType;
}[] = [
  {
    label: "Due Date: Earliest First",
    value: "date-asc",
  },
  {
    label: "Due Date: Latest First",
    value: "date-desc",
  },
  {
    label: "Project Name: A to Z",
    value: "name-asc",
  },
  {
    label: "Project Name: Z to A",
    value: "name-desc",
  },
  {
    label: "Logged Hours: Highest First",
    value: "hours-desc",
  },
  {
    label: "Logged Hours: Lowest First",
    value: "hours-asc",
  },
];

function getProjectKpis(projects: Project[]): KpiCard[] {
  const active = projects.filter(
    (project) => project.status !== "Draft" && project.status !== "Completed",
  );
  const logged = projects.reduce(
    (sum, project) => sum + project.loggedHours,
    0,
  );
  const budget = projects.reduce(
    (sum, project) => sum + project.budgetHours,
    0,
  );
  const utilization = budget > 0 ? (logged / budget) * 100 : 0;
  const atRisk = active.filter(
    (project) => project.status === "At Risk",
  ).length;
  return [
    {
      title: "Active Projects",
      value: active.length,
      subtitle: projects.length + " visible projects",
      icon: FolderKanban,
      type: "summary",
      footerLabel: "Portfolio Staffing",
      footerValue:
        new Set(active.map((project) => project.lead).filter(Boolean)).size +
        " assigned leads",
    },
    {
      title: "Weekly Allocation",
      value: active.reduce((sum, project) => sum + project.weeklyHours, 0),
      unit: "hrs",
      icon: UsersRound,
      type: "summary",
      footerLabel: "Across active projects",
    },
    {
      title: "Logged Hours",
      value: logged,
      unit: "hrs",
      icon: Clock,
      type: "progress",
      progress: utilization,
      footerLabel: "Budget " + budget.toLocaleString() + " hrs",
      footerValue: utilization.toFixed(1) + "% used",
    },
    {
      title: "Projects at Risk",
      value: atRisk,
      icon: CircleCheck,
      type: "status",
      statusData: [
        {
          id: 1,
          label: "On Track",
          value: active.filter((project) => project.status === "On Track")
            .length,
          color: "text-green-600",
        },
        {
          id: 2,
          label: "In Progress",
          value: active.filter((project) => project.status === "In Progress")
            .length,
          color: "text-secondary",
        },
        {
          id: 3,
          label: "Planning",
          value: active.filter((project) => project.status === "Planning")
            .length,
          color: "text-gray-500",
        },
      ],
    },
  ];
}

// const statusConfig = {
//   "On Track": {
//     icon: CircleCheck,
//     className: "bg-green-100 text-green-700",
//   },
//   "In Progress": {
//     icon: Clock,
//     className: "bg-emerald-100 text-emerald-700",
//   },
//   "At Risk": {
//     icon: TriangleAlert,
//     className: "bg-red-100 text-red-700",
//   },
//   Planning: {
//     icon: FolderKanban,
//     className: "bg-gray-100 text-gray-600",
//   },
// };

// const projects: Project[] = [
//   {
//     id: "OPS-1000",
//     name: "Internal Operations & Mentoring",
//     client: "Core HR & Operations",
//     domain: "Internal Enablement",
//     lead: "Divya M",
//     staff: 2,
//     weeklyHours: 10,
//     loggedHours: 412,
//     budgetHours: 640,
//     status: "On Track",
//     dueDate: "2026-12-31",
//   },
//   {
//     id: "PRJ-2026-14",
//     name: "Nordic Bank Portal",
//     client: "Nordic Financial Group",
//     domain: "Digital Banking",
//     lead: "Soren Lindqvist",
//     staff: 2,
//     weeklyHours: 40,
//     loggedHours: 1122,
//     budgetHours: 1200,
//     status: "On Track",
//     dueDate: "2027-01-29",
//   },
//   {
//     id: "PRJ-2026-08",
//     name: "Apex Cloud Migration",
//     client: "Apex Financial Group",
//     domain: "Cloud & DevOps",
//     lead: "Maya Patel",
//     staff: 3,
//     weeklyHours: 70,
//     loggedHours: 1424,
//     budgetHours: 1800,
//     status: "In Progress",
//     dueDate: "2027-02-15",
//   },
//   {
//     id: "PRJ-2026-22",
//     name: "Biosphere IoT Fleet",
//     client: "EcoSphere Systems",
//     domain: "CleanEnergy Infra",
//     lead: "Arjun Mehta",
//     staff: 2,
//     weeklyHours: 30,
//     loggedHours: 320,
//     budgetHours: 750,
//     status: "At Risk",
//     dueDate: "2027-03-10",
//   },
//   {
//     id: "PRJ-2026-31",
//     name: "Veritas Talent Suite",
//     client: "Veritas Health",
//     domain: "HealthTech Core",
//     lead: "Clara Evans",
//     staff: 2,
//     weeklyHours: 30,
//     loggedHours: 540,
//     budgetHours: 920,
//     status: "In Progress",
//     dueDate: "2027-04-04",
//   },
//   {
//     id: "PRJ-2026-40",
//     name: "GreenLeaf Analytics",
//     client: "BioTerra Labs",
//     domain: "Sustainability Intelligence",
//     lead: "David Song",
//     staff: 1,
//     weeklyHours: 15,
//     loggedHours: 112,
//     budgetHours: 500,
//     status: "Planning",
//     dueDate: "2027-05-20",
//   },
// ];

// const projects: Project[] = [
//   {
//     id: "OPS-1000",
//     name: "Internal Operations & Mentoring",
//     client: "Core HR & Operations",
//     description:
//       "Staff mentoring, weekly architecture guild syncs, interview loops, and internal operational reviews.",
//     domain: "Internal Enablement",
//     lead: "Divya M",
//     staff: 2,
//     weeklyHours: 10,
//     loggedHours: 412,
//     budgetHours: 640,
//     status: "On Track",
//     dueDate: "2026-12-31",
//   },
//   {
//     id: "PRJ-2026-14",
//     name: "Nordic Bank Portal",
//     client: "Nordic Financial Group",
//     description:
//       "Multi-currency corporate treasury portal overhaul with real-time settlement approvals, audit trails, and PSD2 open banking.",
//     domain: "Digital Banking",
//     lead: "Soren Lindqvist",
//     staff: 2,
//     weeklyHours: 40,
//     loggedHours: 1122,
//     budgetHours: 1200,
//     status: "On Track",
//     dueDate: "2027-01-29",
//   },
//   {
//     id: "PRJ-2026-08",
//     name: "Apex Cloud Migration",
//     client: "Apex Financial Group",
//     description:
//       "Full cloud migration from on-premise hypervisors to enterprise AWS cluster with SOC2 compliance controls, data pipeline modernization, and zero-downtime ledger failover.",
//     domain: "Cloud & DevOps",
//     lead: "Maya Patel",
//     staff: 3,
//     weeklyHours: 70,
//     loggedHours: 1424,
//     budgetHours: 1800,
//     status: "In Progress",
//     dueDate: "2027-02-15",
//   },
//   {
//     id: "PRJ-2026-22",
//     name: "Biosphere IoT Fleet",
//     client: "EcoSphere Systems",
//     description:
//       "Edge telemetry firmware and cloud ingestion gateway for distributed solar micro-grid controllers across 14 regional stations.",
//     domain: "CleanEnergy Infra",
//     lead: "Arjun Mehta",
//     staff: 2,
//     weeklyHours: 30,
//     loggedHours: 320,
//     budgetHours: 750,
//     status: "At Risk",
//     dueDate: "2027-03-10",
//   },
//   {
//     id: "PRJ-2026-31",
//     name: "Veritas Talent Suite",
//     client: "Veritas Health",
//     description:
//       "Clinical credentialing workflow and shift-rostering module built for multi-hospital staffing teams.",
//     domain: "HealthTech Core",
//     lead: "Clara Evans",
//     staff: 2,
//     weeklyHours: 30,
//     loggedHours: 540,
//     budgetHours: 920,
//     status: "In Progress",
//     dueDate: "2027-04-04",
//   },
//   {
//     id: "PRJ-2026-40",
//     name: "GreenLeaf Analytics",
//     client: "BioTerra Labs",
//     description:
//       "Carbon accounting warehouse and Scope 3 supplier emissions reporting suite for enterprise procurement teams.",
//     domain: "Sustainability Intelligence",
//     lead: "David Song",
//     staff: 1,
//     weeklyHours: 15,
//     loggedHours: 112,
//     budgetHours: 500,
//     status: "Planning",
//     dueDate: "2027-05-20",
//   },
// ];

function ProjectManagement() {
  const router = useRouter();
  const { data: session } = useSession();
  const role = getTimesheetRole(session?.user?.role);
  const projectManagementAllowed = canManageProjects(session?.user?.role);

  const {
    data: apiProjects = [],
    isPending,
    isError,
    error,
    refetch,
  } = useProjects();
  const updateProject = useUpdateProject();
  const deleteProject = useDeleteProject();
  const pendingStatusSave = useRef<Promise<Project> | null>(null);
  const projects = apiProjects;
  const [logTimeOpen, setLogTimeOpen] = useState(false);

  const [drawerOpen, setDrawerOpen] = useState(false);

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [projectToDelete, setProjectToDelete] = useState<Project | null>(null);

  const handleLogTime = (project: Project) => {
    setSelectedProject(project);

    setDrawerOpen(false);

    setLogTimeOpen(true);
  };

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);

    setDrawerOpen(true);
  };

  const handleEditProject = async (project: Project) => {
    if (!projectManagementAllowed) return;
    await pendingStatusSave.current?.catch(() => undefined);
    setDrawerOpen(false);
    router.push(
      `/project-management/create-project?edit=${encodeURIComponent(project.id)}`,
    );
  };
  const handleDeleteProject = (project: Project) => {
    if (!projectManagementAllowed || deleteProject.isPending) return;
    setProjectToDelete(project);
  };

  const confirmDeleteProject = async () => {
    const project = projectToDelete;
    if (!project || !projectManagementAllowed || deleteProject.isPending) return;

    await pendingStatusSave.current?.catch(() => undefined);

    try {
      await deleteProject.mutateAsync(project.id);
      if (selectedProject?.id === project.id) {
        setDrawerOpen(false);
        setSelectedProject(null);
      }
      toast.success("Project deleted", { description: project.name });
    } catch (error) {
      toast.error("Could not delete project", {
        description: error instanceof Error ? error.message : undefined,
      });
    } finally {
      setProjectToDelete(null);
    }
  };

  const handleStatusChange = (project: Project, status: ProjectStatus) => {
    if (
      !projectManagementAllowed ||
      pendingStatusSave.current ||
      project.status === status
    )
      return;

    const { id, ...settings } = project;
    const save = updateProject.mutateAsync(
      { id, project: { ...settings, status } },
      {
        onSuccess: (updatedProject) => {
          toast.success(`Project marked as ${updatedProject.status}`, {
            description: updatedProject.name,
          });
        },
      },
    );
    pendingStatusSave.current = save;
    void save
      .catch((error: unknown) => {
        toast.error("Could not update project status", {
          description: error instanceof Error ? error.message : undefined,
        });
      })
      .finally(() => {
        pendingStatusSave.current = null;
      });
  };

  const [view, setView] = useState<"grid" | "list">("grid");

  const [sortBy, setSortBy] = useState<SortType>("date-asc");

  const [showSort, setShowSort] = useState(false);

  const [activeStatus, setActiveStatus] = useState("All Projects");

  const [search, setSearch] = useState("");

  const [domain, setDomain] = useState("");

  const filteredProjects = projects.filter((project) => {
    const searchValue = search.trim().toLowerCase();

    const matchesSearch =
      project.name.toLowerCase().includes(searchValue) ||
      project.id.toLowerCase().includes(searchValue) ||
      project.client.toLowerCase().includes(searchValue) ||
      project.lead.toLowerCase().includes(searchValue);

    const matchesStatus =
      activeStatus === "All Projects" || project.status === activeStatus;

    const matchesDomain = domain === "" || project.domain === domain;

    return matchesSearch && matchesStatus && matchesDomain;
  });

  const sortedProjects = [...filteredProjects].sort((a, b) => {
    switch (sortBy) {
      case "date-asc":
        return a.dueDate.localeCompare(b.dueDate);

      case "date-desc":
        return b.dueDate.localeCompare(a.dueDate);

      case "name-asc":
        return a.name.localeCompare(b.name);

      case "name-desc":
        return b.name.localeCompare(a.name);

      case "hours-asc":
        return a.loggedHours - b.loggedHours;

      case "hours-desc":
        return b.loggedHours - a.loggedHours;

      default:
        return 0;
    }
  });

  const domains = [...new Set(projects.map((project) => project.domain))];

  //     const actionButtonClass = `
  //   flex items-center justify-center
  //   gap-2 px-3 py-2
  //   border border-gray-200
  //   dark:border-white/15
  //   rounded-lg
  //   text-sm font-medium
  //   whitespace-nowrap
  //   bg-white dark:bg-slate-900
  //   text-gray-800 dark:text-gray-200
  //   hover:bg-gray-50 dark:hover:bg-white/10
  //   transition-colors
  //   cursor-pointer
  // `;

  const filterClass = `
  w-full min-w-0
  px-3 py-1.5
  border border-gray-300
  dark:border-white/15
  rounded-lg
  bg-transparent
  dark:bg-slate-900
  text-sm
  outline-none
  focus:border-primary
  cursor-pointer
`;

  // const getBudgetPercentage = (
  //   loggedHours: number,
  //   budgetHours: number
  // ) => {
  //   return budgetHours > 0
  //     ? Math.round((loggedHours / budgetHours) * 100)
  //     : 0;
  // };

  // const getInitials = (name: string) => {
  //   return name
  //     .trim()
  //     .split(/\s+/)
  //     .slice(0, 2)
  //     .map((word) => word.charAt(0))
  //     .join("")
  //     .toUpperCase();
  // };

  // const formatDate = (date: string) => {
  //   return new Date(date).toLocaleDateString("en-US", {
  //     month: "short",
  //     day: "2-digit",
  //     year: "numeric",
  //     timeZone: "UTC",
  //   });
  // };

  const exportExcel = () => {
    const data = sortedProjects.map((project) => ({
      "Project ID": project.id,
      "Project Name": project.name,
      Client: project.client,
      Domain: project.domain,
      "Project Lead": project.lead,
      "Team Members": project.staff,
      "Weekly Capacity": project.weeklyHours,
      "Logged Hours": project.loggedHours,
      "Budget Hours": project.budgetHours,
      "Budget Utilization (%)":
        project.budgetHours > 0
          ? Math.round((project.loggedHours / project.budgetHours) * 100)
          : 0,
      Status: project.status,
      "Due Date": project.dueDate,
    }));

    // Create worksheet
    const worksheet = XLSX.utils.json_to_sheet(data);

    // Set column widths
    worksheet["!cols"] = [
      { wch: 18 },
      { wch: 35 },
      { wch: 30 },
      { wch: 25 },
      { wch: 25 },
      { wch: 16 },
      { wch: 18 },
      { wch: 16 },
      { wch: 16 },
      { wch: 24 },
      { wch: 18 },
      { wch: 16 },
    ];

    // Create workbook
    const workbook = XLSX.utils.book_new();

    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(workbook, worksheet, "iprotecs_Projects");

    // Download Excel file
    XLSX.writeFile(workbook, "iprotecs_Projects.xlsx");
  };

  if (isPending && projects.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <div className="flex items-center gap-3">
          <div className="size-6 rounded-full border-2 border-gray-300 border-t-blue-600 animate-spin" />

          <p>Loading projects...</p>
        </div>
      </div>
    );
  }

  if (isError && projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-64 gap-3">
        <p className="text-red-600">{error.message}</p>

        <button
          onClick={() => refetch()}
          className="px-4 py-2 bg-secondary text-white rounded-md"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="w-full min-w-0">
      <div
        className="
        flex flex-col sm:flex-row
        items-start sm:items-center
        justify-between
        gap-4
        p-4
      "
      >
        <div className="flex flex-col flex-1 min-w-0 gap-1">
          <h1
            className="
            text-2xl sm:text-3xl
            font-semibold
          "
          >
            Projects
          </h1>

          <p
            className="
            text-sm sm:text-base
            text-gray-500
            dark:text-gray-400
          "
          >
            {role === "employee"
              ? "View your assigned projects and log time."
              : "View project delivery, team allocations, and budget usage."}
          </p>
        </div>

        {projectManagementAllowed && (
          <button
            type="button"
            className="
            flex items-center justify-center
            gap-2 shrink-0
            w-full sm:w-auto
            px-4 py-2.5
            rounded-md
            bg-secondary text-white
            text-sm font-medium
            whitespace-nowrap
            hover:bg-secondary/90
            transition-colors duration-200
            cursor-pointer
          "
            onClick={() => router.push("/project-management/create-project/")}
          >
            <Plus size={18} className="shrink-0" />
            New Project
          </button>
        )}
      </div>

      <div className="flex bg-white w-full min-w-0 p-2 rounded-xl justify-start items-center px-5 py-3 gap-3">
        <div className="relative w-full min-w-0 lg:max-w-xl">
          <input
            className=" w-full min-w-0
    pl-10 pr-3 py-1.5
    border border-gray-300
    rounded-lg
    outline-none
    focus:border-primary"
            placeholder="search"
          />
          <Search
            size={18}
            className="   absolute left-1
    top-1/2 -translate-y-1/2
    text-gray-400
    pointer-events-none"
          />
        </div>
        {/* <div className="  grid grid-cols-1
  sm:grid-cols-[1fr_1.5fr]
  lg:grid-cols-[140px_200px]
  gap-2">
         <select className={filterClass}>
            <option>All Status</option>
            <option>In Progress</option>
            <option>On Track</option>
            <option>At Risk</option>
            <option>Planning</option>
            <option>Draft</option>
         </select>
         
         <select className={filterClass}>
            <option>All Domains</option>
              <option>In Progress</option>
            <option>On Track</option>
            <option>At Risk</option>
            <option>Planning</option>
            <option>Draft</option>
         </select>
         
         </div> */}

        <div
          className="
  flex items-center ml-auto
  border border-gray-300
  bg-background
  dark:border-white/15
  rounded-lg
  px-1 py-1 gap-1
  shrink-0
"
        >
          <button
            type="button"
            aria-label="Grid view"
            aria-pressed={view === "grid"}
            onClick={() => setView("grid")}
            className={`
     flex gap-2 pl-3 pr-3 pt-1 pb-1 justify-center text-sm items-center rounded-xs cursor-pointer
      transition-colors
      ${
        view === "grid"
          ? "bg-white text-primary"
          : "text-gray-500 hover:bg-gray-100 dark:hover:bg-white/10"
      }
    `}
          >
            <LayoutGrid size={16} />
            Grid
          </button>

          <button
            type="button"
            aria-label="List view"
            aria-pressed={view === "list"}
            onClick={() => setView("list")}
            className={`
      flex gap-2 justify-center pl-3 pr-3  pt-1 pb-1 text-sm items-center p-1 px-2 rounded-xs cursor-pointer
      transition-colors
      ${
        view === "list"
          ? "bg-white text-primary"
          : "text-gray-500 hover:bg-gray-100 dark:hover:bg-white/10"
      }
    `}
          >
            <List size={16} />
            List
          </button>
        </div>
      </div>
      <div className="mt-5 mb-5">
        <DashboardKpiCards cards={getProjectKpis(projects)} />
      </div>

      <div>
        <div
          className="
  flex flex-col xl:flex-row
  items-stretch xl:items-center
  justify-between
  w-full min-w-0
  px-5 py-4 gap-3
  rounded-xl
  bg-white dark:bg-slate-900
  border border-gray-200
  dark:border-white/15
"
        >
          <div
            className="
    flex flex-col sm:flex-row
    items-stretch sm:items-center
    gap-3 min-w-0
  "
          >
            <div className="w-full sm:w-[200px] min-w-0">
              <select
                value={activeStatus}
                onChange={(e) => setActiveStatus(e.target.value)}
                className="
          w-full min-w-0
          px-3 py-2
          rounded-lg
          border border-gray-200
          dark:border-white/15
          bg-white dark:bg-slate-900
          text-sm font-medium
          outline-none
          focus:border-primary
          cursor-pointer
        "
              >
                {[
                  "All Projects",
                  "In Progress",
                  "On Track",
                  "At Risk",
                  "Planning",
                  "Completed",
                ].map((status) => {
                  const count =
                    status === "All Projects"
                      ? projects.length
                      : projects.filter((project) => project.status === status)
                          .length;

                  return (
                    <option key={status} value={status}>
                      {status} ({count})
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="w-full sm:w-[220px] min-w-0">
              <select
                className={filterClass}
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
              >
                <option value="">All Domains</option>

                {domains.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div
            className="
    flex flex-col sm:flex-row
    items-stretch sm:items-center
    gap-3
    xl:ml-auto
    shrink-0
  "
          >
            <div className="relative shrink-0">
              <button
                type="button"
                aria-expanded={showSort}
                onClick={() => setShowSort((prev) => !prev)}
                className="
          flex items-center justify-center
          gap-2 px-3 py-2
          w-full sm:w-auto
          border border-gray-200
          dark:border-white/15
          rounded-lg
          bg-white dark:bg-slate-900
          text-sm font-medium
          whitespace-nowrap
          hover:bg-gray-50
          dark:hover:bg-white/10
          cursor-pointer
          transition-colors
        "
              >
                <ArrowUpDown size={16} className="shrink-0" />
                Sort:{" "}
                {sortBy.startsWith("date")
                  ? "Due Date"
                  : sortBy.startsWith("name")
                    ? "Project Name"
                    : "Logged Hours"}
                <ChevronDown
                  size={16}
                  className={`
            shrink-0
            transition-transform duration-200
            ${showSort ? "rotate-180" : ""}
          `}
                />
              </button>

              {showSort && (
                <div
                  className="
          absolute left-0 sm:left-auto sm:right-0
          top-full mt-2
          z-30
          w-full sm:w-64
          p-1.5
          rounded-xl
          border border-gray-200
          dark:border-white/15
          bg-white dark:bg-slate-900
          shadow-lg
        "
                >
                  <p
                    className="
            px-3 py-2
            text-xs font-semibold
            text-gray-500 dark:text-gray-400
            uppercase
          "
                  >
                    Sort Projects By
                  </p>

                  {sortOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => {
                        setSortBy(option.value);
                        setShowSort(false);
                      }}
                      className={`
                flex items-center justify-between
                gap-2 w-full
                px-3 py-2.5
                rounded-md
                text-left text-sm
                cursor-pointer
                transition-colors

                ${
                  sortBy === option.value
                    ? "bg-primary/10 text-primary"
                    : "hover:bg-gray-100 dark:hover:bg-white/10"
                }
              `}
                    >
                      {option.label}

                      {sortBy === option.value && (
                        <Check size={16} className="shrink-0" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={exportExcel}
              disabled={sortedProjects.length === 0}
              className="
        flex items-center justify-center
        gap-2 px-4 py-2
        w-full sm:w-auto
        shrink-0
        border border-gray-200
        dark:border-white/15
        rounded-lg
        bg-white dark:bg-slate-900
        text-sm font-medium
        whitespace-nowrap
        cursor-pointer
        hover:bg-primary/10
        transition-colors duration-200
        disabled:opacity-50
        disabled:cursor-not-allowed
      "
            >
              <ArrowDownToLine size={16} className="shrink-0" />
              Export Excel
            </button>
          </div>
        </div>
        {/* <table className="w-full border-collapse ">
           
            <thead className="bg-transparent    text-left">
                <tr>
                    <td>Project & Client</td>
                    <td>Lead & Team</td>
                    <td>Hours & Budget</td>
                    <td>Status</td>
                    <td>Due Date</td>
                    <td>Actions</td>
                </tr>
            </thead>
            <tbody className="bg-white">
                <tr>
                    <td>

                    </td>
                </tr>
            </tbody>
        </table> */}
        {updateProject.isError && (
          <p
            role="alert"
            className="mb-3 text-sm text-red-600 dark:text-red-400"
          >
            Could not update status. {updateProject.error.message}
          </p>
        )}
        <div
          className="
  flex items-center gap-1
  bg-gray-100
  dark:bg-slate-800
  rounded-lg 
  overflow-x-auto
"
        >
          {/* {[
    "All Projects",
    "In Progress",
    "On Track",
    "At Risk",
    "Planning",
  ].map((status) => {

    const count =
      status === "All Projects"
        ? projects.length
        : projects.filter(
            (project) => project.status === status
          ).length;

    return (

      <button
        key={status}
        type="button"
        onClick={() => setActiveStatus(status)}
        className={`
          flex items-center gap-2
          px-3 py-2
          rounded-md
          text-sm font-medium
          whitespace-nowrap
          cursor-pointer
          transition-colors

          ${activeStatus === status
            ? "bg-white dark:bg-slate-700 text-primary shadow-sm"
            : "text-gray-500 dark:text-gray-400"
          }
        `}
      >

        {status}

        <span className="text-xs opacity-70">
          {count}
        </span>

      </button>

    );
  })} */}

          {view === "list" ? (
            <ProjectListView
              projects={sortedProjects}
              totalProjects={projects.length}
              onProjectClick={handleProjectClick}
              onLogTime={handleLogTime}
              onDeleteProject={
                projectManagementAllowed ? handleDeleteProject : undefined
              }
              onEditProject={
                projectManagementAllowed ? handleEditProject : undefined
              }
              onStatusChange={
                projectManagementAllowed ? handleStatusChange : undefined
              }
              isStatusSaving={updateProject.isPending}
            />
          ) : (
            <ProjectGridView
              projects={sortedProjects}
              totalProjects={projects.length}
              onProjectClick={handleProjectClick}
              onLogTime={handleLogTime}
              onDeleteProject={
                projectManagementAllowed ? handleDeleteProject : undefined
              }
              onEditProject={
                projectManagementAllowed ? handleEditProject : undefined
              }
            />
          )}
        </div>
        <ProjectDetailsDrawer
          open={drawerOpen}
          onOpenChange={setDrawerOpen}
          project={selectedProject}
          onEditProject={
            projectManagementAllowed ? handleEditProject : undefined
          }
          onLogTime={handleLogTime}
        />

        <LogTimeDialog
          open={logTimeOpen}
          onOpenChange={setLogTimeOpen}
          project={selectedProject}
        />

        <ModalDialog
          open={projectToDelete !== null}
          onOpenChange={(open) => {
            if (!open && !deleteProject.isPending) setProjectToDelete(null);
          }}
          title="Confirm project deletion"
          description="This action cannot be undone."
          footer={(
            <div className="flex justify-end gap-3">
              <button
                type="button"
                disabled={deleteProject.isPending}
                onClick={() => setProjectToDelete(null)}
                className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/20 dark:hover:bg-white/10"
              >
                No, keep project
              </button>
              <button
                type="button"
                disabled={deleteProject.isPending}
                onClick={() => void confirmDeleteProject()}
                className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {deleteProject.isPending ? "Deleting…" : "Yes, delete project"}
              </button>
            </div>
          )}
        >
          <p>
            Are you sure you want to delete project{" "}
            <span className="font-semibold">{projectToDelete?.name}</span>?
          </p>
        </ModalDialog>
      </div>
    </div>
  );
}

export default ProjectManagement;
