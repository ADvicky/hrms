// // // "use client"

// // // import {
// // //   UsersRound,
// // //   CircleCheck,
// // //   Plane,
// // //   ClipboardCheck,
// // //   TrendingUp,
// // //   TrendingDown,
// // //   Plus,
// // //   Edit,
// // //   Check,
// // //   FileSearch,
// // // } from "lucide-react";

// // // import React, { useState } from "react";

// // // import {
// // //   EllipsisVertical,
// // //   Pencil,
// // //   Trash2,
// // //   Eye,
// // // } from "lucide-react";

// // // import {
// // //   Menu,
// // //   MenuItem,
// // //   IconButton,
// // //   ListItemIcon,
// // //   ListItemText,
// // //   Dialog,
// // //   DialogTitle,
// // //   DialogContent,
// // //   DialogActions,
// // //   TextField,
// // //   Button,
// // // } from "@mui/material";

// // // const payrollData = [
// // //  {
// // //   id: 1,
// // //   projectname: "Dforce",
// // //   startdate: "2026-07-01",
// // //   enddate: "2026-07-31",
// // //   status: "On Track",
// // //   progress: 80,
// // // },
// // //   {
// // //    id: 2,
// // //     projectname: "AI Interview",
// // //     startdate: "July 2026",
// // //     enddate: "July 2026",
// // //     status:"In Progress",
// // //     progress:70,
// // //   },
// // //   {
// // //       id: 3,
// // //     projectname: "DHire",
// // //     startdate: "July 2026",
// // //     enddate: "July 2026",
// // //     status:"On Track",
// // //     progress:90,
// // //   },
// // //   {
// // //       id: 4,
// // //     projectname: "Eagel Vue",
// // //     startdate: "July 2026",
// // //     enddate: "July 2026",
// // //     status:"In Progress",
// // //     progress:92,
// // //   },
// // //   {
// // //      id: 5,
// // //     projectname: "Collector Studio",
// // //     startdate: "July 2026",
// // //     enddate: "July 2026",
// // //     status:"At Risk",
// // //     progress:40,
// // //   },
// // // ];
// // // const kpiData = [
// // //   {
// // //     id: 1,
// // //     title: "Total Employees",
// // //     value: 8,
// // //     percentage: 5,
// // //     status:"Active Projects",
// // //     icon: UsersRound,
// // //     trend: "up",
// // //     graph: [10, 25, 17, 22, 20, 26, 24, 30],
// // //   },
// // //   {
// // //     id: 2,
// // //     title: "Present Today",
// // //     value: 3,
// // //     percentage: 2,
// // //     status:"Completed",
// // //     icon: Check,
// // //     trend: "up",
// // //     graph: [12, 28, 17, 24, 19, 23, 26, 34],
// // //   },
// // //   {
// // //     id: 3,
// // //     title: "On Leave",
// // //     value: 1,
// // //     percentage: 1,
// // //     status:"Overdue",
// // //     icon: Plane,
// // //     trend: "up",
// // //     graph: [15, 30, 19, 27, 16, 24, 18, 32],
// // //   },
// // //   {
// // //     id: 4,
// // //     title: "Pending Approvals",
// // //     value: "75%",
// // //     percentage: 1,
// // //     status:"On Track",
// // //     icon: ClipboardCheck,
// // //     trend: "down",
// // //     graph: [12, 24, 17, 27, 16, 22, 15, 29],
// // //   },
// // // ];

// // // type Project = (typeof payrollData)[number];

// // // const emptyProject: Project = {
// // //   id: 0,
// // //   projectname: "",
// // //   startdate: "",
// // //   enddate: "",
// // //   progress: 0,
// // //   status: "On Track",
// // // };

// // // // const emptyProject: ProjectDraft = {
// // // //   id: 0,
// // // //   projectname: "",
// // // //   startdate: "",
// // // //   enddate: "",
// // // //   progress: "",
// // // //   status: "On Track",
// // // // };

// // // export default function ProjectManagement() {

// // //   type Project = (typeof payrollData)[number];

// // // const [projects, setProjects] =
// // //   useState<Project[]>(payrollData);

// // // const [anchorEl, setAnchorEl] =
// // //   useState<HTMLElement | null>(null);

// // // const [selectedProject, setSelectedProject] =
// // //   useState<Project | null>(null);

// // // const [action, setAction] =
// // //   useState<"add" |"edit" | "delete" | "view" | null>(null);

// // // // const [draft, setDraft] =
// // // //   useState<Project | null>(null);

// // // const [draft, setDraft] =
// // //   useState<Project | null>(null);

// // // // const emptyProject: Project = {
// // // //   id: 0,
// // // //   projectname: "",
// // // //   startdate: "",
// // // //   enddate: "",
// // // //   progress: 0,
// // // //   status: "On Track",
// // // // };

// // // const kpiData = [
// // //   {
// // //     id: 1,
// // //     status: "Total Projects",
// // //     value: projects.length,
// // //     icon: UsersRound,
// // //   },
// // //   {
// // //     id: 2,
// // //     status: "Completed",
// // //     value: projects.filter(
// // //       (project) => project.progress === 100
// // //     ).length,
// // //     icon: Check,
// // //   },
// // //   {
// // //     id: 3,
// // //     status: "At Risk",
// // //     value: projects.filter(
// // //       (project) => project.status === "At Risk"
// // //     ).length,
// // //     icon: Plane,
// // //   },
// // //   {
// // //     id: 4,
// // //     status: "On Track",
// // //     value: projects.length
// // //       ? `${Math.round(
// // //           (projects.filter(
// // //             (project) => project.status === "On Track"
// // //           ).length /
// // //             projects.length) *
// // //             100
// // //         )}%`
// // //       : "0%",
// // //     icon: ClipboardCheck,
// // //   },
// // // ];

// // // const handleNewProject = () => {
// // //   setSelectedProject(null);

// // //   setDraft({ ...emptyProject });

// // //   setAction("add");
// // // };

// // // const handleDeleteProject = () => {
// // //   if (!selectedProject) return;

// // //   setProjects((prev) =>
// // //     prev.filter(
// // //       (project) => project.id !== selectedProject.id
// // //     )
// // //   );

// // //   handleDialogClose();
// // // };

// // // const handleMenuOpen = (
// // //   event: React.MouseEvent<HTMLButtonElement>,
// // //   project: Project
// // // ) => {
// // //   event.stopPropagation();

// // //   setAnchorEl(event.currentTarget);

// // //   setSelectedProject(project);
// // // };

// // // const handleMenuClose = () => {
// // //   setAnchorEl(null);
// // // };

// // // const handleAction = (
// // //   type: "edit" | "delete" | "view"
// // // ) => {
// // //   if (!selectedProject) return;

// // //   if (type === "edit") {
// // //     setDraft({ ...selectedProject });
// // //   }

// // //   setAction(type);

// // //   handleMenuClose();
// // // };

// // // const handleDialogClose = () => {
// // //   setAction(null);
// // //   setDraft(null);
// // //   setSelectedProject(null);
// // // };

// // // const handleSaveProject = () => {
// // //   if (!draft) return;

// // //   // Step 1: Validate all fields

// // //   if (
// // //     !draft.projectname.trim() ||
// // //     !draft.startdate.trim() ||
// // //     !draft.enddate.trim() ||
// // //     draft.enddate < draft.startdate ||
// // //     draft.progress === "" ||
// // //     !Number.isFinite(draft.progress) ||
// // //     draft.progress < 0 ||
// // //     draft.progress > 100
// // //   ) {
// // //     return;
// // //   }

// // //   // Step 2: Convert draft into valid Project data

// // //   const projectToSave: Project = {
// // //     ...draft,
// // //     projectname: draft.projectname.trim(),
// // //     progress: draft.progress,
// // //   };

// // //   // Step 3: Add new project

// // //   if (action === "add") {
// // //     setProjects((prev) => {
// // //       const newId =
// // //         prev.length > 0
// // //           ? Math.max(...prev.map((project) => project.id)) + 1
// // //           : 1;

// // //       const newProject: Project = {
// // //         ...projectToSave,
// // //         id: newId,
// // //       };

// // //       return [...prev, newProject];
// // //     });
// // //   }

// // //   // Step 4: Update existing project

// // //   else if (action === "edit") {
// // //     setProjects((prev) =>
// // //       prev.map((project) =>
// // //         project.id === projectToSave.id
// // //           ? projectToSave
// // //           : project
// // //       )
// // //     );
// // //   }

// // //   // Step 5: Close dialog

// // //   handleDialogClose();
// // // };

// // //   return (
// // //     <div className='flex flex-col'>
// // //         {/* <div className='flex justify-end p-4'>
// // //         <button className='px-2 py-1.5 bg-secondary text-sm pointer-coarse:pointer flex gap-1 rounded-md text-white'><Plus className='w-5 h-5'/> New Project</button>
// // //         </div> */}
// // //         <div className="flex justify-end p-4">
// // //   <button
// // //     type="button"
// // //     onClick={handleNewProject}
// // //     className="
// // //       px-2 py-1.5
// // //       bg-secondary
// // //       text-sm
// // //       cursor-pointer
// // //       flex items-center gap-1
// // //       rounded-md
// // //       text-white
// // //     "
// // //   >
// // //     <Plus className="w-5 h-5" />
// // //     New Project
// // //   </button>
// // // </div>
// // //      <div className='flex flex-col'>

// // //     <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4 p-4 ">
// // //       {kpiData.map((card) => {
// // //           const Icon = card.icon;

// // //           return (
// // //               <div
// // //               key={card.id}
// // //               className="flex items-start min-h-25 min-w-0 w-full max-w-full p-4 gap-2 dark:!border dark:!border-white/15 dark:!bg-slate-700/20 dark:hover:shadow-[0_0_8px_rgba(101,168,121,0.4)] dark:!text-white flex-col justify-center  rounded-md bg-white dark:!bg-slate-500  hover:shadow-md"
// // //               >

// // //             <div className="rounded-md bg-light p-2  dark:!bg-gray-800 dark:!text-white ">
// // //               <Icon size={18} className="text-primary dark:!text-white" />
// // //             </div>
// // //             {/* <p className="text-md font-medium text-gray-700 dark:text-gray-300">
// // //       {card.title}
// // //       </p> */}

// // //  <h1 className='text-xl font-semibold'>
// // //              {card.status}
// // //            </h1>

// // //     <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:!text-white pl-4">
// // //       {card.value}
// // //     </h2>

// // //           </div>
// // //         );
// // //     })}
// // //     </div>
// // //       <div className=" p-1 sm:p-2 lg:p-4 ">
// // //         <div className="bg-white w-full rounded-md dark:!border dark:!border-white/15 dark:!bg-slate-700/20 dark:hover:shadow-[0_0_8px_rgba(101,168,121,0.4)] dark:!text-white">
// // //         <h1 className="text-xl font-bold p-6">Recent Payslips</h1>
// // //         <div className="w-full overflow-x-auto border border-gray-200 dark:border-gray-700 ">
// // //         <table className="w-full border-collapse text-left ">

// // //             <thead className="bg-gray-300 dark:bg-gray-800">
// // //                 <tr>
// // //                     <th className="px-8 py-3 text-sm font-semibold">Project Name</th>
// // //                     <th className="px-8 py-3 text-sm font-semibold">Start Date</th>
// // //                     <th className="px-8 py-3 text-sm font-semibold">End Date</th>
// // //                     <th className="px-8 py-3 text-sm font-semibold">Progress</th>
// // //                     <th className="px-8 py-3 text-sm font-semibold">Status</th>
// // //                     <th className="px-8 py-3 text-sm font-semibold">Action</th>
// // //                 </tr>
// // //             </thead>
// // //             <tbody>

// // //                    {projects.map( (pay) => {
// // // return(
// // //     <tr key={pay.id} className="border-t text-left border-gray-200  dark:border-gray-700 hover:bg-gray-300/30">
// // //     <td  className="px-8 py-3">
// // //         {pay.projectname}

// // //                     </td>
// // //     <td  className="px-8 py-3 ">
// // //         {pay.startdate}

// // //                     </td>
// // //     <td  className="px-8 py-3 ">
// // //         {pay.enddate}

// // //                     </td>
// // //        <td className="px-4 py-3 text-sm text-gray-700 dark:!text-gray-300">
// // //                   {/* <progress value={request.progress} /> <span>{request.progress}%</span> */}
// // //                    <div  className="flex gap-5">

// // //       {/* <progress id="file-progress" value={request.progress} max={100} className="rounded-md"/> */}
// // //       <progress
// // //   id="file-progress"
// // //   value={pay.progress}
// // //   max={100}

// // //   className={`
// // //     w-full h-3 appearance-none
// // //     rounded-md overflow-hidden

// // //     [&::-webkit-progress-bar]:bg-gray-200
// // //     dark:[&::-webkit-progress-bar]:bg-gray-400

// // //     [&::-webkit-progress-bar]:rounded-md
// // //     [&::-webkit-progress-value]:rounded-md
// // //     [&::-moz-progress-bar]:rounded-md

// // //     ${
// // //       pay.status === "At Risk"
// // //         ? `
// // //           [&::-webkit-progress-value]:bg-destructive
// // //           dark:[&::-webkit-progress-value]:bg-destructive/90
// // //           [&::-moz-progress-bar]:bg-destructive
// // //           dark:[&::-moz-progress-bar]:bg-destructive/90
// // //         `
// // //         : pay.status === "In Progress"
// // //           ? `
// // //             [&::-webkit-progress-value]:bg-warning
// // //             dark:[&::-webkit-progress-value]:bg-warning/70
// // //             [&::-moz-progress-bar]:bg-warning
// // //             dark:[&::-moz-progress-bar]:bg-warning/70
// // //           `
// // //           : `
// // //             [&::-webkit-progress-value]:bg-secondary
// // //             dark:[&::-webkit-progress-value]:bg-secondary/70
// // //             [&::-moz-progress-bar]:bg-secondary
// // //             dark:[&::-moz-progress-bar]:bg-secondary/70
// // //           `
// // //     }
// // //   `}
// // // />
// // //       <span>{pay.progress}%</span>
// // //     </div>
// // //                 </td>
// // //          <td className="px-0.5 py-1 w-30 text-center">
// // //   <span
// // //    className={`
// // //   inline-flex items-center justify-center
// // //   rounded-full px-3 py-1
// // //   text-xs font-medium whitespace-nowrap

// // //   ${
// // //     pay.status === "At Risk"
// // //       ? "bg-red-100 text-red-700 dark:bg-red-100/95 dark:text-red-800"
// // //       : pay.status === "In Progress"
// // //         ? "bg-warning-100 text-warning-700 dark:bg-warning/35 dark:text-warning"
// // //         : "bg-green-100 text-green-700 dark:bg-green-200/85 dark:text-secondary"
// // //   }
// // // `}
// // //   >
// // //     {pay.status}
// // //   </span>
// // // </td>
// // //                      {/* <td className="px-8 py-3 ">
// // //                         <div className='flex gap-1'>
// // //         <button className="rounded-md bg-secondary px-1.5 py-1.5 text-white hover:bg-green-700 cursor-pointer">

// // //           <Pencil className='w-4 h-4'/>
// // //         </button>
// // //         <button className="rounded-md bg-secondary px-2 py-1  text-white hover:bg-green-700 cursor-pointer">
// // //           <FileSearch className='w-4 h-4'/>
// // //         </button>
// // //         </div>
// // //       </td> */}
// // //       <td className="px-8 py-3 text-center">

// // //   <IconButton
// // //     aria-label={`Actions for ${pay.projectname}`}
// // //     onClick={(event) => handleMenuOpen(event, pay)}
// // //     className="!text-gray-700 dark:!text-white"
// // //     size="small"
// // //   >
// // //     <EllipsisVertical size={20} />
// // //   </IconButton>

// // // </td>
// // //             </tr>

// // // )
// // //                    })
// // // }

// // //             </tbody>
// // //         </table>
// // //         </div>
// // //     </div>
// // //     </div>
// // //         </div>

// // //         <Menu
// // //   anchorEl={anchorEl}
// // //   open={Boolean(anchorEl)}
// // //   onClose={handleMenuClose}

// // //   anchorOrigin={{
// // //     vertical: "bottom",
// // //     horizontal: "right",
// // //   }}

// // //   transformOrigin={{
// // //     vertical: "top",
// // //     horizontal: "right",
// // //   }}

// // //   slotProps={{
// // //     paper: {
// // //       sx: {
// // //         minWidth: 150,
// // //         borderRadius: 2,
// // //         backgroundColor: "background.paper",
// // //         color: "text.primary",
// // //       },
// // //     },
// // //   }}
// // // >

// // //   {/* Edit */}

// // //   <MenuItem onClick={() => handleAction("edit")}>

// // //     <ListItemIcon>
// // //       <Pencil size={17} />
// // //     </ListItemIcon>

// // //     <ListItemText primary="Edit" />

// // //   </MenuItem>

// // //   <MenuItem
// // //     onClick={() => handleAction("delete")}
// // //     sx={{ color: "error.main" }}
// // //   >

// // //     <ListItemIcon sx={{ color: "error.main" }}>
// // //       <Trash2 size={17} />
// // //     </ListItemIcon>

// // //     <ListItemText primary="Delete" />

// // //   </MenuItem>

// // //   {/* View */}

// // //   <MenuItem onClick={() => handleAction("view")}>

// // //     <ListItemIcon>
// // //       <Eye size={17} />
// // //     </ListItemIcon>

// // //     <ListItemText primary="View" />

// // //   </MenuItem>

// // // </Menu>

// // // <Dialog
// // //   open={action === "add" || action === "edit"}
// // //   onClose={handleDialogClose}
// // //   fullWidth
// // //   maxWidth="sm"
// // // >
// // //   <DialogTitle>
// // //     {action === "add" ? "New Project" : "Edit Project"}
// // //   </DialogTitle>

// // //   <DialogContent dividers>

// // //     {draft && (
// // //       <div className="flex flex-col gap-5 py-3">

// // //         <TextField
// // //           label="Project Name"
// // //           fullWidth
// // //           required
// // //           size="small"
// // //           value={draft.projectname}
// // //           onChange={(e) =>
// // //             setDraft({
// // //               ...draft,
// // //               projectname: e.target.value,
// // //             })
// // //           }
// // //         />

// // //         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

// // //         <TextField
// // //   label="Start Date"
// // //   type="date"
// // //   fullWidth
// // //   required
// // //   size="small"
// // //   value={draft.startdate}
// // //   slotProps={{
// // //     inputLabel: {
// // //       shrink: true,
// // //     },
// // //   }}
// // //   onChange={(e) =>
// // //     setDraft({
// // //       ...draft,
// // //       startdate: e.target.value,
// // //     })
// // //   }
// // // />

// // //          <TextField
// // //   label="End Date"
// // //   type="date"
// // //   fullWidth
// // //   required
// // //   size="small"
// // //   value={draft.enddate}
// // //   slotProps={{
// // //     inputLabel: {
// // //       shrink: true,
// // //     },
// // //     htmlInput: {
// // //       min: draft.startdate || undefined,
// // //     },
// // //   }}
// // //   onChange={(e) =>
// // //     setDraft({
// // //       ...draft,
// // //       enddate: e.target.value,
// // //     })
// // //   }
// // // />

// // //         </div>

// // //         {/* <TextField
// // //           label="Progress (%)"
// // //           type="number"
// // //           fullWidth
// // //           size="small"
// // //           value={draft.progress}
// // //           slotProps={{
// // //             htmlInput: {
// // //               min: 0,
// // //               max: 100,
// // //             },
// // //           }}
// // //           onChange={(e) =>
// // //             setDraft({
// // //               ...draft,
// // //               progress: Number(e.target.value),
// // //             })
// // //           }
// // //         /> */}
// // //   <TextField
// // //   label="Progress (%)"
// // //   type="number"
// // //   fullWidth
// // //   size="small"
// // //   value={draft.progress}
// // //   slotProps={{
// // //     htmlInput: {
// // //       min: 0,
// // //       max: 100,
// // //     },
// // //   }}
// // //   onChange={(e) =>
// // //     setDraft({
// // //       ...draft,
// // //       progress:
// // //         e.target.value === ""
// // //           ? ""
// // //           : Number(e.target.value),
// // //     })
// // //   }
// // // />

// // //         <div className="flex items-center gap-3">

// // //   <div className="w-full h-2 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">

// // //     <div
// // //       className="h-full bg-secondary rounded-full transition-all duration-300"
// // //       style={{
// // //         width: `${Math.min(
// // //           100,
// // //           Math.max(0, Number(draft.progress))
// // //         )}%`,
// // //       }}
// // //     />

// // //   </div>

// // //   <span className="text-sm">
// // //     {Number(draft.progress)}%
// // //   </span>

// // // </div>

// // //         <TextField
// // //           select
// // //           label="Status"
// // //           fullWidth
// // //           size="small"
// // //           value={draft.status}
// // //           onChange={(e) =>
// // //             setDraft({
// // //               ...draft,
// // //               status: e.target.value,
// // //             })
// // //           }
// // //         >

// // //           <MenuItem value="On Track">
// // //             On Track
// // //           </MenuItem>

// // //           <MenuItem value="In Progress">
// // //             In Progress
// // //           </MenuItem>

// // //           <MenuItem value="At Risk">
// // //             At Risk
// // //           </MenuItem>

// // //         </TextField>

// // //       </div>
// // //     )}

// // //   </DialogContent>

// // //   <DialogActions sx={{ padding: 2 }}>

// // //     <Button
// // //       onClick={handleDialogClose}
// // //       color="inherit"
// // //     >
// // //       Cancel
// // //     </Button>

// // //     <button
// // //       type="button"
// // //       onClick={handleSaveProject}
// // //    disabled={
// // //   !draft ||
// // //   !draft.projectname.trim() ||
// // //   !draft.startdate.trim() ||
// // //   !draft.enddate.trim() ||
// // //   draft.enddate < draft.startdate ||
// // //   draft.progress === "" ||
// // //   !Number.isFinite(draft.progress) ||
// // //   draft.progress < 0 ||
// // //   draft.progress > 100
// // // }
// // //       className="
// // //         bg-secondary
// // //         text-white
// // //         rounded-md
// // //         px-4 py-2
// // //         text-sm
// // //         cursor-pointer
// // //         disabled:opacity-50
// // //         disabled:cursor-not-allowed
// // //       "
// // //     >
// // //       {action === "add"
// // //         ? "Create Project"
// // //         : "Save Changes"}
// // //     </button>

// // //   </DialogActions>

// // // </Dialog>

// // // <Dialog
// // //   open={action === "delete"}
// // //   onClose={handleDialogClose}
// // //   fullWidth
// // //   maxWidth="xs"
// // // >

// // //   <DialogTitle>Delete Project</DialogTitle>

// // //   <DialogContent>

// // //     Are you sure you want to delete{" "}

// // //     <strong>
// // //       {selectedProject?.projectname}
// // //     </strong>

// // //     ?

// // //   </DialogContent>

// // //   <DialogActions>

// // //     <Button onClick={handleDialogClose}>
// // //       Cancel
// // //     </Button>

// // //     <Button
// // //       color="error"
// // //       variant="contained"
// // //       onClick={handleDeleteProject}
// // //     >
// // //       Delete
// // //     </Button>

// // //   </DialogActions>

// // // </Dialog>

// // // <Dialog
// // //   open={action === "view"}
// // //   onClose={handleDialogClose}
// // //   fullWidth
// // //   maxWidth="sm"
// // // >

// // //   <DialogTitle>Project Details</DialogTitle>

// // //   <DialogContent dividers>

// // //     {selectedProject && (
// // //       <div className="flex flex-col gap-4 py-3">

// // //         <div className="grid grid-cols-[120px_1fr] gap-2">
// // //           <span className="text-gray-500">
// // //             Project Name
// // //           </span>
// // //           <span>{selectedProject.projectname}</span>
// // //         </div>

// // //         <div className="grid grid-cols-[120px_1fr] gap-2">
// // //           <span className="text-gray-500">
// // //             Start Date
// // //           </span>
// // //           <span>{selectedProject.startdate}</span>
// // //         </div>

// // //         <div className="grid grid-cols-[120px_1fr] gap-2">
// // //           <span className="text-gray-500">
// // //             End Date
// // //           </span>
// // //           <span>{selectedProject.enddate}</span>
// // //         </div>

// // //         <div className="grid grid-cols-[120px_1fr] gap-2">
// // //           <span className="text-gray-500">
// // //             Status
// // //           </span>
// // //           <span>{selectedProject.status}</span>
// // //         </div>

// // //  <div className="grid grid-cols-[120px_1fr] gap-2">
// // //           <span className="text-gray-500">
// // //             Progress
// // //           </span>
// // //           <span>{selectedProject.progress}%</span>
// // //         </div>
// // //         <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">

// // //           <div
// // //             className="h-full bg-secondary rounded-full"
// // //             style={{
// // //               width: `${selectedProject.progress}%`,
// // //             }}
// // //           />

// // //         </div>

// // //       </div>
// // //     )}

// // //   </DialogContent>

// // //   <DialogActions>

// // //     <Button onClick={handleDialogClose}>
// // //       Close
// // //     </Button>

// // //   </DialogActions>

// // // </Dialog>
// // //         </div>
// // //   )
// // // }

// // "use client";

// // import React, { useState } from "react";

// // import {
// //   UsersRound,
// //   Check,
// //   Plane,
// //   ClipboardCheck,
// //   Plus,
// //   EllipsisVertical,
// //   Pencil,
// //   Trash2,
// //   Eye,
// // } from "lucide-react";

// // import {
// //   Menu,
// //   MenuItem,
// //   IconButton,
// //   ListItemIcon,
// //   ListItemText,
// //   Dialog,
// //   DialogTitle,
// //   DialogContent,
// //   DialogActions,
// //   TextField,
// //   Button,
// // } from "@mui/material";

// // type Project = {
// //   id: number;
// //   projectname: string;
// //   startdate: string;
// //   enddate: string;
// //   status: string;
// //   progress: number;
// // };

// // type ProjectDraft = Omit<Project, "progress"> & {
// //   progress: number | "";
// // };

// // type ProjectAction =
// //   | "add"
// //   | "edit"
// //   | "delete"
// //   | "view"
// //   | null;

// // const projectData: Project[] = [
// //   {
// //     id: 1,
// //     projectname: "Dforce",
// //     startdate: "2026-07-01",
// //     enddate: "2026-07-31",
// //     status: "On Track",
// //     progress: 80,
// //   },
// //   {
// //     id: 2,
// //     projectname: "AI Interview",
// //     startdate: "2026-07-01",
// //     enddate: "2026-07-31",
// //     status: "In Progress",
// //     progress: 70,
// //   },
// //   {
// //     id: 3,
// //     projectname: "DHire",
// //     startdate: "2026-07-01",
// //     enddate: "2026-07-31",
// //     status: "On Track",
// //     progress: 90,
// //   },
// //   {
// //     id: 4,
// //     projectname: "Eagel Vue",
// //     startdate: "2026-07-01",
// //     enddate: "2026-07-31",
// //     status: "In Progress",
// //     progress: 92,
// //   },
// //   {
// //     id: 5,
// //     projectname: "Collector Studio",
// //     startdate: "2026-07-01",
// //     enddate: "2026-07-31",
// //     status: "At Risk",
// //     progress: 40,
// //   },
// // ];

// // const emptyProject: ProjectDraft = {
// //   id: 0,
// //   projectname: "",
// //   startdate: "",
// //   enddate: "",
// //   progress: "",
// //   status: "On Track",
// // };

// // export default function ProjectManagement() {

// //   const [projects, setProjects] =
// //     useState<Project[]>(projectData);

// //   const [anchorEl, setAnchorEl] =
// //     useState<HTMLElement | null>(null);

// //   const [selectedProject, setSelectedProject] =
// //     useState<Project | null>(null);

// //   const [action, setAction] =
// //     useState<ProjectAction>(null);

// //   const [draft, setDraft] =
// //     useState<ProjectDraft | null>(null);

// //   const kpiData = [
// //     {
// //       id: 1,
// //       status: "Total Projects",
// //       value: projects.length,
// //       icon: UsersRound,
// //     },
// //     {
// //       id: 2,
// //       status: "Completed",
// //       value: projects.filter(
// //         (project) => project.progress === 100
// //       ).length,
// //       icon: Check,
// //     },
// //     {
// //       id: 3,
// //       status: "At Risk",
// //       value: projects.filter(
// //         (project) => project.status === "At Risk"
// //       ).length,
// //       icon: Plane,
// //     },
// //     {
// //       id: 4,
// //       status: "On Track",
// //       value:
// //         projects.length > 0
// //           ? `${Math.round(
// //               (projects.filter(
// //                 (project) =>
// //                   project.status === "On Track"
// //               ).length /
// //                 projects.length) *
// //                 100
// //             )}%`
// //           : "0%",
// //       icon: ClipboardCheck,
// //     },
// //   ];

// //   const handleNewProject = () => {
// //     setAnchorEl(null);
// //     setSelectedProject(null);
// //     setDraft({ ...emptyProject });
// //     setAction("add");
// //   };

// //   const handleMenuOpen = (
// //     event: React.MouseEvent<HTMLButtonElement>,
// //     project: Project
// //   ) => {
// //     event.stopPropagation();

// //     setAnchorEl(event.currentTarget);
// //     setSelectedProject(project);
// //   };

// //   const handleMenuClose = () => {
// //     setAnchorEl(null);
// //   };

// //   const handleAction = (
// //     type: "edit" | "delete" | "view"
// //   ) => {
// //     if (!selectedProject) return;

// //     if (type === "edit") {
// //       setDraft({ ...selectedProject });
// //     }

// //     setAction(type);
// //     handleMenuClose();
// //   };

// //   const handleDialogClose = () => {
// //     setAction(null);
// //     setDraft(null);
// //     setSelectedProject(null);
// //   };

// //   const isFormValid =
// //     draft !== null &&
// //     draft.projectname.trim() !== "" &&
// //     draft.startdate !== "" &&
// //     draft.enddate !== "" &&
// //     draft.enddate >= draft.startdate &&
// //     draft.progress !== "" &&
// //     Number.isFinite(draft.progress) &&
// //     draft.progress >= 0 &&
// //     draft.progress <= 100;

// //   const handleSaveProject = () => {
// //     if (!draft || !isFormValid) return;

// //     if (action !== "add" && action !== "edit") {
// //       return;
// //     }

// //     const projectToSave: Project = {
// //       ...draft,
// //       projectname: draft.projectname.trim(),
// //       progress: Number(draft.progress),
// //     };

// //     if (action === "add") {
// //       setProjects((prev) => {
// //         const newId =
// //           prev.length > 0
// //             ? Math.max(
// //                 ...prev.map((project) => project.id)
// //               ) + 1
// //             : 1;

// //         const newProject: Project = {
// //           ...projectToSave,
// //           id: newId,
// //         };

// //         return [...prev, newProject];
// //       });
// //     }

// //     else if (action === "edit") {
// //       setProjects((prev) =>
// //         prev.map((project) =>
// //           project.id === projectToSave.id
// //             ? projectToSave
// //             : project
// //         )
// //       );
// //     }

// //     handleDialogClose();
// //   };

// //   const handleDeleteProject = () => {
// //     if (!selectedProject) return;

// //     setProjects((prev) =>
// //       prev.filter(
// //         (project) => project.id !== selectedProject.id
// //       )
// //     );

// //     handleDialogClose();
// //   };

// //   const getProgressColor = (status: string) => {
// //     if (status === "At Risk") {
// //       return "bg-destructive";
// //     }

// //     if (status === "In Progress") {
// //       return "bg-warning";
// //     }

// //     return "bg-secondary";
// //   };

// //   const getStatusColor = (status: string) => {
// //     if (status === "At Risk") {
// //       return `
// //         bg-red-100 text-red-700
// //         dark:bg-red-900/40 dark:text-red-300
// //       `;
// //     }

// //     if (status === "In Progress") {
// //       return `
// //         bg-yellow-100 text-yellow-700
// //         dark:bg-yellow-900/40 dark:text-yellow-300
// //       `;
// //     }

// //     return `
// //       bg-green-100 text-green-700
// //       dark:bg-green-900/40 dark:text-green-300
// //     `;
// //   };

// //   const previewProgress = Math.min(
// //     100,
// //     Math.max(0, Number(draft?.progress ?? 0))
// //   );

// //   return (
// //     <div className="flex flex-col w-full min-w-0">

// //       <div className="flex flex-wrap items-center justify-between gap-3 p-4">

// //         <h1 className="text-2xl font-bold dark:text-white">
// //           Project Management
// //         </h1>

// //         <button
// //           type="button"
// //           onClick={handleNewProject}
// //           className="
// //             px-3 py-2
// //             bg-secondary
// //             text-sm
// //             cursor-pointer
// //             flex items-center gap-1
// //             rounded-md
// //             text-white
// //           "
// //         >
// //           <Plus size={18} />
// //           New Project
// //         </button>

// //       </div>

// //       <div
// //         className="
// //           grid grid-cols-1
// //           sm:grid-cols-2 xl:grid-cols-4
// //           gap-2 p-4
// //         "
// //       >
// //         {kpiData.map((card) => {
// //           const Icon = card.icon;

// //           return (
// //             <div
// //               key={card.id}
// //               className="
// //                 flex flex-col items-start
// //                 justify-center
// //                 min-h-25 min-w-0 w-full
// //                 p-4 gap-2
// //                 rounded-md
// //                 bg-white
// //                 border border-gray-200
// //                 dark:border-white/15
// //                 dark:bg-slate-700/20
// //                 dark:text-white
// //                 hover:shadow-md
// //                 dark:hover:shadow-[0_0_8px_rgba(101,168,121,0.4)]
// //               "
// //             >
// //               <div
// //                 className="
// //                   rounded-md bg-light p-2
// //                   dark:bg-gray-800
// //                   dark:text-white
// //                 "
// //               >
// //                 <Icon
// //                   size={18}
// //                   className="text-primary dark:text-white"
// //                 />
// //               </div>

// //               <h2 className="text-xl font-semibold">
// //                 {card.status}
// //               </h2>

// //               <h3
// //                 className="
// //                   mt-3 text-3xl font-bold
// //                   text-gray-900
// //                   dark:text-white
// //                   pl-4
// //                 "
// //               >
// //                 {card.value}
// //               </h3>
// //             </div>
// //           );
// //         })}
// //       </div>

// //       <div className="p-1 sm:p-2 lg:p-4 min-w-0">

// //         <div
// //           className="
// //             bg-white w-full rounded-md
// //             border border-gray-200
// //             dark:border-white/15
// //             dark:bg-slate-700/20
// //             dark:text-white
// //           "
// //         >
// //           <h2 className="text-xl font-bold p-6">
// //             Recent Projects
// //           </h2>

// //           <div
// //             className="
// //               w-full overflow-x-auto
// //               border-t border-gray-200
// //               dark:border-gray-700
// //             "
// //           >
// //             <table
// //               className="
// //                 w-full min-w-[850px]
// //                 border-collapse text-left
// //               "
// //             >

// //               <thead className="bg-gray-200 dark:bg-gray-800">
// //                 <tr>
// //                   <th className="px-8 py-3 text-sm font-semibold">
// //                     Project Name
// //                   </th>

// //                   <th className="px-8 py-3 text-sm font-semibold">
// //                     Start Date
// //                   </th>

// //                   <th className="px-8 py-3 text-sm font-semibold">
// //                     End Date
// //                   </th>

// //                   <th className="px-8 py-3 text-sm font-semibold">
// //                     Progress
// //                   </th>

// //                   <th className="px-8 py-3 text-sm font-semibold text-center">
// //                     Status
// //                   </th>

// //                   <th className="px-8 py-3 text-sm font-semibold text-center">
// //                     Action
// //                   </th>
// //                 </tr>
// //               </thead>

// //               <tbody>
// //                 {projects.map((project) => (
// //                   <tr
// //                     key={project.id}
// //                     className="
// //                       border-t border-gray-200
// //                       dark:border-gray-700
// //                       hover:bg-gray-300/30
// //                       dark:hover:bg-gray-700/30
// //                     "
// //                   >

// //                     <td className="px-8 py-4 whitespace-nowrap">
// //                       {project.projectname}
// //                     </td>

// //                     <td className="px-8 py-4 whitespace-nowrap">
// //                       {project.startdate}
// //                     </td>

// //                     <td className="px-8 py-4 whitespace-nowrap">
// //                       {project.enddate}
// //                     </td>

// //                     <td className="px-4 py-4">
// //                       <div className="flex items-center gap-3 min-w-[150px]">

// //                         <div
// //                           className="
// //                             w-full h-3
// //                             bg-gray-200
// //                             dark:bg-gray-700
// //                             rounded-full
// //                             overflow-hidden
// //                           "
// //                         >
// //                           <div
// //                             className={`
// //                               h-full rounded-full
// //                               transition-all duration-300
// //                               ${getProgressColor(
// //                                 project.status
// //                               )}
// //                             `}
// //                             style={{
// //                               width: `${project.progress}%`,
// //                             }}
// //                           />
// //                         </div>

// //                         <span className="text-sm whitespace-nowrap">
// //                           {project.progress}%
// //                         </span>

// //                       </div>
// //                     </td>

// //                     <td className="px-4 py-4 text-center">
// //                       <span
// //                         className={`
// //                           inline-flex
// //                           items-center justify-center
// //                           rounded-full px-3 py-1
// //                           text-xs font-medium
// //                           whitespace-nowrap
// //                           ${getStatusColor(project.status)}
// //                         `}
// //                       >
// //                         {project.status}
// //                       </span>
// //                     </td>

// //                     <td className="px-8 py-4 text-center">

// //                       <IconButton
// //                         aria-label={`Actions for ${project.projectname}`}
// //                         onClick={(event) =>
// //                           handleMenuOpen(event, project)
// //                         }
// //                         className="!text-gray-700 dark:!text-white"
// //                         size="small"
// //                       >
// //                         <EllipsisVertical size={20} />
// //                       </IconButton>

// //                     </td>
// //                   </tr>
// //                 ))}

// //                 {/* Empty Table */}

// //                 {projects.length === 0 && (
// //                   <tr>
// //                     <td
// //                       colSpan={6}
// //                       className="
// //                         text-center p-10
// //                         text-gray-500
// //                         dark:text-gray-400
// //                       "
// //                     >
// //                       No projects available.
// //                     </td>
// //                   </tr>
// //                 )}
// //               </tbody>
// //             </table>
// //           </div>
// //         </div>
// //       </div>

// //       <Menu
// //         anchorEl={anchorEl}
// //         open={Boolean(anchorEl)}
// //         onClose={handleMenuClose}
// //         anchorOrigin={{
// //           vertical: "bottom",
// //           horizontal: "right",
// //         }}
// //         transformOrigin={{
// //           vertical: "top",
// //           horizontal: "right",
// //         }}
// //         slotProps={{
// //           paper: {
// //             sx: {
// //               minWidth: 150,
// //               borderRadius: 2,
// //               backgroundColor: "background.paper",
// //               color: "text.primary",
// //             },
// //           },
// //         }}
// //       >

// //         <MenuItem onClick={() => handleAction("edit")}>

// //           <ListItemIcon>
// //             <Pencil size={17} />
// //           </ListItemIcon>

// //           <ListItemText primary="Edit" />

// //         </MenuItem>

// //         <MenuItem onClick={() => handleAction("view")}>

// //           <ListItemIcon>
// //             <Eye size={17} />
// //           </ListItemIcon>

// //           <ListItemText primary="View" />

// //         </MenuItem>

// //         <MenuItem
// //           onClick={() => handleAction("delete")}
// //           sx={{ color: "error.main" }}
// //         >
// //           <ListItemIcon sx={{ color: "error.main" }}>
// //             <Trash2 size={17} />
// //           </ListItemIcon>

// //           <ListItemText primary="Delete" />

// //         </MenuItem>
// //       </Menu>

// //       <Dialog
// //         open={action === "add" || action === "edit"}
// //         onClose={handleDialogClose}
// //         fullWidth
// //         maxWidth="sm"
// //       >
// //         <DialogTitle>
// //           {action === "add"
// //             ? "New Project"
// //             : "Edit Project"}
// //         </DialogTitle>

// //         <DialogContent dividers>

// //           {draft && (
// //             <div className="flex flex-col gap-5 py-3">

// //               <TextField
// //                 label="Project Name"
// //                 fullWidth
// //                 required
// //                 size="small"
// //                 value={draft.projectname}
// //                 onChange={(e) =>
// //                   setDraft({
// //                     ...draft,
// //                     projectname: e.target.value,
// //                   })
// //                 }
// //               />

// //               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

// //                 <TextField
// //                   label="Start Date"
// //                   type="date"
// //                   fullWidth
// //                   required
// //                   size="small"
// //                   value={draft.startdate}
// //                   slotProps={{
// //                     inputLabel: {
// //                       shrink: true,
// //                     },
// //                   }}
// //                   onChange={(e) =>
// //                     setDraft({
// //                       ...draft,
// //                       startdate: e.target.value,
// //                     })
// //                   }
// //                 />

// //                 <TextField
// //                   label="End Date"
// //                   type="date"
// //                   fullWidth
// //                   required
// //                   size="small"
// //                   value={draft.enddate}
// //                   slotProps={{
// //                     inputLabel: {
// //                       shrink: true,
// //                     },
// //                     htmlInput: {
// //                       min: draft.startdate || undefined,
// //                     },
// //                   }}
// //                   error={
// //                     draft.startdate !== "" &&
// //                     draft.enddate !== "" &&
// //                     draft.enddate < draft.startdate
// //                   }
// //                   helperText={
// //                     draft.startdate !== "" &&
// //                     draft.enddate !== "" &&
// //                     draft.enddate < draft.startdate
// //                       ? "End date must not be before start date"
// //                       : ""
// //                   }
// //                   onChange={(e) =>
// //                     setDraft({
// //                       ...draft,
// //                       enddate: e.target.value,
// //                     })
// //                   }
// //                 />

// //               </div>

// //               <TextField
// //                 label="Progress (%)"
// //                 type="number"
// //                 fullWidth
// //                 required
// //                 size="small"
// //                 value={draft.progress}
// //                 placeholder="Enter progress"
// //                 slotProps={{
// //                   htmlInput: {
// //                     min: 0,
// //                     max: 100,
// //                     step: "any",
// //                   },
// //                 }}
// //                 error={
// //                   draft.progress !== "" &&
// //                   (
// //                     !Number.isFinite(draft.progress) ||
// //                     draft.progress < 0 ||
// //                     draft.progress > 100
// //                   )
// //                 }
// //                 helperText={
// //                   draft.progress !== "" &&
// //                   (
// //                     !Number.isFinite(draft.progress) ||
// //                     draft.progress < 0 ||
// //                     draft.progress > 100
// //                   )
// //                     ? "Progress must be between 0 and 100"
// //                     : ""
// //                 }
// //                 onChange={(e) =>
// //                   setDraft({
// //                     ...draft,
// //                     progress:
// //                       e.target.value === ""
// //                         ? ""
// //                         : Number(e.target.value),
// //                   })
// //                 }
// //               />

// //               <div className="flex items-center gap-3">

// //                 <div
// //                   className="
// //                     w-full h-2
// //                     rounded-full
// //                     bg-gray-200
// //                     dark:bg-gray-700
// //                     overflow-hidden
// //                   "
// //                 >
// //                   <div
// //                     className={`
// //                       h-full rounded-full
// //                       transition-all duration-300
// //                       ${getProgressColor(draft.status)}
// //                     `}
// //                     style={{
// //                       width: `${previewProgress}%`,
// //                     }}
// //                   />
// //                 </div>

// //                 <span className="text-sm">
// //                   {previewProgress}%
// //                 </span>

// //               </div>

// //               <TextField
// //                 select
// //                 label="Status"
// //                 fullWidth
// //                 size="small"
// //                 value={draft.status}
// //                 onChange={(e) =>
// //                   setDraft({
// //                     ...draft,
// //                     status: e.target.value,
// //                   })
// //                 }
// //               >
// //                 <MenuItem value="On Track">
// //                   On Track
// //                 </MenuItem>

// //                 <MenuItem value="In Progress">
// //                   In Progress
// //                 </MenuItem>

// //                 <MenuItem value="At Risk">
// //                   At Risk
// //                 </MenuItem>

// //               </TextField>
// //             </div>
// //           )}

// //         </DialogContent>

// //         <DialogActions sx={{ padding: 2 }}>

// //           <Button
// //             onClick={handleDialogClose}
// //             color="inherit"
// //           >
// //             Cancel
// //           </Button>

// //           <button
// //             type="button"
// //             onClick={handleSaveProject}
// //             disabled={!isFormValid}
// //             className="
// //               bg-secondary text-white
// //               rounded-md px-4 py-2
// //               text-sm cursor-pointer
// //               disabled:opacity-50
// //               disabled:cursor-not-allowed
// //             "
// //           >
// //             {action === "add"
// //               ? "Create Project"
// //               : "Save Changes"}
// //           </button>

// //         </DialogActions>
// //       </Dialog>

// //       <Dialog
// //         open={action === "delete"}
// //         onClose={handleDialogClose}
// //         fullWidth
// //         maxWidth="xs"
// //       >
// //         <DialogTitle>
// //           Delete Project
// //         </DialogTitle>

// //         <DialogContent>
// //           Are you sure you want to delete{" "}

// //           <strong>
// //             {selectedProject?.projectname}
// //           </strong>

// //           ?

// //           <p className="text-sm text-gray-500 mt-2">
// //             This action cannot be undone.
// //           </p>
// //         </DialogContent>

// //         <DialogActions>

// //           <Button
// //             onClick={handleDialogClose}
// //             color="inherit"
// //           >
// //             Cancel
// //           </Button>

// //           <Button
// //             color="error"
// //             variant="contained"
// //             onClick={handleDeleteProject}
// //           >
// //             Delete
// //           </Button>

// //         </DialogActions>
// //       </Dialog>

// //       <Dialog
// //         open={action === "view"}
// //         onClose={handleDialogClose}
// //         fullWidth
// //         maxWidth="sm"
// //       >
// //         <DialogTitle>
// //           Project Details
// //         </DialogTitle>

// //         <DialogContent dividers>

// //           {selectedProject && (
// //             <div className="flex flex-col gap-4 py-3">

// //               <div className="grid grid-cols-[120px_minmax(0,1fr)] gap-2">

// //                 <span className="text-gray-500 dark:text-gray-400">
// //                   Project Name
// //                 </span>

// //                 <span className="break-words">
// //                   {selectedProject.projectname}
// //                 </span>

// //               </div>

// //               <div className="grid grid-cols-[120px_1fr] gap-2">

// //                 <span className="text-gray-500 dark:text-gray-400">
// //                   Start Date
// //                 </span>

// //                 <span>
// //                   {selectedProject.startdate}
// //                 </span>

// //               </div>

// //               <div className="grid grid-cols-[120px_1fr] gap-2">

// //                 <span className="text-gray-500 dark:text-gray-400">
// //                   End Date
// //                 </span>

// //                 <span>
// //                   {selectedProject.enddate}
// //                 </span>

// //               </div>

// //               <div className="grid grid-cols-[120px_1fr] gap-2">

// //                 <span className="text-gray-500 dark:text-gray-400">
// //                   Status
// //                 </span>

// //                 <div>
// //                   <span
// //                     className={`
// //                       inline-flex rounded-full
// //                       px-3 py-1 text-xs font-medium
// //                       ${getStatusColor(
// //                         selectedProject.status
// //                       )}
// //                     `}
// //                   >
// //                     {selectedProject.status}
// //                   </span>
// //                 </div>

// //               </div>

// //               <div className="grid grid-cols-[120px_1fr] gap-2">

// //                 <span className="text-gray-500 dark:text-gray-400">
// //                   Progress
// //                 </span>

// //                 <span>
// //                   {selectedProject.progress}%
// //                 </span>

// //               </div>

// //               <div
// //                 className="
// //                   w-full h-3
// //                   bg-gray-200 dark:bg-gray-700
// //                   rounded-full overflow-hidden
// //                 "
// //               >
// //                 <div
// //                   className={`
// //                     h-full rounded-full
// //                     ${getProgressColor(
// //                       selectedProject.status
// //                     )}
// //                   `}
// //                   style={{
// //                     width: `${selectedProject.progress}%`,
// //                   }}
// //                 />
// //               </div>

// //             </div>
// //           )}

// //         </DialogContent>

// //         <DialogActions>
// //           <Button onClick={handleDialogClose}>
// //             Close
// //           </Button>
// //         </DialogActions>
// //       </Dialog>

// //     </div>
// //   );
// // }

// // import React from 'react'
// // import Header from '../components/projectManagement/Header'
// // import { IdCard } from 'lucide-react'

// // function ProjectManagement() {
// //   return (
// //     <div className='w-full '>
// //       <div className='flex flex-col p-4'>
// //           <div className="space-y-2">
// //             <h1 className="
// //               text-2xl
// //               sm:text-3xl
// //               lg:text-4xl
// //               font-black
// //             ">
// //               Create New Project
// //             </h1>

// //             <p className="
// //               text-sm
// //               sm:text-base
// //               lg:text-lg
// //               text-gray-500
// //               dark:text-gray-400
// //             ">
// //               Configure the client engagement, budget allocations,
// //               team staffing, and timesheet governance.
// //             </p>
// //           </div>
// //         <div className="
// //             w-full min-w-0
// //             p-4 sm:p-6 lg:p-8
// //             bg-white
// //             dark:bg-slate-900
// //             rounded-xl
// //             pt-10
// //             border border-gray-200
// //             dark:border-white/15
// //           ">

// //             <Header
// //               title="Basic Information"
// //               subtitle="Define core identification and billing categorization"
// //               number="01"
// //               icon={IdCard}
// //             />

// //            <div className="flex flex-col gap-2">

// //               <label
// //                 htmlFor="projectName"
// //                 className="text-sm font-medium"
// //               >
// //                 Project Name
// //                 <span className="text-red-700 ml-1">*</span>
// //               </label>

// //               <input
// //                 id="projectName"
// //                 type="text"
// //                 placeholder="Enter project name"
// //                 required
// //                 className="
// //                   w-full min-w-0
// //                   border border-gray-300
// //                   rounded-md
// //                   py-3 px-3
// //                   text-sm sm:text-base
// //                   outline-none
// //                   focus:border-green-600
// //                   dark:border-white/15
// //                   dark:bg-transparent
// //                 "
// //               />
// //               <div className='grid grid-cols-1 md:grid-cols-2 gap-2'>
// //                 <div className='flex flex-col'>
// // <label
// //                 htmlFor="projectName"
// //                 className="text-sm font-medium"
// //               >
// //                 Project Name
// //                 <span className="text-red-700 ml-1">*</span>
// //               </label>

// //               <input
// //                 id="projectName"
// //                 type="text"
// //                 placeholder="Enter project name"
// //                 required
// //                 className="
// //                   w-full min-w-0
// //                   border border-gray-300
// //                   rounded-md
// //                   py-3 px-3
// //                   text-sm sm:text-base
// //                   outline-none
// //                   focus:border-green-600
// //                   dark:border-white/15
// //                   dark:bg-transparent
// //                 "
// //               />
// //               </div>
// //               <div className='flex flex-col'>
// //               <label
// //                 htmlFor="projectName"
// //                 className="text-sm font-medium"
// //               >
// //                 Project Name
// //                 <span className="text-red-700 ml-1">*</span>
// //               </label>

// //               <input
// //                 id="projectName"
// //                 type="text"
// //                 placeholder="Enter project name"
// //                 required
// //                 className="
// //                   w-full min-w-0
// //                   border border-gray-300
// //                   rounded-md
// //                   py-3 px-3
// //                   text-sm sm:text-base
// //                   outline-none
// //                   focus:border-green-600
// //                   dark:border-white/15
// //                   dark:bg-transparent
// //                 "
// //               />
// //               </div>
// //               </div>

// //             </div>
// //       </div>

// //       </div>

// //       <div className=' grid
// //         grid-cols-1
// //         xl:grid-cols-[minmax(0,1fr)_400px]
// //         gap-4 lg:gap-3'>
// //           <div className='flex flex-col'>

// //       <div className='  flex flex-col
// //           min-w-0
// //           bg-white
// //           dark:bg-slate-900
// //           rounded-xl
// //           border border-gray-200
// //           dark:border-white/15
// //           p-4 sm:p-6
// //           h-fit

// //           xl:mt-28'>

// //               <h2 className="text-lg font-semibold">
// //             Project Summary
// //           </h2>

// //       </div>
// //     </div>
// //     </div>
// //     </div>
// //   )
// // }

// // export default ProjectManagement

// "use client";

// import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
// import Link from "next/link";
// import { useRouter, useSearchParams } from "next/navigation";
// import { useSession } from "next-auth/react";
// import { toast } from "sonner";
// import Header from "@/app/components/projectManagement/Header";
// import type {
//   CommercialBillingModel,
//   CreateProjectInput,
//   Currency,
//   Project,
//   ProjectBillingModelOption,
//   ProjectCreationDefaults,
//   ProjectFormDraft,
//   ProjectFormTeamMember,
//   ProjectFormWorkPackage,
//   ProjectPriority,
//   ProjectStatus,
//   ProjectTaskApiResponse,
//   ProjectTaskUpdateInput,
//   WorkPackage,
// } from "@/app/type/projectTypes";
// import {
//   useAddProjectTask,
//   useCreateProject,
//   useDeleteProjectTask,
//   useProjectById,
//   useSaveProjectDraft,
//   useProjectStaff,
//   useUpdateProject,
//   useUpdateProjectTask,
// } from "@/app/hook/useProjects";
// import { getProjectCreationDefaults } from "@/app/services/projectApi";
// import { useProjectStore } from "@/app/store/projectStore";
// import {
//   projectDateOrderMessage,
//   projectDatesOutOfOrder,
// } from "@/app/utils/projectDates";
// import { getProjectForecast, statusConfig } from "@/app/utils/projectUtils";
// import { getDateKey } from "@/app/utils/timesheetUtils";

// import {
//   IdCard,
//   Check,
//   Wallet,
//   AlertTriangle,
//   UserRoundPlus,
//   X,
//   ClipboardList,
//   Trash2,
//   Plus,
//   ShieldCheck,
//   Shield,
//   RefreshCw,
// } from "lucide-react";
// import { cn } from "@/lib/utils";

// const projectPriorities: ProjectPriority[] = ["Low", "Medium", "High", "Urgent"];
// const existingLeadValue = "existing-lead";
// const projectFormErrorToastId = "project-form-error";
// const draftToastStyle = {
//   "--success-bg": "var(--warning-bg)",
//   "--success-border": "var(--warning-border)",
//   "--success-text": "var(--warning-text)",
// } as React.CSSProperties;
// const { icon: DraftIcon, className: draftBadgeClass } = statusConfig.Draft;
// type ProjectLifecycleStatus = Exclude<ProjectStatus, "Draft">;

// const projectCodePrefix = () => `PRJ-${new Date().getFullYear()}-`;
// const defaultProjectCode = () => `${projectCodePrefix()}000`;

// /** Next code in the PRJ-YYYY-NNN sequence: PRJ-2026-000 → PRJ-2026-001 → PRJ-2026-002 … */
// function generateProjectCode(currentCode: string) {
//   const prefix = projectCodePrefix();
//   const serial = currentCode.trim().toUpperCase().startsWith(prefix)
//     ? Number.parseInt(currentCode.trim().slice(prefix.length), 10)
//     : Number.NaN;
//   const nextSerial = Number.isFinite(serial) ? serial + 1 : 1;
//   return `${prefix}${String(nextSerial).padStart(3, "0")}`;
// }

// function nextWorkPackageId(workPackages: ProjectFormWorkPackage[]) {
//   return workPackages.reduce((highestId, { id, taskCode }) => {
//     const taskNumber = taskCode.match(/^TSK-(\d+)$/)?.[1];
//     return Math.max(highestId, Number(id) || 0, Number(taskNumber) || 0);
//   }, 103) + 1;
// }

// function getTaskCodeLabel(taskCode: string | null | undefined, taskId: string | number) {
//   const code = taskCode?.trim();
//   const id = String(taskId);
//   const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
//   const codeContainsUuid = uuidPattern.test(code ?? "") || Boolean(code?.startsWith("TSK-") && uuidPattern.test(code.slice(4)));
//   if (!code || codeContainsUuid || (uuidPattern.test(id) && (code === id || code === `TSK-${id}`))) {
//     return "";
//   }
//   return code;
// }

// function fromProjectTaskApi(task: ProjectTaskApiResponse): WorkPackage {
//   return {
//     id: task.id,
//     taskCode: getTaskCodeLabel(task.code, task.id),
//     name: task.title,
//     estimatedHours: task.estimated_hours,
//     hours: task.estimated_hours,
//     billable: task.is_billable,
//     billing: task.is_billable ? "Billable" : "Internal",
//     status: task.status,
//   };
// }

// function getCommercialBillingModelValue(
//   model: ProjectBillingModelOption,
// ): CommercialBillingModel {
//   const normalized = (model.code + " " + model.name).toLocaleLowerCase();

//   if (normalized.includes("fixed")) return "fixed";
//   if (normalized.includes("non") || normalized.includes("internal")) return "non";
//   return "time";
// }

// function CreateNewProject() {
//   const projectId = useSearchParams().get("edit");
//   const [storageReady, setStorageReady] = useState(false);

//   useEffect(() => {
//     let active = true;
//     const store = useProjectStore.persist;
//     const hydration = store?.hasHydrated() ? undefined : store?.rehydrate();
//     void Promise.resolve(hydration).finally(() => {
//       if (active) setStorageReady(true);
//     });
//     return () => {
//       active = false;
//     };
//   }, []);

//   if (!storageReady) {
//     return <p className="p-6" role="status">Loading project form…</p>;
//   }

//   return projectId ? <EditProject projectId={projectId} /> : <ProjectForm />;
// }

// function EditProject({ projectId }: { projectId: string }) {
//   const { data: session, status: sessionStatus } = useSession();
//   const createdProjects = useProjectStore((state) => state.createdProjects);
//   const isDemo = session?.demo === true;
//   const projectQuery = useProjectById(projectId, !isDemo);

//   if (
//     sessionStatus === "loading" ||
//     (sessionStatus === "authenticated" && !isDemo &&
//       (projectQuery.isPending || projectQuery.isFetching))
//   ) {
//     return <p className="p-6" role="status">Loading project…</p>;
//   }

//   const legacyProject = isDemo
//     ? createdProjects.find(({ id }) => id === projectId)
//     : undefined;
//   const project = projectQuery.isError ? undefined : projectQuery.data ?? legacyProject;

//   if (!project) {
//     return (
//       <div className="space-y-3 p-6">
//         <h1 className="text-2xl font-bold">Edit Project</h1>
//         <p role="alert">{projectQuery.error?.message ?? "Project not found."}</p>
//         <Link href="/project-management" className="text-primary underline">
//           Back to projects
//         </Link>
//       </div>
//     );
//   }

//   return <ProjectForm key={project.id} project={project} />;
// }

// function ProjectForm({ project }: { project?: Project }) {
//   const router = useRouter();
//   const staffQuery = useProjectStaff();
//   const employees = staffQuery.data ?? [];
//   const isDraftProject = project?.status === "Draft";
//   const pageTitle = project ? "Edit Project" : "Create New Project";
//   const createProjectMutation = useCreateProject();
//   const addProjectTaskMutation = useAddProjectTask();
//   const updateProjectTaskMutation = useUpdateProjectTask();
//   const deleteProjectTaskMutation = useDeleteProjectTask();
//   const updateProjectMutation = useUpdateProject();
//   const saveDraftMutation = useSaveProjectDraft();
//   const saveDraftPending = saveDraftMutation.isPending;
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const isSaving = createProjectMutation.isPending ||
//     updateProjectMutation.isPending ||
//     saveDraftPending ||
//     isSubmitting;
//   const completionDateInput = useRef<HTMLInputElement>(null);
//   const creationDefaults = useProjectStore((state) => state.creationDefaults);
//   const addCreatedProject = useProjectStore((state) => state.addCreatedProject);
//   const updateCreatedProject = useProjectStore((state) => state.updateCreatedProject);
//   const setProjectFormDraft = useProjectStore((state) => state.setProjectFormDraft);
//   const clearProjectFormDraft = useProjectStore((state) => state.clearProjectFormDraft);
//   const setCreationDefaults = useProjectStore(
//     (state) => state.setCreationDefaults,
//   );

//   const [initialDraft] = useState(() => {
//     const draft = useProjectStore.getState().projectFormDraft;
//     return !project && !draft?.editingProjectId ? draft : null;
//   });
//   const previousDraft = useRef<string | null>(null);
//   const draftClosed = useRef(false);

//   const [projectType, setProjectType] = useState<"billable" | "internal">(
//     initialDraft?.projectType ?? (project?.billingType === "Non-Billable" ? "internal" : "billable"),
//   );
//   const [projectCode, setProjectCode] = useState(
//     () => initialDraft?.projectCode || project?.code || defaultProjectCode(),
//   );
//   const [projectName, setProjectName] = useState(initialDraft?.projectName ?? project?.name ?? "");
//   const [client, setClient] = useState(initialDraft?.client ?? project?.client ?? "");
//   const [description, setDescription] = useState(initialDraft?.description ?? project?.description ?? "");
//   const [domain, setDomain] = useState(initialDraft?.domain ?? project?.domain ?? "");
//   const [startDate, setStartDate] = useState(initialDraft?.startDate ?? project?.startDate?.slice(0, 10) ?? "");
//   const [minStartDate] = useState(() => project ? undefined : getDateKey(new Date()));
//   const [dueDate, setDueDate] = useState(initialDraft?.dueDate ?? project?.dueDate?.slice(0, 10) ?? "");
//   const savedStatus = initialDraft?.status ?? project?.status ?? "Planning";
//   const [status, setStatus] = useState<ProjectLifecycleStatus>(
//     savedStatus === "Draft" ? "Planning" : savedStatus,
//   );
//   const [submitError, setSubmitError] = useState("");
//   const [defaultsError, setDefaultsError] = useState("");
//   const [isLoadingDefaults, setIsLoadingDefaults] = useState(!project);
//   const [priority, setPriority] = useState<ProjectPriority | undefined>(initialDraft?.priority ?? project?.priority);
//   const [commercialBillingModel, setCommercialBillingModel] =
//     useState<CommercialBillingModel>(
//       initialDraft?.commercialBillingModel ?? project?.commercialBillingModel ??
//         (project?.billingType === "Non-Billable" ? "non" : "time"),
//     );
//   const [currency, setCurrency] =
//     useState<Currency>(
//       initialDraft?.currency ?? "usa",
//     );

//   const existingLead = project?.lead;
//   const [managerValue, setManagerValue] = useState(() => {
//     if (existingLead) return existingLeadValue;
//     if (initialDraft) return String(initialDraft.managerId ?? "");
//     return String(project ? "" : creationDefaults?.managerId ?? "");
//   });
//   const [enforceTask, setEnforceTask] = useState(
//     project
//       ? project.enforceTask ?? project.governance?.taskLinkage ?? false
//       : initialDraft?.enforceTask ?? creationDefaults?.enforceTask ?? false,
//   );
//   const [requirePM, setRequirePM] = useState(
//     project
//       ? project.requirePM ?? project.governance?.pmApproval ?? false
//       : initialDraft?.requirePM ?? creationDefaults?.requirePM ?? false,
//   );
//   const [proactive, setProactive] = useState(
//     project
//       ? project.proactive ?? project.governance?.budgetAlert ?? false
//       : initialDraft?.proactive ?? creationDefaults?.proactive ?? false,
//   );
//   const [alertThreshold, setAlertThreshold] = useState<number | "">(
//     project
//       ? project.alertThreshold ?? 80
//       : initialDraft?.alertThreshold ?? 80,
//   );
//   const [allowWeekend, setAllowWeekend] = useState(
//     project
//       ? project.allowWeekend ?? project.governance?.weekendLogging ?? false
//       : initialDraft?.allowWeekend ?? creationDefaults?.allowWeekend ?? false,
//   );

//   const [teamMembers, setTeamMembers] = useState<ProjectFormTeamMember[]>(() => {
//     if (!project) return initialDraft?.teamMembers ?? creationDefaults?.teamMembers ?? [];
//     return (project.teamMembers ?? []).map((member) => ({
//       id: member.id,
//       name: member.name,
//       designation: member.designation ?? member.role,
//       role: member.role,
//       hours: member.hours ?? member.weeklyHours,
//     }));
//   });
//   const [workPackages, setWorkPackages] = useState<ProjectFormWorkPackage[]>(() => {
//     if (!project) return (initialDraft?.workPackages ?? creationDefaults?.workPackages ?? []).map(task => ({
//       ...task,
//       taskCode: getTaskCodeLabel(task.taskCode, task.id),
//     }));
//     return (project.workPackages ?? []).map((task) => ({
//       id: task.id,
//       taskCode: getTaskCodeLabel(task.taskCode, task.id),
//       name: task.name,
//       hours: task.hours ?? task.estimatedHours,
//       billable: task.billable ?? (task.billing === "Billable"),
//       status: task.status,
//     }));
//   });
//   const persistedTasksRef = useRef<WorkPackage[]>(
//     (project?.workPackages ?? []).map((task) => ({ ...task })),
//   );
//   const taskIdAliasesRef = useRef(new Map<string, string>());
//   const taskOperationsRef = useRef(new Map<string, Promise<void>>());
//   const [nextTaskId, setNextTaskId] = useState(() => initialDraft?.nextTaskId ?? nextWorkPackageId(workPackages));

//   useEffect(() => {
//     let cancelled = false;

//     const loadCreationDefaults = async () => {
//       try {
//         const defaults: ProjectCreationDefaults =
//           await getProjectCreationDefaults();

//         if (cancelled) return;

//         setCreationDefaults(defaults);
//         if (!project && !initialDraft) {
//           setManagerValue(String(defaults.managerId));
//           setDomain(defaults.domains[0] ?? "");
//           const defaultBillingModel =
//             defaults.billingModels.find((model) => getCommercialBillingModelValue(model) === "time") ??
//             defaults.billingModels[0];
//           if (defaultBillingModel) {
//             setCommercialBillingModel(getCommercialBillingModelValue(defaultBillingModel));
//           }
//           setEnforceTask(defaults.enforceTask);
//           setRequirePM(defaults.requirePM);
//           setProactive(defaults.proactive);
//           setAllowWeekend(defaults.allowWeekend);
//           setTeamMembers(defaults.teamMembers);
//           setWorkPackages(defaults.workPackages);
//           setNextTaskId(nextWorkPackageId(defaults.workPackages));
//         }
//         setDefaultsError("");
//       } catch (error) {
//         if (!cancelled) {
//           const message =
//             error instanceof Error
//               ? error.message
//               : "Could not load project defaults.";
//           setDefaultsError(message);
//           toast.error("Could not load project defaults", {
//             id: "project-defaults-error",
//             description: message,
//           });
//         }
//       } finally {
//         if (!cancelled) setIsLoadingDefaults(false);
//       }
//     };

//     void loadCreationDefaults();

//     return () => {
//       cancelled = true;
//     };
//   }, [project, initialDraft, setCreationDefaults]);

//   const usingExistingLead = managerValue === existingLeadValue;
//   const selectedManager = employees.find(manager => usingExistingLead
//     ? manager.name === existingLead && (project?.managerId == null || manager.id === project.managerId)
//     : String(manager.id) === managerValue);
//   const leadName = usingExistingLead ? existingLead : selectedManager?.name;
//   const managerId = usingExistingLead ? project?.managerId ?? selectedManager?.id : selectedManager?.id;
//   const clients = new Set(creationDefaults?.clients ?? []);
//   if (project?.client) clients.add(project.client);
//   if (initialDraft?.client) clients.add(initialDraft.client);
//   const domains = new Set(creationDefaults?.domains ?? []);
//   const billingModelOptions = (creationDefaults?.billingModels ?? []).map((option) => ({
//     ...option,
//     value: getCommercialBillingModelValue(option),
//   }));
//   if (project?.domain) domains.add(project.domain);
//   if (initialDraft?.domain) domains.add(initialDraft.domain);
//   const hasDateOrderError = projectDatesOutOfOrder(startDate, dueDate);
//   const saveDisabled = isSaving || (!project && (isLoadingDefaults || Boolean(defaultsError)));

//   const [budgetHours, setBudgetHours] = useState<number | "">(initialDraft?.budgetHours ?? project?.budgetHours ?? 800);
//   const [budgetRate, setBudgetRate] = useState<number | "">(initialDraft?.budgetRate ?? (project ? project.billingRate ?? "" : 100));
//   const waitingForInitialDefaults = !project && !initialDraft && isLoadingDefaults;

//   useLayoutEffect(() => {
//     if (project || waitingForInitialDefaults || draftClosed.current) return;

//     const draft: ProjectFormDraft = {
//       projectType,
//       projectCode,
//       projectName,
//       client,
//       description,
//       domain,
//       startDate,
//       dueDate,
//       status,
//       priority,
//       commercialBillingModel,
//       currency,
//       managerId: managerId ?? null,
//       enforceTask,
//       requirePM,
//       alertThreshold,
//       proactive,
//       allowWeekend,
//       teamMembers,
//       workPackages,
//       nextTaskId,
//       budgetHours,
//       budgetRate,
//     };

//     const snapshot = JSON.stringify(draft);
//     const changed = previousDraft.current !== null && previousDraft.current !== snapshot;
//     previousDraft.current = snapshot;
//     if (changed) setProjectFormDraft(draft);
//   }, [
//     project, waitingForInitialDefaults, projectType, projectCode, projectName, client,
//     description, domain, startDate, dueDate, status, priority,
//     commercialBillingModel, managerId, enforceTask, requirePM, alertThreshold,
//     proactive, allowWeekend, teamMembers, workPackages, nextTaskId, budgetHours,
//     budgetRate, currency, setProjectFormDraft,
//   ]);

//   const allocatedHours = workPackages.reduce(
//     (total, task) => total + Number(task.hours),
//     0,
//   );

//   const remainingHours = Number(budgetHours) - allocatedHours;

//   const allocatedPercentage =
//     Number(budgetHours) > 0
//       ? Math.round((allocatedHours / Number(budgetHours)) * 100)
//       : 0;

//   const enqueueProjectTaskOperation = (
//     formTaskId: string,
//     operation: () => Promise<void>,
//   ) => {
//     const previous = taskOperationsRef.current.get(formTaskId) ?? Promise.resolve();
//     const pending = previous.catch(() => undefined).then(operation);
//     taskOperationsRef.current.set(formTaskId, pending);
//     void pending.finally(() => {
//       if (taskOperationsRef.current.get(formTaskId) === pending) {
//         taskOperationsRef.current.delete(formTaskId);
//       }
//     }).catch(() => undefined);
//     return pending;
//   };

//   const persistProjectTask = (task: ProjectFormWorkPackage) => {
//     if (!project) return Promise.resolve();

//     const formTaskId = String(task.id);
//     return enqueueProjectTaskOperation(formTaskId, async () => {
//       const backendTaskId = taskIdAliasesRef.current.get(formTaskId) ?? formTaskId;
//       const existingTask = persistedTasksRef.current.find(({ id }) => id === backendTaskId);
//       const title = task.name.trim();
//       const estimatedHours = Number(task.hours) || 0;

//       if (!existingTask) {
//         if (!title) return;

//         const createdTask = await addProjectTaskMutation.mutateAsync({
//           projectId: project.id,
//           task: {
//             title,
//             estimated_hours: estimatedHours,
//             is_billable: task.billable,
//           },
//         });
//         const savedTask = fromProjectTaskApi(createdTask);
//         persistedTasksRef.current = [...persistedTasksRef.current, savedTask];
//         taskIdAliasesRef.current.set(formTaskId, savedTask.id);
//         taskIdAliasesRef.current.set(savedTask.id, savedTask.id);
//         setWorkPackages((current) => current.map((currentTask) =>
//           String(currentTask.id) === formTaskId
//             ? {
//                 ...currentTask,
//                 id: savedTask.id,
//                 taskCode: savedTask.taskCode ?? currentTask.taskCode,
//                 name: savedTask.name,
//                 hours: savedTask.hours ?? savedTask.estimatedHours,
//                 billable: savedTask.billable ?? currentTask.billable,
//                 status: savedTask.status,
//               }
//             : currentTask,
//         ));
//         return;
//       }

//       const patch: ProjectTaskUpdateInput = {};
//       if (title && existingTask.name !== title) patch.title = title;
//       if ((existingTask.hours ?? existingTask.estimatedHours) !== estimatedHours) {
//         patch.estimated_hours = estimatedHours;
//       }
//       if ((existingTask.billable ?? existingTask.billing === "Billable") !== task.billable) {
//         patch.is_billable = task.billable;
//       }
//       if (Object.keys(patch).length === 0) return;

//       const updatedTask = await updateProjectTaskMutation.mutateAsync({
//         projectId: project.id,
//         taskId: existingTask.id,
//         task: patch,
//       });
//       const savedTask = fromProjectTaskApi(updatedTask);
//       persistedTasksRef.current = persistedTasksRef.current.map((currentTask) =>
//         currentTask.id === existingTask.id ? savedTask : currentTask,
//       );
//     });
//   };

//   const handleTaskBlur = (task: ProjectFormWorkPackage) => {
//     if (!project) return;
//     void persistProjectTask(task).catch((error: unknown) => {
//       toast.error("Could not save task", {
//         description: error instanceof Error ? error.message : undefined,
//       });
//     });
//   };

//   const updateTaskName = (id: ProjectFormWorkPackage["id"], name: string) => {
//     setWorkPackages((prev) =>
//       prev.map((task) => (task.id === id ? { ...task, name } : task)),
//     );
//   };

//   const updateTaskHours = (id: ProjectFormWorkPackage["id"], value: string) => {
//     setWorkPackages((prev) =>
//       prev.map((task) =>
//         task.id === id
//           ? {
//               ...task,
//               hours: value === "" ? "" : Math.max(0, Number(value)),
//             }
//           : task,
//       ),
//     );
//   };

//   const toggleBillable = (id: ProjectFormWorkPackage["id"]) => {
//     const task = workPackages.find((item) => item.id === id);
//     const updatedTask = task ? { ...task, billable: !task.billable } : undefined;
//     setWorkPackages((prev) =>
//       prev.map((task) =>
//         task.id === id ? { ...task, billable: !task.billable } : task,
//       ),
//     );
//     if (updatedTask) handleTaskBlur(updatedTask);
//   };
//   const toggleEnforce = () => {
//     setEnforceTask((prev) => !prev);
//   };
//   const togglerequirePM = () => {
//     setRequirePM((prev) => !prev);
//   };
//   const toggleProactive = () => {
//     setProactive((prev) => !prev);
//   };
//   const toggleAllowWeekend = () => {
//     setAllowWeekend((prev) => !prev);
//   };

//   const removeTask = (id: ProjectFormWorkPackage["id"]) => {
//     const formTaskId = String(id);
//     const taskToRemove = workPackages.find((task) => task.id === id);
//     setWorkPackages((prev) => prev.filter((task) => task.id !== id));

//     if (!project) return;

//     const backendTaskId = taskIdAliasesRef.current.get(formTaskId) ?? formTaskId;
//     const hasPendingWrite = taskOperationsRef.current.has(formTaskId);
//     const isPersisted = persistedTasksRef.current.some((task) => task.id === backendTaskId);
//     if (!hasPendingWrite && !isPersisted) return;

//     const pendingDelete = enqueueProjectTaskOperation(formTaskId, async () => {
//       const resolvedTaskId = taskIdAliasesRef.current.get(formTaskId) ?? formTaskId;
//       const persistedTask = persistedTasksRef.current.find((task) => task.id === resolvedTaskId);
//       if (!persistedTask) return;

//       await deleteProjectTaskMutation.mutateAsync({
//         projectId: project.id,
//         taskId: resolvedTaskId,
//       });
//       persistedTasksRef.current = persistedTasksRef.current.filter(
//         (task) => task.id !== resolvedTaskId,
//       );
//     });

//     void pendingDelete.catch((error: unknown) => {
//       if (taskToRemove) {
//         const restoredId = taskIdAliasesRef.current.get(formTaskId) ?? formTaskId;
//         const restoredTask = persistedTasksRef.current.find((task) => task.id === restoredId) ?? {
//           taskCode: taskToRemove.taskCode,
//           id: restoredId,
//           name: taskToRemove.name,
//           estimatedHours: Number(taskToRemove.hours) || 0,
//           hours: Number(taskToRemove.hours) || 0,
//           billable: taskToRemove.billable,
//           billing: taskToRemove.billable ? "Billable" as const : "Internal" as const,
//           status: taskToRemove.status,
//         };
//         setWorkPackages((current) => current.some((task) => String(task.id) === restoredId)
//           ? current
//           : [...current, {
//               id: restoredTask.id,
//               taskCode: restoredTask.taskCode ?? taskToRemove.taskCode,
//               name: restoredTask.name,
//               hours: restoredTask.hours ?? restoredTask.estimatedHours,
//               billable: restoredTask.billable ?? taskToRemove.billable,
//               status: restoredTask.status,
//             }]);
//       }
//       toast.error("Could not delete task", {
//         description: error instanceof Error ? error.message : undefined,
//       });
//     });
//   };

//   const addWorkPackage = () => {
//     const newTask: ProjectFormWorkPackage = {
//       id: nextTaskId,
//       taskCode: `TSK-${nextTaskId}`,
//       name: "",
//       hours: "",
//       billable: true,
//     };

//     setWorkPackages((prev) => [...prev, newTask]);

//     setNextTaskId((prev) => prev + 1);
//   };

//   const getInitials = (name: string) => {
//     return name
//       .trim()
//       .split(/\s+/)
//       .slice(0, 2)
//       .map((word) => word.charAt(0))
//       .join("")
//       .toUpperCase();
//   };

//   const totalHours = teamMembers.reduce(
//     (total, member) => total + Number(member.hours),
//     0,
//   );
//   const retainStaffingSummary = project && !project.teamMembers && teamMembers.length === 0;
//   const staffCount = retainStaffingSummary ? project.staff : teamMembers.length;
//   const weeklyHours = retainStaffingSummary ? project.weeklyHours : totalHours;
//   const { targetWeeks, projectedWeeks, runsShort } = getProjectForecast(
//     startDate,
//     dueDate,
//     budgetHours,
//     weeklyHours,
//   );

//   // Configuration Forecast values
//   const forecastNumber = (value: number, digits = 1) =>
//     value.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
//   const forecastBillable = projectType === "billable" && commercialBillingModel !== "non";
//   const forecastCurrency = {
//     india: { symbol: "₹", code: "INR" },
//     usa: { symbol: "$", code: "USD" },
//     dinar: { symbol: "", code: "Dinar" },
//   }[currency] ?? { symbol: "", code: String(currency).toUpperCase() };
//   const contractValue =
//     forecastBillable && budgetHours !== "" && budgetRate !== ""
//       ? Number(budgetHours) * Number(budgetRate)
//       : null;
//   const pmCount = managerId ? 1 : 0;
//   const fullTimeCapacity = staffCount * 40;
//   const capacityPercent = fullTimeCapacity > 0 ? Math.round((weeklyHours / fullTimeCapacity) * 100) : 0;
//   const capacityLabel =
//     capacityPercent > 100
//       ? "Over capacity"
//       : capacityPercent > 0 && capacityPercent < 50
//         ? "Under-utilised"
//         : "Optimal staffing range";
//   const forecastRows: { label: string; value: string; mono?: boolean; accent?: boolean }[] = [
//     { label: "System Reference", value: projectCode.trim() || project?.code || "Assigned on save", mono: true },
//     {
//       label: "Target Duration",
//       value:
//         targetWeeks === null
//           ? "—"
//           : `${forecastNumber(targetWeeks, Number.isInteger(targetWeeks) ? 0 : 1)} Weeks (${forecastNumber(targetWeeks / (52 / 12))} Mos)`,
//     },
//     {
//       label: "Total Budget Cap",
//       value: budgetHours === "" ? "—" : `${forecastNumber(Number(budgetHours))} hrs`,
//       mono: true,
//     },
//     {
//       label: "Estimated Contract Value",
//       value:
//         contractValue === null
//           ? forecastBillable ? "—" : "Non-billable"
//           : `${forecastCurrency.symbol}${contractValue.toLocaleString("en-US", { maximumFractionDigits: 0 })} (${forecastCurrency.code})`,
//       mono: true,
//       accent: contractValue !== null,
//     },
//     {
//       label: "Team Staffing",
//       value: `${pmCount} PM + ${staffCount} Staff (${forecastNumber(weeklyHours, 0)} hrs/wk)`,
//     },
//     {
//       label: "Projected Run Rate",
//       value: projectedWeeks === null ? "—" : `${forecastNumber(projectedWeeks)} wks to cap`,
//       accent: projectedWeeks !== null,
//     },
//     {
//       label: "Billing Paradigm",
//       value: !forecastBillable ? "Non-Billable" : commercialBillingModel === "fixed" ? "Fixed Fee" : "Time & Materials",
//     },
//   ];

//   const updateRole =(id: ProjectFormTeamMember["id"], role: string) => {
//     setTeamMembers((prev) =>
//       prev.map((member) => (member.id === id ? { ...member, role } : member)),
//     );
//   };

//   const updateHours = (id: ProjectFormTeamMember["id"], value: string) => {
//     const hours = value === "" ? "" : Math.max(0, Math.min(168, Number(value)));

//     setTeamMembers((prev) =>
//       prev.map((member) => (member.id === id ? { ...member, hours } : member)),
//     );
//   };

//   const removeMember = (id: ProjectFormTeamMember["id"]) => {
//     setTeamMembers((prev) => prev.filter((member) => member.id !== id));
//   };

//   const [showAddMember, setShowAddMember] = useState(false);
//   const [newMemberId, setNewMemberId] = useState("");

//   const availableEmployees = employees.filter(
//     (employee) => !teamMembers.some((member) => String(member.id) === String(employee.id)),
//   );

//   const addMember = () => {
//     const employee = availableEmployees.find(
//       (item) => String(item.id) === newMemberId,
//     );

//     if (!employee) return;

//     setTeamMembers((prev) => [
//       ...prev,
//       {
//         id: employee.id,
//         name: employee.name,
//         designation: employee.designation,
//         role: employee.designation,
//         hours: 0,
//       },
//     ]);

//     setNewMemberId("");
//     setShowAddMember(false);
//   };

//   const openAddMember = () => {
//     setNewMemberId(availableEmployees[0] ? String(availableEmployees[0].id) : "");
//     setShowAddMember(true);
//   };

//   const cancelAddMember = () => {
//     setShowAddMember(false);
//     setNewMemberId("");
//   };

//   const discardCreateDraft = () => {
//     draftClosed.current = true;
//     clearProjectFormDraft();
//   };

//   const showSubmitError = (message: string) => {
//     setSubmitError(message);
//     toast.error(message, { id: projectFormErrorToastId });
//   };

//   const syncProjectTasks = async (
//     projectId: string,
//     desiredTasks: WorkPackage[],
//   ): Promise<WorkPackage[]> => {
//     const desiredById = new Map(desiredTasks.map((task) => [String(task.id), task]));
//     let persistedTasks = [...persistedTasksRef.current];
//     const resolvedTasks = new Map<string, WorkPackage>();

//     for (const existingTask of [...persistedTasks]) {
//       if (desiredById.has(existingTask.id)) continue;
//       await deleteProjectTaskMutation.mutateAsync({ projectId, taskId: existingTask.id });
//       persistedTasks = persistedTasks.filter((task) => task.id !== existingTask.id);
//       persistedTasksRef.current = persistedTasks;
//     }

//     for (const desiredTask of desiredTasks) {
//       const desiredId = String(desiredTask.id);
//       const existingTask = persistedTasks.find((task) => task.id === desiredId);
//       if (!existingTask) continue;

//       const patch: ProjectTaskUpdateInput = {};
//       const desiredTitle = desiredTask.name.trim();
//       const desiredHours = Number(desiredTask.hours ?? desiredTask.estimatedHours) || 0;
//       const desiredBillable = desiredTask.billable ?? desiredTask.billing === "Billable";

//       if (existingTask.name !== desiredTitle) patch.title = desiredTitle;
//       if ((existingTask.hours ?? existingTask.estimatedHours) !== desiredHours) {
//         patch.estimated_hours = desiredHours;
//       }
//       if ((existingTask.billable ?? existingTask.billing === "Billable") !== desiredBillable) {
//         patch.is_billable = desiredBillable;
//       }

//       let savedTask = existingTask;
//       if (Object.keys(patch).length > 0) {
//         const updatedTask = await updateProjectTaskMutation.mutateAsync({
//           projectId,
//           taskId: existingTask.id,
//           task: patch,
//         });
//         savedTask = fromProjectTaskApi(updatedTask);
//         persistedTasks = persistedTasks.map((task) =>
//           task.id === existingTask.id ? savedTask : task,
//         );
//         persistedTasksRef.current = persistedTasks;
//       }

//       resolvedTasks.set(desiredId, savedTask);
//     }

//     for (const desiredTask of desiredTasks) {
//       const desiredId = String(desiredTask.id);
//       if (resolvedTasks.has(desiredId)) continue;

//       const createdTask = await addProjectTaskMutation.mutateAsync({
//         projectId,
//         task: {
//           title: desiredTask.name.trim(),
//           estimated_hours: Number(desiredTask.hours ?? desiredTask.estimatedHours) || 0,
//           is_billable: desiredTask.billable ?? desiredTask.billing === "Billable",
//         },
//       });
//       const savedTask = fromProjectTaskApi(createdTask);
//       persistedTasks = [...persistedTasks, savedTask];
//       persistedTasksRef.current = persistedTasks;
//       taskIdAliasesRef.current.set(desiredId, savedTask.id);
//       taskIdAliasesRef.current.set(savedTask.id, savedTask.id);
//       resolvedTasks.set(desiredId, savedTask);
//       setWorkPackages((current) => current.map((task) =>
//         String(task.id) === desiredId
//           ? {
//               ...task,
//               id: savedTask.id,
//               taskCode: savedTask.taskCode ?? task.taskCode,
//               name: savedTask.name,
//               hours: savedTask.hours ?? savedTask.estimatedHours,
//               billable: savedTask.billable ?? task.billable,
//               status: savedTask.status,
//             }
//           : task,
//       ));
//     }

//     return desiredTasks.map((task) =>
//       resolvedTasks.get(String(task.id)) ?? task,
//     );
//   };

//   const handleSaveProject = async (saveAsDraft = false) => {
//     if (isSubmitting) return;
//     setSubmitError("");

//     if (minStartDate && startDate && startDate < minStartDate) {
//       showSubmitError("Project Start Date must be today or later.");
//       return;
//     }

//     if (hasDateOrderError) {
//       completionDateInput.current?.focus();
//       toast.error(projectDateOrderMessage, { id: projectFormErrorToastId });
//       return;
//     }

//     if (!projectName.trim()) {
//       showSubmitError("Enter a project name.");
//       return;
//     }

//     if (
//       projectType === "billable" &&
//       commercialBillingModel !== "non" &&
//       !client
//     ) {
//       showSubmitError("Select a client for this billable project.");
//       return;
//     }

//     if (!dueDate) {
//       showSubmitError("Select an expected completion date.");
//       return;
//     }

//     if (budgetHours === "") {
//       showSubmitError("Enter the budgeted hours.");
//       return;
//     }

//     if (!leadName) {
//       showSubmitError("Select a project lead.");
//       return;
//     }

//     setIsSubmitting(true);

//     const billable = projectType === "billable" && commercialBillingModel !== "non";
//     const projectInput: CreateProjectInput = {
//       code: projectCode.trim(),
//       name: projectName.trim(),
//       client,
//       description: description.trim(),
//       domain: domain.trim() || "General",
//       lead: leadName,
//       staff: staffCount,
//       weeklyHours,
//       budgetHours: Number(budgetHours),
//       status: saveAsDraft ? "Draft" : status,
//       ...(priority ? { priority } : {}),
//       dueDate,
//       managerId,
//       enforceTask,
//       requirePM,
//       proactive,
//       alertThreshold: alertThreshold === "" ? 80 : alertThreshold,
//       allowWeekend,
//       ...(startDate || project?.startDate ? { startDate } : {}),
//       billingType: billable ? "Billable" : "Non-Billable",
//       commercialBillingModel,
//       ...(billable && budgetRate !== ""
//         ? { billingRate: Number(budgetRate) }
//         : {}),
//       workPackages: workPackages
//         .filter((task) => task.name.trim())
//         .map((task) => ({
//           id: String(task.id),
//           taskCode: task.taskCode,
//           name: task.name.trim(),
//           estimatedHours: Number(task.hours) || 0,
//           hours: Number(task.hours) || 0,
//           billable: task.billable,
//           billing: task.billable
//             ? ("Billable" as const)
//             : ("Internal" as const),
//         })),
//       ...(retainStaffingSummary ? {} : {
//         teamMembers: teamMembers.map((member) => ({
//           id: String(member.id),
//           name: member.name,
//           designation: member.designation,
//           role: member.role,
//           hours: Number(member.hours) || 0,
//           weeklyHours: Number(member.hours) || 0,
//         })),
//       }),
//       governance: {
//         taskLinkage: enforceTask,
//         pmApproval: requirePM,
//         budgetAlert: proactive,
//         weekendLogging: allowWeekend,
//       },
//     };
//     const projectInputWithoutTasks = { ...projectInput };
//     delete projectInputWithoutTasks.workPackages;

//     try {
//       const pendingTaskOperations = [...taskOperationsRef.current.values()];
//       if (pendingTaskOperations.length > 0) {
//         await Promise.all(pendingTaskOperations);
//       }

//       let savedProject: Project;
//       if (saveAsDraft) {
//         savedProject = await saveDraftMutation.mutateAsync({
//           id: project?.id,
//           project: project ? projectInputWithoutTasks : projectInput,
//         });
//       } else if (project) {
//         savedProject = await updateProjectMutation.mutateAsync({
//           id: project.id,
//           project: projectInputWithoutTasks,
//         });
//       } else {
//         savedProject = await createProjectMutation.mutateAsync(projectInput);
//       }

//       if (project) {
//         savedProject = {
//           ...savedProject,
//           workPackages: await syncProjectTasks(
//             project.id,
//             projectInput.workPackages ?? [],
//           ),
//         };
//         updateCreatedProject(savedProject);
//       } else {
//         addCreatedProject(savedProject);
//         discardCreateDraft();
//       }
//       toast.dismiss(projectFormErrorToastId);
//       const successMessage = saveAsDraft
//         ? "Draft saved"
//         : isDraftProject ? "Project submitted" : project ? "Project updated" : "Project created";
//       toast.success(successMessage, {
//         description: projectInput.name,
//         style: saveAsDraft ? draftToastStyle : undefined,
//       });
//       router.push("/project-management");
//     } catch (error) {
//       showSubmitError(
//         error instanceof Error ? error.message : "Could not save project.",
//       );
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const inputClass = `
//     w-full min-w-0
//     border border-gray-300
//     rounded-md
//     py-2 px-2
//     text-sm sm:text-base
//     outline-none
//     focus:border-green-600
//     dark:border-white/15
//     dark:bg-transparent
//   `;
//   const buttonClass = `
//     w-full min-w-0
//     border border-gray-300
//     flex items-center
//     rounded-md
//     py-1.5 px-2
//     text-sm sm:text-base
//     cursor-pointer transition-colors
//     hover:border-secondary/70 hover:bg-secondary/10
//     focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary
//     dark:border-white/15
//     dark:bg-transparent
//     dark:hover:bg-secondary/20
//   `;

//   const labelClass = "text-sm font-medium";

//   const cardClass = `
//     w-full min-w-0
//     p-4 sm:p-6
//     bg-white dark:bg-slate-900
//     rounded-xl
//     text-nowrap
//     border border-gray-200
//     dark:border-white/15
//   `;

//   if (waitingForInitialDefaults) {
//     return <p className="p-6" role="status">Loading project form…</p>;
//   }

//   return (
//     <div
//       className=" w-full min-w-0
//   p-4 sm:p-6
//   pb-56 sm:pb-48 xl:pb-24"
//     >
//       <div className="space-y-2 mb-6">
//         <div className="flex flex-wrap items-center gap-3">
//           <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
//             {pageTitle}
//           </h1>
//           {isDraftProject && (
//             <span className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium ${draftBadgeClass}`}>
//               <DraftIcon size={14} aria-hidden="true" />
//               Draft
//             </span>
//           )}
//         </div>

//         <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400">
//           Configure the client engagement, budget allocations, team staffing,
//           and timesheet governance.
//         </p>
//       </div>

//       <div
//         className="
//           grid grid-cols-1
//           xl:grid-cols-[minmax(0,1fr)_340px]
//           2xl:grid-cols-[minmax(0,1fr)_400px]
//           gap-6 items-start
//         "
//       >
//         <div className="flex flex-col min-w-0 gap-6">
//           <section className={cardClass}>
//             <Header
//               title="Basic Information"
//               subtitle="Define core identification and billing categorization"
//               number="01"
//               icon={IdCard}
//             />

//             {/* <div className="border-b border-gray-200 dark:border-white/15 my-5" /> */}

//             <div className="flex flex-col gap-5">
//               <div className="flex flex-col gap-2">
//                 <label htmlFor="projectName" className={labelClass}>
//                   Project Name
//                   <span className="text-red-600 ml-1">*</span>
//                 </label>

//                 <input
//                   id="projectName"
//                   name="projectName"
//                   type="text"
//                   value={projectName}
//                   onChange={(event) => setProjectName(event.target.value)}
//                   placeholder="Enter project name"
//                   required
//                   className={inputClass}
//                 />
//               </div>
// <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//   <div className="flex flex-col gap-2">
//     <label htmlFor="projectCode" className={labelClass}>Project Code  <span className="text-red-600 ml-1">*</span></label>
//     <div className="relative">
//       <input
//         id="projectCode"
//         name="projectCode"
//         type="text"
//         value={projectCode}
//         onChange={(event) => setProjectCode(event.target.value.toUpperCase())}
//         placeholder="e.g. PRJ-2026-047"
//         autoComplete="off"
//         required
//         className={cn(inputClass, "w-full pr-12")}
//       />
//       <button
//         type="button"
//         onClick={() => setProjectCode((current) => generateProjectCode(current))}
//         aria-label="Next project code"
//         title="Next project code"
//         className="absolute right-1 top-1/2 grid size-9 -translate-y-1/2 cursor-pointer place-items-center rounded-md text-gray-500 transition-colors hover:bg-secondary/10 hover:text-primary focus-visible:outline-2 focus-visible:outline-secondary dark:text-gray-400"
//       >
//         <RefreshCw size={18} aria-hidden="true" />
//       </button>
//     </div>
//   </div>
//               <div className="flex flex-col gap-2">
//                 <div className="flex flex-col min-w-0 gap-2">
//                   <span id="projectTypeLabel" className={labelClass}>
//                     Project Type
//                     <span className="text-red-600 ml-1">*</span>
//                   </span>

//                   <div
//                     role="group"
//                     aria-labelledby="projectTypeLabel"
//                     className="
//                       grid grid-cols-2
//                       bg-green-50
//                       dark:bg-green-900/20
//                       rounded-md p-1 gap-1
//                     "
//                   >
//                     <button
//                       type="button"
//                       aria-pressed={projectType === "billable"}
//                       onClick={() => {
//                         setProjectType("billable");
//                         if (commercialBillingModel === "non") {
//                           setCommercialBillingModel("time");
//                         }
//                       }}
//                       className={`
//                         flex items-center justify-center
//                         gap-1 rounded-md
//                         px-2 py-2.5 text-xs sm:text-sm
//                         cursor-pointer transition-colors
//                         focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary
//                         ${
//                           projectType === "billable"
//                             ? "bg-green-700 text-white hover:bg-green-800 dark:hover:bg-green-600"
//                             : "text-gray-600 hover:bg-secondary/10 dark:text-gray-300 dark:hover:bg-secondary/20"
//                         }
//                       `}
//                     >
//                       {projectType === "billable" && (
//                         <Check size={15} className="shrink-0" />
//                       )}
//                       Client Billable
//                     </button>

//                     <button
//                       type="button"
//                       aria-pressed={projectType === "internal"}
//                       onClick={() => {
//                         setProjectType("internal");
//                         setCommercialBillingModel("non");
//                       }}
//                       className={`
//                         flex items-center justify-center
//                         gap-1 rounded-md
//                         px-2 py-2.5 text-xs sm:text-sm
//                         cursor-pointer transition-colors
//                         focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary
//                         ${
//                           projectType === "internal"
//                             ? "bg-green-700 text-white hover:bg-green-800 dark:hover:bg-green-600"
//                             : "text-gray-600 hover:bg-secondary/10 dark:text-gray-300 dark:hover:bg-secondary/20"
//                         }
//                       `}
//                     >
//                       {projectType === "internal" && (
//                         <Check size={15} className="shrink-0" />
//                       )}
//                       Internal Project
//                     </button>
//                   </div>
//                 </div>
//               </div>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div className="flex flex-col gap-2">
//                   <label htmlFor="client" className={labelClass}>
//                     Client / Account Entity
//                     <span className="text-red-600 ml-1">*</span>
//                   </label>

//                   <select
//                     id="client"
//                     name="client"
//                     value={client}
//                     onChange={(event) => setClient(event.target.value)}
//                     required
//                     className={inputClass}
//                   >
//                     <option value="" disabled>
//                       Select client
//                     </option>

//                     {Array.from(clients, (option) => (
//                       <option key={option} value={option}>{option}</option>
//                     ))}
//                   </select>
//                 </div>

//                 <div className="flex flex-col gap-2">
//                   <label htmlFor="projectDomain" className={labelClass}>
//                     Practice / Domain
//                   </label>
//                   {/* <input
//                   id="projectDomain"
//                   value={domain}
//                   onChange={(event) => setDomain(event.target.value)}
//                   placeholder="Enter project domain"
//                   className={inputClass}
//                 /> */}

//                   <select
//                     id="projectDomain"
//                     name="projectDomain"
//                     value={domain}
//                     onChange={(event) => setDomain(event.target.value)}
//                     required
//                     className={inputClass}
//                   >
//                     <option value="" disabled>Select practice / domain</option>
//                     {Array.from(domains, (option) => (
//                       <option key={option} value={option}>{option}</option>
//                     ))}
//                   </select>
//                 </div>
//               </div>

//               <div className="flex flex-col gap-2">
//                 <label htmlFor="description" className={labelClass}>
//                   Scope of Work & Contractual Objectives
//                 </label>

//                 <textarea
//                   id="description"
//                   name="description"
//                   rows={4}
//                   value={description}
//                   onChange={(event) => setDescription(event.target.value)}
//                   placeholder="Enter project description and objectives"
//                   className={`${inputClass} resize-y`}
//                 />
//               </div>
//             </div>
//           </section>

//           <section className={cardClass}>
//             <Header
//               title="Timeline & Budget Constraints"
//               subtitle="Establish milestone schedule and billable capacity"
//               number="02"
//               icon={Wallet}
//             />

//             <div className="border-b border-gray-200 dark:border-white/15 my-5" />

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div className="flex flex-col gap-2">
//                 <label htmlFor="startDate" className={labelClass}>
//                   Project Start Date
//                 </label>

//                 <input
//                   id="startDate"
//                   type="date"
//                   value={startDate}
//                   min={minStartDate}
//                   onChange={(event) => setStartDate(event.target.value)}
//                   className={inputClass}
//                 />
//               </div>

//               <div className="flex flex-col gap-2">
//                 <label htmlFor="endDate" className={labelClass}>
//                   Expected Completion Date
//                 </label>

//                 <input
//                   id="endDate"
//                   type="date"
//                   ref={completionDateInput}
//                   value={dueDate}
//                   min={startDate || undefined}
//                   onChange={(event) => setDueDate(event.target.value)}
//                   aria-invalid={hasDateOrderError}
//                   aria-describedby={hasDateOrderError ? "project-date-order-error" : undefined}
//                   required
//                   className={inputClass}
//                 />
//                 {hasDateOrderError && (
//                   <p id="project-date-order-error" className="text-sm text-red-600" role="alert">
//                     {projectDateOrderMessage}
//                   </p>
//                 )}
//               </div>

//               <div className="flex flex-col gap-2">
//                 <label htmlFor="projectStatus" className={labelClass}>
//                   {project ? "Lifecycle State" : "Initial Lifecycle State"}{" "}
//                   <span className="gap-1 text-red-700">*</span>
//                 </label>

//                 <select
//                   id="projectStatus"
//                   value={status}
//                   onChange={(event) =>
//                     setStatus(event.target.value as ProjectLifecycleStatus)
//                   }
//                   className={inputClass}
//                 >
//                   <option value="Planning">Planning</option>
//                   <option value="On Track">On Track</option>
//                   <option value="In Progress">In Progress</option>
//                   <option value="At Risk">At Risk</option>
//                   <option value="Completed">Completed</option>
//                 </select>
//               </div>

//               <div className="flex flex-col gap-2">
//                 <p id="project-priority-label" className={labelClass}>
//                   Operational Priority
//                 </p>

//                 {/* <select id="priority" className={inputClass}>
//                   <option>Low</option>
//                   <option>Medium</option>
//                   <option>High</option>
//                   <option>Critical</option>
//                 </select> */}
//                 <div className="grid grid-cols-4 gap-2" role="group" aria-labelledby="project-priority-label">
//                   {projectPriorities.map((option) => (
//                     <button
//                       key={option}
//                       type="button"
//                       className={`${buttonClass} aria-pressed:border-green-600 aria-pressed:bg-secondary/10`}
//                       aria-pressed={priority === option}
//                       onClick={() => setPriority(option)}
//                     >
//                       {option}
//                     </button>
//                   ))}
//                 </div>
//               </div>
//               {/* <div className="grid w-full min-w-0 grid-cols-1 gap-4 md:col-span-2 md:grid-cols-2 xl:grid-cols-4">
//                 <div className="flex min-w-0 flex-col gap-2">
//                   <label htmlFor="commercialBillingModel" className={labelClass}>
//                     Commercial Billing Model
//                     <span className="ml-1 text-red-500">*</span>
//                   </label>

//                   <select
//                     id="commercialBillingModel"
//                     value={commercialBillingModel}
//                     onChange={(event) =>
//                       setCommercialBillingModel(
//                         event.target.value as CommercialBillingModel,
//                       )
//                     }
//                     className={`${inputClass} w-full min-w-0`}
//                     required
//                   >
//                     <option value="time">Time &amp; Material (Hourly Rate)</option>
//                     <option value="fixed">Fixed Fee</option>
//                     <option value="non">Non-Billable</option>
//                   </select>
//                 </div>

//                 <div className="grid min-w-0 grid-cols-1 gap-4 md:col-span-1 xl:col-span-3 xl:grid-cols-3">
//                   <div className="flex min-w-0 flex-col gap-2">
//                     <label htmlFor="budgetHours" className={labelClass}>
//                       Budgeted Hours
//                       <span className="ml-1 text-red-500">*</span>
//                     </label>

//                     <input
//                       id="budgetHours"
//                       type="number"
//                       min={0}
//                       value={budgetHours}
//                       onChange={(event) =>
//                         setBudgetHours(
//                           event.target.value === ""
//                             ? ""
//                             : Number(event.target.value),
//                         )
//                       }
//                       className={`${inputClass} w-full min-w-0`}
//                       required
//                     />
//                   </div>

//                   {projectType === "billable" && commercialBillingModel !== "non" && (
//                     <div className="flex items-end min-w-0 w-full gap-3">
//                       <div className="flex w-24 shrink-0 flex-col gap-2">
//                         <label htmlFor="currency" className={labelClass}>
//                           Currency
//                         </label>

//                         <select
//                           id="currency"
//                           value={currency}
//                           onChange={(event) =>
//                             setCurrency(event.target.value as Currency)
//                           }
//                           className={`${inputClass} w-full min-w-0`}
//                           required
//                         >
//                           <option value="india">INR</option>
//                           <option value="usa">USD</option>
//                           <option value="dinar">Dinar</option>
//                         </select>
//                       </div>

//                       <div className="flex min-w-0 flex-1 flex-col gap-2">
//                         <label htmlFor="budgetRate" className={labelClass}>
//                           Default Rate per Hour
//                         </label>

//                         <input
//                           id="budgetRate"
//                           type="number"
//                           min={0}
//                           value={budgetRate}
//                           onChange={(event) =>
//                             setBudgetRate(
//                               event.target.value === ""
//                                 ? ""
//                                 : Number(event.target.value),
//                             )
//                           }
//                           className={`${inputClass} w-full min-w-0`}
//                         />
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </div> */}


//               <div className="
//   flex flex-col
//   xl:flex-row
//   xl:items-end
//   w-full min-w-0
//   md:col-span-2
//   gap-4
// ">

 

//   <div className="flex flex-1 min-w-0 flex-col gap-2">
//     <label
//       htmlFor="commercialBillingModel"
//       className={labelClass}
//     >
//       Commercial Billing Model
//       <span className="ml-1 text-red-500">*</span>
//     </label>

//     <select
//       id="commercialBillingModel"
//       value={commercialBillingModel}
//       onChange={(event) =>
//         setCommercialBillingModel(
//           event.target.value as CommercialBillingModel,
//         )
//       }
//       className={inputClass}
//       required
//     >
//       {billingModelOptions.length > 0 ? (
//         billingModelOptions.map((option) => (
//           <option key={option.id} value={option.value}>
//             {option.name}
//           </option>
//         ))
//       ) : (
//         <option value={commercialBillingModel} disabled>
//           {isLoadingDefaults ? "Loading billing models..." : "No billing models available"}
//         </option>
//       )}
//     </select>
//   </div>


 

//   <div className="flex flex-1 min-w-0 flex-col gap-2">
//     <label htmlFor="budgetHours" className={labelClass}>
//       Budgeted Hours
//       <span className="ml-1 text-red-500">*</span>
//     </label>

//     <input
//       id="budgetHours"
//       type="number"
//       min={0}
//       value={budgetHours}
//       onChange={(event) =>
//         setBudgetHours(
//           event.target.value === ""
//             ? ""
//             : Number(event.target.value)
//         )
//       }
//       className={`${inputClass} w-full min-w-0`}
//       required
//     />
//   </div>


  

//   {projectType === "billable" &&
//     commercialBillingModel !== "non" && (

//       <div className="
//         flex flex-1
//         items-end
//         w-full min-w-0
//         gap-2
//       ">

      

//         <div className="
//           flex flex-col
//           w-24 shrink-0
//           gap-2
//         ">
//           <label htmlFor="currency" className={labelClass}>
//             Currency
//           </label>

//           <select
//             id="currency"
//             value={currency}
//             onChange={(event) =>
//               setCurrency(event.target.value as Currency)
//             }
//             className={`${inputClass} w-full min-w-0`}
//             required
//           >
// <option value="INR">INR (₹)</option>
// <option value="USD">USD ($)</option>
// <option value="KWD">KWD (د.ك)</option>
//           </select>
//         </div>


       

//         <div className="
//           flex flex-col
//           flex-1 min-w-0
//           gap-2
//         ">
//           <label htmlFor="budgetRate" className={labelClass}>
//             Default Rate per Hour
//           </label>

//           <input
//             id="budgetRate"
//             type="number"
//             min={0}
//             step={0.01}
//             value={budgetRate}
//             onChange={(event) =>
//               setBudgetRate(
//                 event.target.value === ""
//                   ? ""
//                   : Number(event.target.value)
//               )
//             }
//             className={`${inputClass} w-full min-w-0`}
//           />
//         </div>

//       </div>
//   )}

// </div>
//               {/* <div className="flex flex-col gap-2">
//                 <label className={labelClass}>Staffing Summary</label>
//                 <div className="grid grid-cols-2 gap-2">
//                   <div className={`${inputClass} flex items-center justify-between gap-2`}>
//                     <span>{totalHours} hrs / week</span>
//                   </div>
//                   <div className={`${inputClass} flex items-center justify-between gap-2`}>
//                     <span>{teamMembers.length} team members</span>
//                   </div>
//                 </div>
//               </div> */}
//             </div>
//           </section>

//           <section className={cardClass}>
//             <Header
//               title="Team Staffing & Allocation"
//               subtitle="Assign project leadership and allocate weekly member capacity"
//               number="03"
//               icon={UserRoundPlus}
//             />

//             <div className="flex flex-col gap-6 w-full min-w-0 mt-5">
//               <div className="flex flex-col gap-2 w-full min-w-0">
//                 <label htmlFor="projectManager" className={labelClass}>
//                   Designated Project Lead / Approver
//                   <span className="text-red-500 ml-1">*</span>
//                 </label>

//                 <div
//                   className="
//         flex items-center gap-4
//         w-full min-w-0
//         p-4 rounded-xl
//         border border-gray-200
//         bg-gray-50
//         dark:bg-slate-800/40
//         dark:border-white/15
//       "
//                 >
//                   {/* Manager Avatar */}

//                   <div
//                     className="
//           flex items-center justify-center
//           w-12 h-12 shrink-0
//           rounded-full
//           bg-primary text-white
//           font-semibold
//         "
//                   >
//                     {leadName ? getInitials(leadName) : "?"}
//                   </div>

//                   {/* Manager Details */}

//                   <div className="flex flex-1 min-w-0 flex-col gap-2">
//                     <select
//                       id="projectManager"
//                       className={`${inputClass} w-full min-w-0`}
//                       value={managerValue}
//                       onChange={(event) => setManagerValue(event.target.value)}
//                       required
//                     >
//                       <option value="">{staffQuery.isPending ? "Loading project staff…" : "Select Project Manager"}</option>
//                       {existingLead && (
//                         <option value={existingLeadValue}>{existingLead}</option>
//                       )}

//                       {employees.map((manager) => (
//                         <option key={manager.id} value={manager.id}>
//                           {manager.name} — {manager.designation}
//                         </option>
//                       ))}
//                     </select>

//                     <p
//                       className="
//             text-sm break-all
//             text-gray-500
//             dark:text-gray-400
//           "
//                     >
//                       {selectedManager
//                         ? `${selectedManager.email} · ${selectedManager.department}`
//                         : leadName || staffQuery.isPending || staffQuery.isError ? null : "Please select a project lead"}
//                     </p>
//                     {staffQuery.isError && (
//                       <p role="alert" className="text-sm text-destructive">
//                         {staffQuery.error.message}{" "}
//                         <button type="button" className="underline" onClick={() => void staffQuery.refetch()}>Retry</button>
//                       </p>
//                     )}
//                   </div>
//                 </div>
//               </div>

//               <div className="flex flex-col gap-3 w-full min-w-0">
//                 <div
//                   className="
//         flex flex-wrap
//         items-center justify-between
//         gap-2
//       "
//                 >
//                   <h3 className="text-sm font-semibold">
//                     Allocated Project Staff ({teamMembers.length})
//                   </h3>

//                   <p className="text-sm text-gray-500 dark:text-gray-400">
//                     Total Dedicated:{" "}
//                     <span
//                       className="
//             font-semibold
//             text-gray-900
//             dark:text-gray-200
//           "
//                     >
//                       {totalHours} hrs/wk
//                     </span>
//                   </p>
//                 </div>

//                 <div
//                   className="
//         w-full min-w-0
//         overflow-x-auto
//         rounded-xl
//         border border-gray-200
//         dark:border-white/15
//       "
//                 >
//                   <table
//                     className="
//           w-full min-w-[650px]
//           border-collapse
//           text-left text-sm
//         "
//                   >
//                     <thead
//                       className="
//             bg-gray-50
//             dark:bg-slate-800/60
//             text-gray-600
//             dark:text-gray-400
//           "
//                     >
//                       <tr className="border-b border-gray-200 dark:border-white/10">
//                         <th className="px-5 py-4 font-semibold">TEAM MEMBER</th>

//                         <th className="px-5 py-4 font-semibold">
//                           ROLE DESIGNATION
//                         </th>

//                         <th className="px-5 py-4 font-semibold">
//                           WEEKLY CAPACITY
//                         </th>

//                         <th className="px-3 py-4">
//                           <span className="sr-only">Actions</span>
//                         </th>
//                       </tr>
//                     </thead>

//                     <tbody
//                       className="
//             divide-y divide-gray-200
//             dark:divide-white/10
//           "
//                     >
//                       {teamMembers.map((member) => (
//                         <tr
//                           key={member.id}
//                           className="
//                   hover:bg-gray-50/50
//                   dark:hover:bg-slate-800/30
//                   transition-colors
//                 "
//                         >
//                           <td className="px-5 py-4">
//                             <div className="flex items-center gap-3">
//                               <div
//                                 className="
//                       flex items-center justify-center
//                       w-9 h-9 shrink-0
//                       rounded-full
//                       bg-primary text-white
//                       text-xs font-semibold
//                     "
//                               >
//                                 {getInitials(member.name)}
//                               </div>

//                               <div className="flex flex-col gap-1">
//                                 <p className="font-semibold text-sm">
//                                   {member.name}
//                                 </p>

//                                 <p
//                                   className="
//                         text-xs
//                         text-gray-500
//                         dark:text-gray-400
//                       "
//                                 >
//                                   {member.designation}
//                                 </p>
//                               </div>
//                             </div>
//                           </td>

//                           <td className="px-5 py-4">
//                             <input
//                               type="text"
//                               aria-label={`${member.name} project role`}
//                               value={member.role}
//                               onChange={(e) =>
//                                 updateRole(member.id, e.target.value)
//                               }
//                               className="
//                       w-full max-w-[220px]
//                       px-3 py-2
//                       rounded-lg
//                       border border-gray-200
//                       dark:border-white/15
//                       bg-gray-50
//                       dark:bg-slate-800/40
//                       text-primary
//                       text-sm
//                       outline-none
//                       focus:border-primary
//                     "
//                             />
//                           </td>

//                           <td className="px-5 py-4">
//                             <div className="flex items-center gap-2">
//                               <input
//                                 type="number"
//                                 min={0}
//                                 max={168}
//                                 aria-label={`${member.name} weekly hours`}
//                                 value={member.hours}
//                                 onChange={(e) =>
//                                   updateHours(member.id, e.target.value)
//                                 }
//                                 className="
//                         w-20
//                         px-2 py-2
//                         text-center
//                         font-semibold
//                         rounded-lg
//                         border border-gray-200
//                         dark:border-white/15
//                         bg-transparent
//                         outline-none
//                         focus:border-primary
//                         [appearance:textfield]
//                         [&::-webkit-inner-spin-button]:appearance-none
//                         [&::-webkit-outer-spin-button]:appearance-none
//                       "
//                               />

//                               <span
//                                 className="
//                       text-sm whitespace-nowrap
//                       text-gray-500
//                       dark:text-gray-400
//                     "
//                               >
//                                 hrs/wk
//                               </span>
//                             </div>
//                           </td>

//                           <td className="px-3 py-4">
//                             <button
//                               type="button"
//                               aria-label={`Remove ${member.name}`}
//                               onClick={() => removeMember(member.id)}
//                               className="
//                       flex items-center justify-center
//                       p-2 rounded-md
//                       text-gray-500
//                       hover:text-red-500
//                       hover:bg-red-500/10
//                       transition-colors
//                       focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500
//                       cursor-pointer
//                     "
//                             >
//                               <X size={18} />
//                             </button>
//                           </td>
//                         </tr>
//                       ))}

//                       {teamMembers.length === 0 && (
//                         <tr>
//                           <td
//                             colSpan={4}
//                             className="
//                     py-8 text-center
//                     text-gray-500
//                   "
//                           >
//                             No team members assigned.
//                           </td>
//                         </tr>
//                       )}
//                     </tbody>
//                   </table>
//                 </div>

//                 {staffQuery.isError && (
//                   <p role="alert" className="text-sm text-destructive">
//                     {staffQuery.error.message}{" "}
//                     <button type="button" className="underline" onClick={() => void staffQuery.refetch()}>
//                       Retry
//                     </button>
//                   </p>
//                 )}

//                 {showAddMember ? (
//                   <div className="flex flex-col gap-3 rounded-xl border border-primary/50 bg-primary/[0.03] p-3 dark:bg-primary/10 sm:flex-row sm:items-center">
//                     <label htmlFor="additionalTeamMember" className="sr-only">
//                       Select employee to add to project team
//                     </label>
//                     <select
//                       id="additionalTeamMember"
//                       aria-label="Select employee to add to project team"
//                       className={`${inputClass} min-w-0 flex-1`}
//                       value={newMemberId}
//                       disabled={staffQuery.isPending || staffQuery.isError || availableEmployees.length === 0}
//                       onChange={(event) => setNewMemberId(event.target.value)}
//                     >
//                       {availableEmployees.length === 0 ? (
//                         <option value="">All employees are assigned</option>
//                       ) : (
//                         availableEmployees.map((employee) => (
//                           <option key={employee.id} value={String(employee.id)}>
//                             {employee.name} ({employee.designation})
//                           </option>
//                         ))
//                       )}
//                     </select>

//                     <button
//                       type="button"
//                       onClick={addMember}
//                       disabled={!newMemberId || staffQuery.isPending || staffQuery.isError}
//                       className="rounded-lg bg-primary px-5 py-2.5 font-medium text-white transition-colors enabled:hover:bg-green-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:opacity-50"
//                     >
//                       Add to Team
//                     </button>

//                     <button
//                       type="button"
//                       onClick={cancelAddMember}
//                       className="rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary dark:text-gray-300 dark:hover:bg-white/10"
//                     >
//                       Cancel
//                     </button>
//                   </div>
//                 ) : (
//                   <button
//                     type="button"
//                     disabled={staffQuery.isPending || staffQuery.isError || availableEmployees.length === 0}
//                     onClick={openAddMember}
//                     className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-primary/60 bg-primary/5 px-4 py-3 text-sm font-medium text-primary transition-colors enabled:hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:opacity-50 dark:border-accent/60 dark:text-accent dark:enabled:hover:bg-accent/15"
//                   >
//                     <UserRoundPlus size={19} aria-hidden="true" />
//                     Assign Additional Team Member
//                   </button>
//                 )}
//               </div>
//             </div>
//           </section>

//           <section className={cardClass}>
//             <Header
//               title="Initial Milestones & Work Packages"
//               subtitle="Break down initial deliverables for immediate timesheet logging"
//               number="04"
//               icon={ClipboardList}
//             />

//             <div className="flex flex-col gap-4 w-full min-w-0 mt-5">
//               <div
//                 className="
//       w-full min-w-0
//       overflow-x-auto
//       rounded-xl
//       border border-gray-200
//       dark:border-white/15
//     "
//               >
//                 <table
//                   className="
//         w-full min-w-[700px]
//         border-collapse
//         text-left text-sm
//       "
//                 >
//                   <thead
//                     className="
//           bg-primary/5
//           dark:bg-slate-800/60
//           text-gray-600
//           dark:text-gray-400
//         "
//                   >
//                     <tr
//                       className="
//             border-b border-gray-200
//             dark:border-white/10
//           "
//                     >
//                       <th className="w-[65%] px-5 py-4 font-semibold">
//                         TASK CODE & TITLE
//                       </th>

//                       <th className="px-5 py-4 font-semibold whitespace-nowrap">
//                         EST. HOURS
//                       </th>

//                       <th className="px-5 py-4 font-semibold text-center">
//                         BILLABLE
//                       </th>

//                       <th className="px-3 py-4">
//                         <span className="sr-only">Actions</span>
//                       </th>
//                     </tr>
//                   </thead>

//                   <tbody
//                     className="
//           divide-y divide-gray-200
//           dark:divide-white/10
//         "
//                   >
//                     {workPackages.map((task) => (
//                       <tr
//                         key={task.id}
//                         className="
//                 hover:bg-gray-50/50
//                 dark:hover:bg-slate-800/30
//                 transition-colors
//               "
//                       >
//                         <td className="px-5 py-3">
//                           <div
//                             className="
//                   flex items-center gap-3
//                   w-full min-w-0
//                 "
//                           >
//                             {task.taskCode && <div
//                               className="
//                     flex items-center justify-center
//                     w-fit px-3 py-2
//                     shrink-0
//                     rounded-md
//                     bg-secondary/20
//                     text-black
//                     text-xs font-semibold
//                     whitespace-nowrap
//                   "
//                             >
//                               {task.taskCode}
//                             </div>}

//                             <input
//                               type="text"
//                               disabled={isSubmitting}
//                               aria-label={`${task.name || "Work package"} title`}
//                               placeholder="Enter work package title..."
//                               value={task.name}
//                               onChange={(e) =>
//                                 updateTaskName(task.id, e.target.value)
//                               }
//                               onBlur={() => handleTaskBlur(task)}
//                               className="
//                       flex-1 w-full min-w-0
//                       px-3 py-2.5
//                       rounded-lg
//                       border border-gray-200
//                       dark:border-white/15
//                       bg-transparent
//                       text-sm
//                       outline-none
//                       focus:border-primary
//                       placeholder:text-gray-400
//                     "
//                             />
//                           </div>
//                         </td>

//                         <td className="px-5 py-3">
//                           <div className="flex items-center gap-2">
//                             <input
//                               type="number"
//                               min={0}
//                               disabled={isSubmitting}
//                               aria-label={`Estimated hours for ${task.name || "work package"}`}
//                               value={task.hours}
//                               onChange={(e) =>
//                                 updateTaskHours(task.id, e.target.value)
//                               }
//                               onBlur={() => handleTaskBlur(task)}
//                               className="
//                       w-20
//                       px-2 py-2.5
//                       rounded-lg
//                       border border-gray-200
//                       dark:border-white/15
//                       bg-transparent
//                       text-center
//                       text-sm font-semibold
//                       outline-none
//                       focus:border-primary
//                       [appearance:textfield]
//                       [&::-webkit-inner-spin-button]:appearance-none
//                       [&::-webkit-outer-spin-button]:appearance-none
//                     "
//                             />

//                             <span
//                               className="
//                     text-sm
//                     text-gray-500
//                     dark:text-gray-400
//                     whitespace-nowrap
//                   "
//                             >
//                               hrs
//                             </span>
//                           </div>
//                         </td>

//                         <td className="px-5 py-3">
//                           <div className="flex items-center justify-center">
//                             <button
//                               type="button"
//                               disabled={isSubmitting}
//                               role="switch"
//                               aria-label={`Billable setting for ${task.name || "work package"}`}
//                               aria-checked={task.billable}
//                               onClick={() => toggleBillable(task.id)}
//                               className={`
//                       relative
//                       w-11 h-6 shrink-0
//                       rounded-full
//                       transition-colors duration-300
//                       cursor-pointer
//                       hover:ring-2 hover:ring-secondary/40
//                       focus-visible:outline-2
//                       focus-visible:outline-offset-2
//                       focus-visible:outline-primary
//                       ${
//                         task.billable
//                           ? "bg-secondary"
//                           : "bg-gray-300 dark:bg-slate-600"
//                       }
//                     `}
//                             >
//                               <span
//                                 className={`
//                         absolute top-1 left-1
//                         w-4 h-4
//                         rounded-full
//                         bg-white
//                         shadow-sm
//                         transition-transform duration-300
//                         ${task.billable ? "translate-x-5" : "translate-x-0"}
//                       `}
//                               />
//                             </button>
//                           </div>
//                         </td>

//                         <td className="px-3 py-3">
//                           <button
//                             type="button"
//                             disabled={isSubmitting}
//                             aria-label={`Delete ${task.name || "work package"}`}
//                             onClick={() => removeTask(task.id)}
//                             className="
//                     flex items-center justify-center
//                     p-2 rounded-md
//                     text-gray-500
//                     hover:text-red-500
//                     hover:bg-red-500/10
//                     transition-colors
//                     focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500
//                     cursor-pointer
//                   "
//                           >
//                             <Trash2 size={17} />
//                           </button>
//                         </td>
//                       </tr>
//                     ))}

//                     {workPackages.length === 0 && (
//                       <tr>
//                         <td
//                           colSpan={4}
//                           className="
//                   py-8 text-center
//                   text-gray-500
//                   dark:text-gray-400
//                 "
//                         >
//                           No work package tasks added.
//                         </td>
//                       </tr>
//                     )}
//                   </tbody>

//                   <tfoot
//                     className="
//           bg-primary/5
//           dark:bg-slate-800/60
//           border-t border-gray-200
//           dark:border-white/10
//         "
//                   >
//                     <tr>
//                       <td colSpan={4} className="px-5 py-4">
//                         <div
//                           className="
//                 flex flex-wrap
//                 items-center justify-between
//                 gap-3
//                 text-sm
//               "
//                         >
//                           <div
//                             className="
//                   flex flex-wrap
//                   items-center gap-2
//                 "
//                           >
//                             <span className="font-semibold">
//                               Initial Deliverables Subtotal:
//                             </span>

//                             <span
//                               className="
//                     text-secondary
//                     font-semibold
//                   "
//                             >
//                               {allocatedHours} hrs allocated
//                             </span>

//                             <span
//                               className="
//                     text-gray-500
//                     dark:text-gray-400
//                   "
//                             >
//                               of {budgetHours || 0} hrs budget (
//                               {allocatedPercentage}%)
//                             </span>
//                           </div>

//                           <div className="flex items-center gap-2">
//                             <span
//                               className="
//                     text-gray-500
//                     dark:text-gray-400
//                   "
//                             >
//                               {remainingHours < 0
//                                 ? "Over Budget:"
//                                 : "Remaining Unassigned:"}
//                             </span>

//                             <span
//                               className={`
//                     font-semibold
//                     ${
//                       remainingHours < 0
//                         ? "text-red-500"
//                         : "text-green-900 dark:text-gray-200"
//                     }
//                   `}
//                             >
//                               {Math.abs(remainingHours)} hrs
//                             </span>
//                           </div>
//                         </div>
//                       </td>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>

//               <button
//                 type="button"
//                 disabled={isSubmitting}
//                 onClick={addWorkPackage}
//                 className="
//         flex items-center gap-2
//         self-start
//         text-secondary
//         text-sm font-medium
//         rounded-sm hover:underline hover:text-primary dark:hover:text-accent
//         transition-colors
//         focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary
//         cursor-pointer
//       "
//               >
//                 <Plus size={19} />
//                 Add Work Package Task
//               </button>
//             </div>
//           </section>
//         </div>

//         <div
//           className="
//   flex flex-col gap-1
//   w-full min-w-0
//   h-fit
//   xl:sticky xl:top-4
// "
//         >
//           <aside
//             aria-labelledby="configuration-forecast-title"
//             className="min-w-0 h-fit rounded-xl border border-secondary/15 bg-white p-5 sm:p-6 dark:border-white/15 dark:bg-slate-900"
//           >
//             <div className="flex items-center justify-between gap-2">
//               <h2 id="configuration-forecast-title" className="text-lg font-semibold">
//                 Configuration Forecast
//               </h2>
//               {/* <span className="text-sm font-semibold text-green-700 dark:text-green-400">
//                 Live Preview
//               </span> */}
//               <div className="flex items-center gap-2">
//   <span className="relative flex h-3 w-3">
//     <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping" />
//     <span className="relative inline-flex h-3 w-3 rounded-full bg-green-600" />
//   </span>

//   <span className="text-sm font-semibold text-green-600">
//     Live Preview
//   </span>
// </div>
//             </div>

//             <div className="my-4 border-t border-green-200 dark:border-white/10" />

//             <dl className="space-y-4 text-sm">
//               {forecastRows.map((item) => (
//                 <div key={item.label} className="flex items-center justify-between gap-3">
//                   <dt className="text-gray-600 dark:text-gray-400">{item.label}</dt>
//                   <dd
//                     className={[
//                       "text-right font-semibold",
//                       item.mono ? "font-mono" : "",
//                       item.accent ? "text-green-700 dark:text-green-400" : "",
//                     ].join(" ")}
//                   >
//                     {item.value}
//                   </dd>
//                 </div>
//               ))}
//             </dl>

//             {runsShort && projectedWeeks !== null && targetWeeks !== null && (
//               <div
//                 role="status"
//                 className="mt-5 flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-300"
//               >
//                 <AlertTriangle size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
//                 <p className="leading-relaxed">
//                   <strong>Run Rate Alert:</strong> At {forecastNumber(weeklyHours, 0)} hrs/wk,{" "}
//                   {forecastNumber(Number(budgetHours), 0)} hrs burns out in{" "}
//                   <strong>{forecastNumber(projectedWeeks)} wks</strong> vs. your{" "}
//                   <strong>{forecastNumber(targetWeeks, Number.isInteger(targetWeeks) ? 0 : 1)}-wk</strong> timeline.
//                 </p>
//               </div>
//             )}

//             <div className="mt-5 space-y-3 rounded-lg border border-green-100 bg-green-50/60 p-4 dark:border-white/10 dark:bg-slate-800">
//               <div className="flex items-center justify-between gap-2 text-sm">
//                 <span className="font-semibold">Weekly Capacity Load</span>
//                 <span className="font-mono font-semibold text-green-700 dark:text-green-400">
//                   {forecastNumber(weeklyHours, 0)} hrs / week
//                 </span>
//               </div>
//               <div
//                 role="progressbar"
//                 aria-label="Weekly capacity allocated"
//                 aria-valuemin={0}
//                 aria-valuemax={100}
//                 aria-valuenow={Math.min(capacityPercent, 100)}
//                 className="h-2 w-full overflow-hidden rounded-full bg-green-100 dark:bg-white/10"
//               >
//                 <div
//                   className={`h-full rounded-full transition-[width] duration-300 ${capacityPercent > 100 ? "bg-amber-500" : "bg-green-700"}`}
//                   style={{ width: `${Math.min(capacityPercent, 100)}%` }}
//                 />
//               </div>
//               <div className="flex items-center justify-between gap-2 text-xs text-gray-600 dark:text-gray-400">
//                 <span>{capacityLabel}</span>
//                 <span>{capacityPercent}% Allocated</span>
//               </div>
//             </div>
//           </aside>

//           <aside
//             className="
//             min-w-0
//             bg-white
//             dark:bg-slate-900
//             rounded-xl
//             border border-green-200
//             dark:border-white/15
//             p-4 sm:p-6
//             h-fit
            
//           "
//           >
//             <div className="flex items-center justify-between gap-2">
//               <div className="flex flex-col items-start ">
//                 <h2 className="text-start font-semibold">
//                   Timesheet Governance
//                 </h2>
//                 <p className="text-sm">
//                   Compliance controls enforced at submission
//                 </p>
//               </div>

//               <span className=" text-green-800 px-3 py-1 rounded-full text-xs">
//                 <ShieldCheck size={16} />
//               </span>
//             </div>

//             <div className="border-t border-secondary/20 dark:border-white/15 my-5" />

//             <div className="mt-4 space-y-6">
//               <div className="flex justify-between">
//                 <div className="flex flex-col">
//                   <h1 className="text-[15px] font-semibold">
//                     Enforce task-level linkage
//                   </h1>
//                   <p className="text-[11px] ">
//                     All logged hours must bind to an approved work package
//                   </p>
//                 </div>
//                 <button
//                   type="button"
//                   role="switch"
//                   aria-label="Enforce task-level linkage"
//                   aria-checked={enforceTask}
//                   onClick={() => toggleEnforce()}
//                   className={`
//                       relative
//                       w-11 h-6 shrink-0
//                       rounded-full
//                       transition-colors duration-300
//                       cursor-pointer
//                       hover:ring-2 hover:ring-secondary/40
//                       focus-visible:outline-2
//                       focus-visible:outline-offset-2
//                       focus-visible:outline-primary
//                       ${
//                         enforceTask
//                           ? "bg-secondary"
//                           : "bg-gray-300 dark:bg-slate-600"
//                       }
//                     `}
//                 >
//                   <span
//                     className={`
//                         absolute top-1 left-1
//                         w-4 h-4
//                         rounded-full
//                         bg-white
//                         shadow-sm
//                         transition-transform duration-300
//                         ${enforceTask ? "translate-x-5" : "translate-x-0"}
//                       `}
//                   />
//                 </button>
//               </div>
//               <div className="flex justify-between">
//                 <div className="flex flex-col">
//                   <h1 className="text-[15px] font-semibold">
//                     Require PM approval queue
//                   </h1>
//                   <p className="text-[11px] ">
//                     Submissions route to Maya Patel before payroll sync
//                   </p>
//                 </div>
//                 <button
//                   type="button"
//                   role="switch"
//                   aria-label="Require project manager approval"
//                   aria-checked={requirePM}
//                   onClick={() => togglerequirePM()}
//                   className={`
//                       relative
//                       w-11 h-6 shrink-0
//                       rounded-full
//                       transition-colors duration-300
//                       cursor-pointer
//                       hover:ring-2 hover:ring-secondary/40
//                       focus-visible:outline-2
//                       focus-visible:outline-offset-2
//                       focus-visible:outline-primary
//                       ${
//                         requirePM
//                           ? "bg-secondary"
//                           : "bg-gray-300 dark:bg-slate-600"
//                       }
//                     `}
//                 >
//                   <span
//                     className={`
//                         absolute top-1 left-1
//                         w-4 h-4
//                         rounded-full
//                         bg-white
//                         shadow-sm
//                         transition-transform duration-300
//                         ${requirePM ? "translate-x-5" : "translate-x-0"}
//                       `}
//                   />
//                 </button>
//               </div>
//               <div className="flex justify-between">
//                 <div className="flex flex-col">
//                   <h1 className="text-[15px] font-semibold">
//                     Proactive threshold alerts
//                   </h1>
//                   <p className="text-[11px] ">
//                     Notify lead when cumulative hours hit 80% (640 hrs)
//                   </p>
//                 </div>
//                 <button
//                   type="button"
//                   role="switch"
//                   aria-label="Proactive threshold alerts"
//                   aria-checked={proactive}
//                   onClick={() => toggleProactive()}
//                   className={`
//                       relative
//                       w-11 h-6 shrink-0
//                       rounded-full
//                       transition-colors duration-300
//                       cursor-pointer
//                       hover:ring-2 hover:ring-secondary/40
//                       focus-visible:outline-2
//                       focus-visible:outline-offset-2
//                       focus-visible:outline-primary
//                       ${
//                         proactive
//                           ? "bg-secondary"
//                           : "bg-gray-300 dark:bg-slate-600"
//                       }
//                     `}
//                 >
//                   <span
//                     className={`
//                         absolute top-1 left-1
//                         w-4 h-4
//                         rounded-full
//                         bg-white
//                         shadow-sm
//                         transition-transform duration-300
//                         ${proactive ? "translate-x-5" : "translate-x-0"}
//                       `}
//                   />
//                 </button>
//               </div>

              
// <div className="flex items-center justify-between gap-4 rounded-lg border border-secondary bg-secondary/10 p-3 dark:border-white/15 dark:bg-secondary/20">
//   <label
//     htmlFor="alertThreshold"
//     className="text-[13px] font-semibold"
//   >
//     Alert threshold (%)
//   </label>

//   <input
//     id="alertThreshold"
//     type="number"
//     min={1}
//     max={100}
//     value={alertThreshold}
//     onChange={(e) => {
//       const value = e.target.value;
//       setAlertThreshold(value === "" ? "" : Number(value));
//     }}
//     className="w-20 rounded-md border border-secondary/30 bg-background px-2 py-1.5 text-center text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-white/15"
//   />
// </div>

//               <div className="flex justify-between">
//                 <div className="flex flex-col">
//                   <h1 className="text-[15px] font-semibold">
//                     Allow weekend time logging
//                   </h1>
//                   <p className="text-[11px] ">
//                     Permit assigned team members to log hours on Sat and Sun
//                   </p>
//                 </div>
//                 <button
//                   type="button"
//                   role="switch"
//                   aria-label="Allow weekend time logging"
//                   aria-checked={allowWeekend}
//                   onClick={() => toggleAllowWeekend()}
//                   className={`
//                       relative
//                       w-11 h-6 shrink-0
//                       rounded-full
//                       transition-colors duration-300
//                       cursor-pointer
//                       hover:ring-2 hover:ring-secondary/40
//                       focus-visible:outline-2
//                       focus-visible:outline-offset-2
//                       focus-visible:outline-primary
//                       ${
//                         allowWeekend
//                           ? "bg-secondary"
//                           : "bg-gray-300 dark:bg-slate-600"
//                       }
//                     `}
//                 >
//                   <span
//                     className={`
//                         absolute top-1 left-1
//                         w-4 h-4
//                         rounded-full
//                         bg-white
//                         shadow-sm
//                         transition-transform duration-300
//                         ${allowWeekend ? "translate-x-5" : "translate-x-0"}
//                       `}
//                   />
//                 </button>
//               </div>
//             </div>

//             <div
//               className="
//               flex justify-center items-center gap-3
//               bg-green-50
//               dark:bg-amber-900/20
//               dark:border-amber-800
//               rounded-lg p-4 mt-4
//               text-sm text-black
//               dark:text-amber-400
//             "
//             >
//               <Shield size={20} className="shrink-0 text-green-700" />

//               <p className="leading-normal ">
//                 <strong>Policy Compliant:</strong>
//                 <span className="text-gray-700">
//                   Standard Enterprise Governance(V4.2) automatically applied.
//                 </span>
//               </p>
//             </div>

//             {defaultsError && (
//               <p className="mt-4 text-sm text-red-600" role="alert">
//                 {defaultsError}
//               </p>
//             )}

//             {submitError && (
//               <p className="mt-4 text-sm text-red-600" role="alert">
//                 {submitError}
//               </p>
//             )}
//           </aside>
//         </div>
//       </div>
//       <footer
//         className="
//     fixed
//     bottom-0
//     left-0 lg:left-[var(--dashboard-sidebar-width,0px)]
//     right-0
//     lg:transition-[left] lg:duration-500 lg:ease-[cubic-bezier(0.65,0,0.35,1)]
//     z-40
//     bg-white dark:bg-slate-900
//     border-t border-gray-200
//     dark:border-white/15
//     p-4 sm:px-6
//   "
//       >
//         <div
//           className="
//      flex flex-wrap
//     items-center
//     justify-between
//     gap-4
//     min-w-0
//     "
//         >
//           <p className="text-sm text-gray-600 dark:text-gray-400">
//             Fields marked with
//             <span className="text-red-500 mx-1">*</span>
//             are required to save a project.
//           </p>

//           <div
//             className="
//       flex flex-wrap
//       items-center
//       justify-end
//       gap-3
//       w-full lg:w-auto
//     "
//           >
//             <button
//               type="button"
//               onClick={() => {
//                 if (!project) discardCreateDraft();
//                 router.push("/project-management");
//               }}
//               className="
//           rounded-lg
//           dark:border-white/20
//           px-4 py-2
//           text-sm font-medium
//           cursor-pointer transition-colors
//           hover:bg-secondary/10 dark:hover:bg-secondary/20
//           focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary
//         "
//             >
//               Discard and Exit
//             </button>

//             <button
//               type="button"
//               onClick={() => void handleSaveProject(true)}
//               disabled={saveDisabled}
//               className="
//           rounded-lg
//           border border-gray-300
//           dark:border-white/20
//           px-4 py-2
//           text-sm font-medium
//           whitespace-nowrap
//           cursor-pointer
//           transition-colors enabled:hover:bg-secondary/10 dark:enabled:hover:bg-secondary/20
//           focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary
//           disabled:cursor-not-allowed
//           disabled:opacity-60
//         "
//             >
//               {saveDraftPending ? "Saving Draft..." : "Save Draft"}
//             </button>

//             <button
//               type="button"
//               onClick={() => void handleSaveProject()}
//               disabled={saveDisabled}
//               className="
//           rounded-lg
//           bg-green-700
//           px-4 py-2
//           text-sm font-semibold
//           text-white
//           whitespace-nowrap
//           cursor-pointer
//           transition-colors enabled:hover:bg-green-800 dark:enabled:hover:bg-green-600
//           focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary
//           disabled:cursor-not-allowed
//           disabled:opacity-60
//         "
//             >
//               {isLoadingDefaults
//                 ? "Loading defaults..."
//                 : saveDraftPending
//                   ? "Saving Draft..."
//                   : isSaving
//                     ? project ? "Saving..." : "Creating..."
//                     : isDraftProject ? "Save Project" : project ? "Save Changes" : "Create Project"}
//             </button>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }

// export default CreateNewProject;



// // "use client"

// // import {
// //   UsersRound,
// //   CircleCheck,
// //   Plane,
// //   ClipboardCheck,
// //   TrendingUp,
// //   TrendingDown,
// //   Plus,
// //   Edit,
// //   Check,
// //   FileSearch,
// // } from "lucide-react";

// // import React, { useState } from "react";

// // import {
// //   EllipsisVertical,
// //   Pencil,
// //   Trash2,
// //   Eye,
// // } from "lucide-react";

// // import {
// //   Menu,
// //   MenuItem,
// //   IconButton,
// //   ListItemIcon,
// //   ListItemText,
// //   Dialog,
// //   DialogTitle,
// //   DialogContent,
// //   DialogActions,
// //   TextField,
// //   Button,
// // } from "@mui/material";

// // const payrollData = [
// //  {
// //   id: 1,
// //   projectname: "Dforce",
// //   startdate: "2026-07-01",
// //   enddate: "2026-07-31",
// //   status: "On Track",
// //   progress: 80,
// // },
// //   {
// //    id: 2,
// //     projectname: "AI Interview",
// //     startdate: "July 2026",
// //     enddate: "July 2026",
// //     status:"In Progress",
// //     progress:70,
// //   },
// //   {
// //       id: 3,
// //     projectname: "DHire",
// //     startdate: "July 2026",
// //     enddate: "July 2026",
// //     status:"On Track",
// //     progress:90,
// //   },
// //   {
// //       id: 4,
// //     projectname: "Eagel Vue",
// //     startdate: "July 2026",
// //     enddate: "July 2026",
// //     status:"In Progress",
// //     progress:92,
// //   },
// //   {
// //      id: 5,
// //     projectname: "Collector Studio",
// //     startdate: "July 2026",
// //     enddate: "July 2026",
// //     status:"At Risk",
// //     progress:40,
// //   },
// // ];
// // const kpiData = [
// //   {
// //     id: 1,
// //     title: "Total Employees",
// //     value: 8,
// //     percentage: 5,
// //     status:"Active Projects",
// //     icon: UsersRound,
// //     trend: "up",
// //     graph: [10, 25, 17, 22, 20, 26, 24, 30],
// //   },
// //   {
// //     id: 2,
// //     title: "Present Today",
// //     value: 3,
// //     percentage: 2,
// //     status:"Completed",
// //     icon: Check,
// //     trend: "up",
// //     graph: [12, 28, 17, 24, 19, 23, 26, 34],
// //   },
// //   {
// //     id: 3,
// //     title: "On Leave",
// //     value: 1,
// //     percentage: 1,
// //     status:"Overdue",
// //     icon: Plane,
// //     trend: "up",
// //     graph: [15, 30, 19, 27, 16, 24, 18, 32],
// //   },
// //   {
// //     id: 4,
// //     title: "Pending Approvals",
// //     value: "75%",
// //     percentage: 1,
// //     status:"On Track",
// //     icon: ClipboardCheck,
// //     trend: "down",
// //     graph: [12, 24, 17, 27, 16, 22, 15, 29],
// //   },
// // ];

// // type Project = (typeof payrollData)[number];

// // const emptyProject: Project = {
// //   id: 0,
// //   projectname: "",
// //   startdate: "",
// //   enddate: "",
// //   progress: 0,
// //   status: "On Track",
// // };

// // // const emptyProject: ProjectDraft = {
// // //   id: 0,
// // //   projectname: "",
// // //   startdate: "",
// // //   enddate: "",
// // //   progress: "",
// // //   status: "On Track",
// // // };

// // export default function ProjectManagement() {

// //   type Project = (typeof payrollData)[number];

// // const [projects, setProjects] =
// //   useState<Project[]>(payrollData);

// // const [anchorEl, setAnchorEl] =
// //   useState<HTMLElement | null>(null);

// // const [selectedProject, setSelectedProject] =
// //   useState<Project | null>(null);

// // const [action, setAction] =
// //   useState<"add" |"edit" | "delete" | "view" | null>(null);

// // // const [draft, setDraft] =
// // //   useState<Project | null>(null);

// // const [draft, setDraft] =
// //   useState<Project | null>(null);

// // // const emptyProject: Project = {
// // //   id: 0,
// // //   projectname: "",
// // //   startdate: "",
// // //   enddate: "",
// // //   progress: 0,
// // //   status: "On Track",
// // // };

// // const kpiData = [
// //   {
// //     id: 1,
// //     status: "Total Projects",
// //     value: projects.length,
// //     icon: UsersRound,
// //   },
// //   {
// //     id: 2,
// //     status: "Completed",
// //     value: projects.filter(
// //       (project) => project.progress === 100
// //     ).length,
// //     icon: Check,
// //   },
// //   {
// //     id: 3,
// //     status: "At Risk",
// //     value: projects.filter(
// //       (project) => project.status === "At Risk"
// //     ).length,
// //     icon: Plane,
// //   },
// //   {
// //     id: 4,
// //     status: "On Track",
// //     value: projects.length
// //       ? `${Math.round(
// //           (projects.filter(
// //             (project) => project.status === "On Track"
// //           ).length /
// //             projects.length) *
// //             100
// //         )}%`
// //       : "0%",
// //     icon: ClipboardCheck,
// //   },
// // ];

// // const handleNewProject = () => {
// //   setSelectedProject(null);

// //   setDraft({ ...emptyProject });

// //   setAction("add");
// // };

// // const handleDeleteProject = () => {
// //   if (!selectedProject) return;

// //   setProjects((prev) =>
// //     prev.filter(
// //       (project) => project.id !== selectedProject.id
// //     )
// //   );

// //   handleDialogClose();
// // };

// // const handleMenuOpen = (
// //   event: React.MouseEvent<HTMLButtonElement>,
// //   project: Project
// // ) => {
// //   event.stopPropagation();

// //   setAnchorEl(event.currentTarget);

// //   setSelectedProject(project);
// // };

// // const handleMenuClose = () => {
// //   setAnchorEl(null);
// // };

// // const handleAction = (
// //   type: "edit" | "delete" | "view"
// // ) => {
// //   if (!selectedProject) return;

// //   if (type === "edit") {
// //     setDraft({ ...selectedProject });
// //   }

// //   setAction(type);

// //   handleMenuClose();
// // };

// // const handleDialogClose = () => {
// //   setAction(null);
// //   setDraft(null);
// //   setSelectedProject(null);
// // };

// // const handleSaveProject = () => {
// //   if (!draft) return;

// //   // Step 1: Validate all fields

// //   if (
// //     !draft.projectname.trim() ||
// //     !draft.startdate.trim() ||
// //     !draft.enddate.trim() ||
// //     draft.enddate < draft.startdate ||
// //     draft.progress === "" ||
// //     !Number.isFinite(draft.progress) ||
// //     draft.progress < 0 ||
// //     draft.progress > 100
// //   ) {
// //     return;
// //   }

// //   // Step 2: Convert draft into valid Project data

// //   const projectToSave: Project = {
// //     ...draft,
// //     projectname: draft.projectname.trim(),
// //     progress: draft.progress,
// //   };

// //   // Step 3: Add new project

// //   if (action === "add") {
// //     setProjects((prev) => {
// //       const newId =
// //         prev.length > 0
// //           ? Math.max(...prev.map((project) => project.id)) + 1
// //           : 1;

// //       const newProject: Project = {
// //         ...projectToSave,
// //         id: newId,
// //       };

// //       return [...prev, newProject];
// //     });
// //   }

// //   // Step 4: Update existing project

// //   else if (action === "edit") {
// //     setProjects((prev) =>
// //       prev.map((project) =>
// //         project.id === projectToSave.id
// //           ? projectToSave
// //           : project
// //       )
// //     );
// //   }

// //   // Step 5: Close dialog

// //   handleDialogClose();
// // };

// //   return (
// //     <div className='flex flex-col'>
// //         {/* <div className='flex justify-end p-4'>
// //         <button className='px-2 py-1.5 bg-secondary text-sm pointer-coarse:pointer flex gap-1 rounded-md text-white'><Plus className='w-5 h-5'/> New Project</button>
// //         </div> */}
// //         <div className="flex justify-end p-4">
// //   <button
// //     type="button"
// //     onClick={handleNewProject}
// //     className="
// //       px-2 py-1.5
// //       bg-secondary
// //       text-sm
// //       cursor-pointer
// //       flex items-center gap-1
// //       rounded-md
// //       text-white
// //     "
// //   >
// //     <Plus className="w-5 h-5" />
// //     New Project
// //   </button>
// // </div>
// //      <div className='flex flex-col'>

// //     <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4 p-4 ">
// //       {kpiData.map((card) => {
// //           const Icon = card.icon;

// //           return (
// //               <div
// //               key={card.id}
// //               className="flex items-start min-h-25 min-w-0 w-full max-w-full p-4 gap-2 dark:!border dark:!border-white/15 dark:!bg-slate-700/20 dark:hover:shadow-[0_0_8px_rgba(101,168,121,0.4)] dark:!text-white flex-col justify-center  rounded-md bg-white dark:!bg-slate-500  hover:shadow-md"
// //               >

// //             <div className="rounded-md bg-light p-2  dark:!bg-gray-800 dark:!text-white ">
// //               <Icon size={18} className="text-primary dark:!text-white" />
// //             </div>
// //             {/* <p className="text-md font-medium text-gray-700 dark:text-gray-300">
// //       {card.title}
// //       </p> */}

// //  <h1 className='text-xl font-semibold'>
// //              {card.status}
// //            </h1>

// //     <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:!text-white pl-4">
// //       {card.value}
// //     </h2>

// //           </div>
// //         );
// //     })}
// //     </div>
// //       <div className=" p-1 sm:p-2 lg:p-4 ">
// //         <div className="bg-white w-full rounded-md dark:!border dark:!border-white/15 dark:!bg-slate-700/20 dark:hover:shadow-[0_0_8px_rgba(101,168,121,0.4)] dark:!text-white">
// //         <h1 className="text-xl font-bold p-6">Recent Payslips</h1>
// //         <div className="w-full overflow-x-auto border border-gray-200 dark:border-gray-700 ">
// //         <table className="w-full border-collapse text-left ">

// //             <thead className="bg-gray-300 dark:bg-gray-800">
// //                 <tr>
// //                     <th className="px-8 py-3 text-sm font-semibold">Project Name</th>
// //                     <th className="px-8 py-3 text-sm font-semibold">Start Date</th>
// //                     <th className="px-8 py-3 text-sm font-semibold">End Date</th>
// //                     <th className="px-8 py-3 text-sm font-semibold">Progress</th>
// //                     <th className="px-8 py-3 text-sm font-semibold">Status</th>
// //                     <th className="px-8 py-3 text-sm font-semibold">Action</th>
// //                 </tr>
// //             </thead>
// //             <tbody>

// //                    {projects.map( (pay) => {
// // return(
// //     <tr key={pay.id} className="border-t text-left border-gray-200  dark:border-gray-700 hover:bg-gray-300/30">
// //     <td  className="px-8 py-3">
// //         {pay.projectname}

// //                     </td>
// //     <td  className="px-8 py-3 ">
// //         {pay.startdate}

// //                     </td>
// //     <td  className="px-8 py-3 ">
// //         {pay.enddate}

// //                     </td>
// //        <td className="px-4 py-3 text-sm text-gray-700 dark:!text-gray-300">
// //                   {/* <progress value={request.progress} /> <span>{request.progress}%</span> */}
// //                    <div  className="flex gap-5">

// //       {/* <progress id="file-progress" value={request.progress} max={100} className="rounded-md"/> */}
// //       <progress
// //   id="file-progress"
// //   value={pay.progress}
// //   max={100}

// //   className={`
// //     w-full h-3 appearance-none
// //     rounded-md overflow-hidden

// //     [&::-webkit-progress-bar]:bg-gray-200
// //     dark:[&::-webkit-progress-bar]:bg-gray-400

// //     [&::-webkit-progress-bar]:rounded-md
// //     [&::-webkit-progress-value]:rounded-md
// //     [&::-moz-progress-bar]:rounded-md

// //     ${
// //       pay.status === "At Risk"
// //         ? `
// //           [&::-webkit-progress-value]:bg-destructive
// //           dark:[&::-webkit-progress-value]:bg-destructive/90
// //           [&::-moz-progress-bar]:bg-destructive
// //           dark:[&::-moz-progress-bar]:bg-destructive/90
// //         `
// //         : pay.status === "In Progress"
// //           ? `
// //             [&::-webkit-progress-value]:bg-warning
// //             dark:[&::-webkit-progress-value]:bg-warning/70
// //             [&::-moz-progress-bar]:bg-warning
// //             dark:[&::-moz-progress-bar]:bg-warning/70
// //           `
// //           : `
// //             [&::-webkit-progress-value]:bg-secondary
// //             dark:[&::-webkit-progress-value]:bg-secondary/70
// //             [&::-moz-progress-bar]:bg-secondary
// //             dark:[&::-moz-progress-bar]:bg-secondary/70
// //           `
// //     }
// //   `}
// // />
// //       <span>{pay.progress}%</span>
// //     </div>
// //                 </td>
// //          <td className="px-0.5 py-1 w-30 text-center">
// //   <span
// //    className={`
// //   inline-flex items-center justify-center
// //   rounded-full px-3 py-1
// //   text-xs font-medium whitespace-nowrap

// //   ${
// //     pay.status === "At Risk"
// //       ? "bg-red-100 text-red-700 dark:bg-red-100/95 dark:text-red-800"
// //       : pay.status === "In Progress"
// //         ? "bg-warning-100 text-warning-700 dark:bg-warning/35 dark:text-warning"
// //         : "bg-green-100 text-green-700 dark:bg-green-200/85 dark:text-secondary"
// //   }
// // `}
// //   >
// //     {pay.status}
// //   </span>
// // </td>
// //                      {/* <td className="px-8 py-3 ">
// //                         <div className='flex gap-1'>
// //         <button className="rounded-md bg-secondary px-1.5 py-1.5 text-white hover:bg-green-700 cursor-pointer">

// //           <Pencil className='w-4 h-4'/>
// //         </button>
// //         <button className="rounded-md bg-secondary px-2 py-1  text-white hover:bg-green-700 cursor-pointer">
// //           <FileSearch className='w-4 h-4'/>
// //         </button>
// //         </div>
// //       </td> */}
// //       <td className="px-8 py-3 text-center">

// //   <IconButton
// //     aria-label={`Actions for ${pay.projectname}`}
// //     onClick={(event) => handleMenuOpen(event, pay)}
// //     className="!text-gray-700 dark:!text-white"
// //     size="small"
// //   >
// //     <EllipsisVertical size={20} />
// //   </IconButton>

// // </td>
// //             </tr>

// // )
// //                    })
// // }

// //             </tbody>
// //         </table>
// //         </div>
// //     </div>
// //     </div>
// //         </div>

// //         <Menu
// //   anchorEl={anchorEl}
// //   open={Boolean(anchorEl)}
// //   onClose={handleMenuClose}

// //   anchorOrigin={{
// //     vertical: "bottom",
// //     horizontal: "right",
// //   }}

// //   transformOrigin={{
// //     vertical: "top",
// //     horizontal: "right",
// //   }}

// //   slotProps={{
// //     paper: {
// //       sx: {
// //         minWidth: 150,
// //         borderRadius: 2,
// //         backgroundColor: "background.paper",
// //         color: "text.primary",
// //       },
// //     },
// //   }}
// // >

// //   {/* Edit */}

// //   <MenuItem onClick={() => handleAction("edit")}>

// //     <ListItemIcon>
// //       <Pencil size={17} />
// //     </ListItemIcon>

// //     <ListItemText primary="Edit" />

// //   </MenuItem>

// //   <MenuItem
// //     onClick={() => handleAction("delete")}
// //     sx={{ color: "error.main" }}
// //   >

// //     <ListItemIcon sx={{ color: "error.main" }}>
// //       <Trash2 size={17} />
// //     </ListItemIcon>

// //     <ListItemText primary="Delete" />

// //   </MenuItem>

// //   {/* View */}

// //   <MenuItem onClick={() => handleAction("view")}>

// //     <ListItemIcon>
// //       <Eye size={17} />
// //     </ListItemIcon>

// //     <ListItemText primary="View" />

// //   </MenuItem>

// // </Menu>

// // <Dialog
// //   open={action === "add" || action === "edit"}
// //   onClose={handleDialogClose}
// //   fullWidth
// //   maxWidth="sm"
// // >
// //   <DialogTitle>
// //     {action === "add" ? "New Project" : "Edit Project"}
// //   </DialogTitle>

// //   <DialogContent dividers>

// //     {draft && (
// //       <div className="flex flex-col gap-5 py-3">

// //         <TextField
// //           label="Project Name"
// //           fullWidth
// //           required
// //           size="small"
// //           value={draft.projectname}
// //           onChange={(e) =>
// //             setDraft({
// //               ...draft,
// //               projectname: e.target.value,
// //             })
// //           }
// //         />

// //         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

// //         <TextField
// //   label="Start Date"
// //   type="date"
// //   fullWidth
// //   required
// //   size="small"
// //   value={draft.startdate}
// //   slotProps={{
// //     inputLabel: {
// //       shrink: true,
// //     },
// //   }}
// //   onChange={(e) =>
// //     setDraft({
// //       ...draft,
// //       startdate: e.target.value,
// //     })
// //   }
// // />

// //          <TextField
// //   label="End Date"
// //   type="date"
// //   fullWidth
// //   required
// //   size="small"
// //   value={draft.enddate}
// //   slotProps={{
// //     inputLabel: {
// //       shrink: true,
// //     },
// //     htmlInput: {
// //       min: draft.startdate || undefined,
// //     },
// //   }}
// //   onChange={(e) =>
// //     setDraft({
// //       ...draft,
// //       enddate: e.target.value,
// //     })
// //   }
// // />

// //         </div>

// //         {/* <TextField
// //           label="Progress (%)"
// //           type="number"
// //           fullWidth
// //           size="small"
// //           value={draft.progress}
// //           slotProps={{
// //             htmlInput: {
// //               min: 0,
// //               max: 100,
// //             },
// //           }}
// //           onChange={(e) =>
// //             setDraft({
// //               ...draft,
// //               progress: Number(e.target.value),
// //             })
// //           }
// //         /> */}
// //   <TextField
// //   label="Progress (%)"
// //   type="number"
// //   fullWidth
// //   size="small"
// //   value={draft.progress}
// //   slotProps={{
// //     htmlInput: {
// //       min: 0,
// //       max: 100,
// //     },
// //   }}
// //   onChange={(e) =>
// //     setDraft({
// //       ...draft,
// //       progress:
// //         e.target.value === ""
// //           ? ""
// //           : Number(e.target.value),
// //     })
// //   }
// // />

// //         <div className="flex items-center gap-3">

// //   <div className="w-full h-2 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">

// //     <div
// //       className="h-full bg-secondary rounded-full transition-all duration-300"
// //       style={{
// //         width: `${Math.min(
// //           100,
// //           Math.max(0, Number(draft.progress))
// //         )}%`,
// //       }}
// //     />

// //   </div>

// //   <span className="text-sm">
// //     {Number(draft.progress)}%
// //   </span>

// // </div>

// //         <TextField
// //           select
// //           label="Status"
// //           fullWidth
// //           size="small"
// //           value={draft.status}
// //           onChange={(e) =>
// //             setDraft({
// //               ...draft,
// //               status: e.target.value,
// //             })
// //           }
// //         >

// //           <MenuItem value="On Track">
// //             On Track
// //           </MenuItem>

// //           <MenuItem value="In Progress">
// //             In Progress
// //           </MenuItem>

// //           <MenuItem value="At Risk">
// //             At Risk
// //           </MenuItem>

// //         </TextField>

// //       </div>
// //     )}

// //   </DialogContent>

// //   <DialogActions sx={{ padding: 2 }}>

// //     <Button
// //       onClick={handleDialogClose}
// //       color="inherit"
// //     >
// //       Cancel
// //     </Button>

// //     <button
// //       type="button"
// //       onClick={handleSaveProject}
// //    disabled={
// //   !draft ||
// //   !draft.projectname.trim() ||
// //   !draft.startdate.trim() ||
// //   !draft.enddate.trim() ||
// //   draft.enddate < draft.startdate ||
// //   draft.progress === "" ||
// //   !Number.isFinite(draft.progress) ||
// //   draft.progress < 0 ||
// //   draft.progress > 100
// // }
// //       className="
// //         bg-secondary
// //         text-white
// //         rounded-md
// //         px-4 py-2
// //         text-sm
// //         cursor-pointer
// //         disabled:opacity-50
// //         disabled:cursor-not-allowed
// //       "
// //     >
// //       {action === "add"
// //         ? "Create Project"
// //         : "Save Changes"}
// //     </button>

// //   </DialogActions>

// // </Dialog>

// // <Dialog
// //   open={action === "delete"}
// //   onClose={handleDialogClose}
// //   fullWidth
// //   maxWidth="xs"
// // >

// //   <DialogTitle>Delete Project</DialogTitle>

// //   <DialogContent>

// //     Are you sure you want to delete{" "}

// //     <strong>
// //       {selectedProject?.projectname}
// //     </strong>

// //     ?

// //   </DialogContent>

// //   <DialogActions>

// //     <Button onClick={handleDialogClose}>
// //       Cancel
// //     </Button>

// //     <Button
// //       color="error"
// //       variant="contained"
// //       onClick={handleDeleteProject}
// //     >
// //       Delete
// //     </Button>

// //   </DialogActions>

// // </Dialog>

// // <Dialog
// //   open={action === "view"}
// //   onClose={handleDialogClose}
// //   fullWidth
// //   maxWidth="sm"
// // >

// //   <DialogTitle>Project Details</DialogTitle>

// //   <DialogContent dividers>

// //     {selectedProject && (
// //       <div className="flex flex-col gap-4 py-3">

// //         <div className="grid grid-cols-[120px_1fr] gap-2">
// //           <span className="text-gray-500">
// //             Project Name
// //           </span>
// //           <span>{selectedProject.projectname}</span>
// //         </div>

// //         <div className="grid grid-cols-[120px_1fr] gap-2">
// //           <span className="text-gray-500">
// //             Start Date
// //           </span>
// //           <span>{selectedProject.startdate}</span>
// //         </div>

// //         <div className="grid grid-cols-[120px_1fr] gap-2">
// //           <span className="text-gray-500">
// //             End Date
// //           </span>
// //           <span>{selectedProject.enddate}</span>
// //         </div>

// //         <div className="grid grid-cols-[120px_1fr] gap-2">
// //           <span className="text-gray-500">
// //             Status
// //           </span>
// //           <span>{selectedProject.status}</span>
// //         </div>

// //  <div className="grid grid-cols-[120px_1fr] gap-2">
// //           <span className="text-gray-500">
// //             Progress
// //           </span>
// //           <span>{selectedProject.progress}%</span>
// //         </div>
// //         <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">

// //           <div
// //             className="h-full bg-secondary rounded-full"
// //             style={{
// //               width: `${selectedProject.progress}%`,
// //             }}
// //           />

// //         </div>

// //       </div>
// //     )}

// //   </DialogContent>

// //   <DialogActions>

// //     <Button onClick={handleDialogClose}>
// //       Close
// //     </Button>

// //   </DialogActions>

// // </Dialog>
// //         </div>
// //   )
// // }

// "use client";

// import React, { useState } from "react";

// import {
//   UsersRound,
//   Check,
//   Plane,
//   ClipboardCheck,
//   Plus,
//   EllipsisVertical,
//   Pencil,
//   Trash2,
//   Eye,
// } from "lucide-react";

// import {
//   Menu,
//   MenuItem,
//   IconButton,
//   ListItemIcon,
//   ListItemText,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   TextField,
//   Button,
// } from "@mui/material";

// type Project = {
//   id: number;
//   projectname: string;
//   startdate: string;
//   enddate: string;
//   status: string;
//   progress: number;
// };

// type ProjectDraft = Omit<Project, "progress"> & {
//   progress: number | "";
// };

// type ProjectAction =
//   | "add"
//   | "edit"
//   | "delete"
//   | "view"
//   | null;

// const projectData: Project[] = [
//   {
//     id: 1,
//     projectname: "Dforce",
//     startdate: "2026-07-01",
//     enddate: "2026-07-31",
//     status: "On Track",
//     progress: 80,
//   },
//   {
//     id: 2,
//     projectname: "AI Interview",
//     startdate: "2026-07-01",
//     enddate: "2026-07-31",
//     status: "In Progress",
//     progress: 70,
//   },
//   {
//     id: 3,
//     projectname: "DHire",
//     startdate: "2026-07-01",
//     enddate: "2026-07-31",
//     status: "On Track",
//     progress: 90,
//   },
//   {
//     id: 4,
//     projectname: "Eagel Vue",
//     startdate: "2026-07-01",
//     enddate: "2026-07-31",
//     status: "In Progress",
//     progress: 92,
//   },
//   {
//     id: 5,
//     projectname: "Collector Studio",
//     startdate: "2026-07-01",
//     enddate: "2026-07-31",
//     status: "At Risk",
//     progress: 40,
//   },
// ];

// const emptyProject: ProjectDraft = {
//   id: 0,
//   projectname: "",
//   startdate: "",
//   enddate: "",
//   progress: "",
//   status: "On Track",
// };

// export default function ProjectManagement() {

//   const [projects, setProjects] =
//     useState<Project[]>(projectData);

//   const [anchorEl, setAnchorEl] =
//     useState<HTMLElement | null>(null);

//   const [selectedProject, setSelectedProject] =
//     useState<Project | null>(null);

//   const [action, setAction] =
//     useState<ProjectAction>(null);

//   const [draft, setDraft] =
//     useState<ProjectDraft | null>(null);

//   const kpiData = [
//     {
//       id: 1,
//       status: "Total Projects",
//       value: projects.length,
//       icon: UsersRound,
//     },
//     {
//       id: 2,
//       status: "Completed",
//       value: projects.filter(
//         (project) => project.progress === 100
//       ).length,
//       icon: Check,
//     },
//     {
//       id: 3,
//       status: "At Risk",
//       value: projects.filter(
//         (project) => project.status === "At Risk"
//       ).length,
//       icon: Plane,
//     },
//     {
//       id: 4,
//       status: "On Track",
//       value:
//         projects.length > 0
//           ? `${Math.round(
//               (projects.filter(
//                 (project) =>
//                   project.status === "On Track"
//               ).length /
//                 projects.length) *
//                 100
//             )}%`
//           : "0%",
//       icon: ClipboardCheck,
//     },
//   ];

//   const handleNewProject = () => {
//     setAnchorEl(null);
//     setSelectedProject(null);
//     setDraft({ ...emptyProject });
//     setAction("add");
//   };

//   const handleMenuOpen = (
//     event: React.MouseEvent<HTMLButtonElement>,
//     project: Project
//   ) => {
//     event.stopPropagation();

//     setAnchorEl(event.currentTarget);
//     setSelectedProject(project);
//   };

//   const handleMenuClose = () => {
//     setAnchorEl(null);
//   };

//   const handleAction = (
//     type: "edit" | "delete" | "view"
//   ) => {
//     if (!selectedProject) return;

//     if (type === "edit") {
//       setDraft({ ...selectedProject });
//     }

//     setAction(type);
//     handleMenuClose();
//   };

//   const handleDialogClose = () => {
//     setAction(null);
//     setDraft(null);
//     setSelectedProject(null);
//   };

//   const isFormValid =
//     draft !== null &&
//     draft.projectname.trim() !== "" &&
//     draft.startdate !== "" &&
//     draft.enddate !== "" &&
//     draft.enddate >= draft.startdate &&
//     draft.progress !== "" &&
//     Number.isFinite(draft.progress) &&
//     draft.progress >= 0 &&
//     draft.progress <= 100;

//   const handleSaveProject = () => {
//     if (!draft || !isFormValid) return;

//     if (action !== "add" && action !== "edit") {
//       return;
//     }

//     const projectToSave: Project = {
//       ...draft,
//       projectname: draft.projectname.trim(),
//       progress: Number(draft.progress),
//     };

//     if (action === "add") {
//       setProjects((prev) => {
//         const newId =
//           prev.length > 0
//             ? Math.max(
//                 ...prev.map((project) => project.id)
//               ) + 1
//             : 1;

//         const newProject: Project = {
//           ...projectToSave,
//           id: newId,
//         };

//         return [...prev, newProject];
//       });
//     }

//     else if (action === "edit") {
//       setProjects((prev) =>
//         prev.map((project) =>
//           project.id === projectToSave.id
//             ? projectToSave
//             : project
//         )
//       );
//     }

//     handleDialogClose();
//   };

//   const handleDeleteProject = () => {
//     if (!selectedProject) return;

//     setProjects((prev) =>
//       prev.filter(
//         (project) => project.id !== selectedProject.id
//       )
//     );

//     handleDialogClose();
//   };

//   const getProgressColor = (status: string) => {
//     if (status === "At Risk") {
//       return "bg-destructive";
//     }

//     if (status === "In Progress") {
//       return "bg-warning";
//     }

//     return "bg-secondary";
//   };

//   const getStatusColor = (status: string) => {
//     if (status === "At Risk") {
//       return `
//         bg-red-100 text-red-700
//         dark:bg-red-900/40 dark:text-red-300
//       `;
//     }

//     if (status === "In Progress") {
//       return `
//         bg-yellow-100 text-yellow-700
//         dark:bg-yellow-900/40 dark:text-yellow-300
//       `;
//     }

//     return `
//       bg-green-100 text-green-700
//       dark:bg-green-900/40 dark:text-green-300
//     `;
//   };

//   const previewProgress = Math.min(
//     100,
//     Math.max(0, Number(draft?.progress ?? 0))
//   );

//   return (
//     <div className="flex flex-col w-full min-w-0">

//       <div className="flex flex-wrap items-center justify-between gap-3 p-4">

//         <h1 className="text-2xl font-bold dark:text-white">
//           Project Management
//         </h1>

//         <button
//           type="button"
//           onClick={handleNewProject}
//           className="
//             px-3 py-2
//             bg-secondary
//             text-sm
//             cursor-pointer
//             flex items-center gap-1
//             rounded-md
//             text-white
//           "
//         >
//           <Plus size={18} />
//           New Project
//         </button>

//       </div>

//       <div
//         className="
//           grid grid-cols-1
//           sm:grid-cols-2 xl:grid-cols-4
//           gap-2 p-4
//         "
//       >
//         {kpiData.map((card) => {
//           const Icon = card.icon;

//           return (
//             <div
//               key={card.id}
//               className="
//                 flex flex-col items-start
//                 justify-center
//                 min-h-25 min-w-0 w-full
//                 p-4 gap-2
//                 rounded-md
//                 bg-white
//                 border border-gray-200
//                 dark:border-white/15
//                 dark:bg-slate-700/20
//                 dark:text-white
//                 hover:shadow-md
//                 dark:hover:shadow-[0_0_8px_rgba(101,168,121,0.4)]
//               "
//             >
//               <div
//                 className="
//                   rounded-md bg-light p-2
//                   dark:bg-gray-800
//                   dark:text-white
//                 "
//               >
//                 <Icon
//                   size={18}
//                   className="text-primary dark:text-white"
//                 />
//               </div>

//               <h2 className="text-xl font-semibold">
//                 {card.status}
//               </h2>

//               <h3
//                 className="
//                   mt-3 text-3xl font-bold
//                   text-gray-900
//                   dark:text-white
//                   pl-4
//                 "
//               >
//                 {card.value}
//               </h3>
//             </div>
//           );
//         })}
//       </div>

//       <div className="p-1 sm:p-2 lg:p-4 min-w-0">

//         <div
//           className="
//             bg-white w-full rounded-md
//             border border-gray-200
//             dark:border-white/15
//             dark:bg-slate-700/20
//             dark:text-white
//           "
//         >
//           <h2 className="text-xl font-bold p-6">
//             Recent Projects
//           </h2>

//           <div
//             className="
//               w-full overflow-x-auto
//               border-t border-gray-200
//               dark:border-gray-700
//             "
//           >
//             <table
//               className="
//                 w-full min-w-[850px]
//                 border-collapse text-left
//               "
//             >

//               <thead className="bg-gray-200 dark:bg-gray-800">
//                 <tr>
//                   <th className="px-8 py-3 text-sm font-semibold">
//                     Project Name
//                   </th>

//                   <th className="px-8 py-3 text-sm font-semibold">
//                     Start Date
//                   </th>

//                   <th className="px-8 py-3 text-sm font-semibold">
//                     End Date
//                   </th>

//                   <th className="px-8 py-3 text-sm font-semibold">
//                     Progress
//                   </th>

//                   <th className="px-8 py-3 text-sm font-semibold text-center">
//                     Status
//                   </th>

//                   <th className="px-8 py-3 text-sm font-semibold text-center">
//                     Action
//                   </th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {projects.map((project) => (
//                   <tr
//                     key={project.id}
//                     className="
//                       border-t border-gray-200
//                       dark:border-gray-700
//                       hover:bg-gray-300/30
//                       dark:hover:bg-gray-700/30
//                     "
//                   >

//                     <td className="px-8 py-4 whitespace-nowrap">
//                       {project.projectname}
//                     </td>

//                     <td className="px-8 py-4 whitespace-nowrap">
//                       {project.startdate}
//                     </td>

//                     <td className="px-8 py-4 whitespace-nowrap">
//                       {project.enddate}
//                     </td>

//                     <td className="px-4 py-4">
//                       <div className="flex items-center gap-3 min-w-[150px]">

//                         <div
//                           className="
//                             w-full h-3
//                             bg-gray-200
//                             dark:bg-gray-700
//                             rounded-full
//                             overflow-hidden
//                           "
//                         >
//                           <div
//                             className={`
//                               h-full rounded-full
//                               transition-all duration-300
//                               ${getProgressColor(
//                                 project.status
//                               )}
//                             `}
//                             style={{
//                               width: `${project.progress}%`,
//                             }}
//                           />
//                         </div>

//                         <span className="text-sm whitespace-nowrap">
//                           {project.progress}%
//                         </span>

//                       </div>
//                     </td>

//                     <td className="px-4 py-4 text-center">
//                       <span
//                         className={`
//                           inline-flex
//                           items-center justify-center
//                           rounded-full px-3 py-1
//                           text-xs font-medium
//                           whitespace-nowrap
//                           ${getStatusColor(project.status)}
//                         `}
//                       >
//                         {project.status}
//                       </span>
//                     </td>

//                     <td className="px-8 py-4 text-center">

//                       <IconButton
//                         aria-label={`Actions for ${project.projectname}`}
//                         onClick={(event) =>
//                           handleMenuOpen(event, project)
//                         }
//                         className="!text-gray-700 dark:!text-white"
//                         size="small"
//                       >
//                         <EllipsisVertical size={20} />
//                       </IconButton>

//                     </td>
//                   </tr>
//                 ))}

//                 {/* Empty Table */}

//                 {projects.length === 0 && (
//                   <tr>
//                     <td
//                       colSpan={6}
//                       className="
//                         text-center p-10
//                         text-gray-500
//                         dark:text-gray-400
//                       "
//                     >
//                       No projects available.
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>

//       <Menu
//         anchorEl={anchorEl}
//         open={Boolean(anchorEl)}
//         onClose={handleMenuClose}
//         anchorOrigin={{
//           vertical: "bottom",
//           horizontal: "right",
//         }}
//         transformOrigin={{
//           vertical: "top",
//           horizontal: "right",
//         }}
//         slotProps={{
//           paper: {
//             sx: {
//               minWidth: 150,
//               borderRadius: 2,
//               backgroundColor: "background.paper",
//               color: "text.primary",
//             },
//           },
//         }}
//       >

//         <MenuItem onClick={() => handleAction("edit")}>

//           <ListItemIcon>
//             <Pencil size={17} />
//           </ListItemIcon>

//           <ListItemText primary="Edit" />

//         </MenuItem>

//         <MenuItem onClick={() => handleAction("view")}>

//           <ListItemIcon>
//             <Eye size={17} />
//           </ListItemIcon>

//           <ListItemText primary="View" />

//         </MenuItem>

//         <MenuItem
//           onClick={() => handleAction("delete")}
//           sx={{ color: "error.main" }}
//         >
//           <ListItemIcon sx={{ color: "error.main" }}>
//             <Trash2 size={17} />
//           </ListItemIcon>

//           <ListItemText primary="Delete" />

//         </MenuItem>
//       </Menu>

//       <Dialog
//         open={action === "add" || action === "edit"}
//         onClose={handleDialogClose}
//         fullWidth
//         maxWidth="sm"
//       >
//         <DialogTitle>
//           {action === "add"
//             ? "New Project"
//             : "Edit Project"}
//         </DialogTitle>

//         <DialogContent dividers>

//           {draft && (
//             <div className="flex flex-col gap-5 py-3">

//               <TextField
//                 label="Project Name"
//                 fullWidth
//                 required
//                 size="small"
//                 value={draft.projectname}
//                 onChange={(e) =>
//                   setDraft({
//                     ...draft,
//                     projectname: e.target.value,
//                   })
//                 }
//               />

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

//                 <TextField
//                   label="Start Date"
//                   type="date"
//                   fullWidth
//                   required
//                   size="small"
//                   value={draft.startdate}
//                   slotProps={{
//                     inputLabel: {
//                       shrink: true,
//                     },
//                   }}
//                   onChange={(e) =>
//                     setDraft({
//                       ...draft,
//                       startdate: e.target.value,
//                     })
//                   }
//                 />

//                 <TextField
//                   label="End Date"
//                   type="date"
//                   fullWidth
//                   required
//                   size="small"
//                   value={draft.enddate}
//                   slotProps={{
//                     inputLabel: {
//                       shrink: true,
//                     },
//                     htmlInput: {
//                       min: draft.startdate || undefined,
//                     },
//                   }}
//                   error={
//                     draft.startdate !== "" &&
//                     draft.enddate !== "" &&
//                     draft.enddate < draft.startdate
//                   }
//                   helperText={
//                     draft.startdate !== "" &&
//                     draft.enddate !== "" &&
//                     draft.enddate < draft.startdate
//                       ? "End date must not be before start date"
//                       : ""
//                   }
//                   onChange={(e) =>
//                     setDraft({
//                       ...draft,
//                       enddate: e.target.value,
//                     })
//                   }
//                 />

//               </div>

//               <TextField
//                 label="Progress (%)"
//                 type="number"
//                 fullWidth
//                 required
//                 size="small"
//                 value={draft.progress}
//                 placeholder="Enter progress"
//                 slotProps={{
//                   htmlInput: {
//                     min: 0,
//                     max: 100,
//                     step: "any",
//                   },
//                 }}
//                 error={
//                   draft.progress !== "" &&
//                   (
//                     !Number.isFinite(draft.progress) ||
//                     draft.progress < 0 ||
//                     draft.progress > 100
//                   )
//                 }
//                 helperText={
//                   draft.progress !== "" &&
//                   (
//                     !Number.isFinite(draft.progress) ||
//                     draft.progress < 0 ||
//                     draft.progress > 100
//                   )
//                     ? "Progress must be between 0 and 100"
//                     : ""
//                 }
//                 onChange={(e) =>
//                   setDraft({
//                     ...draft,
//                     progress:
//                       e.target.value === ""
//                         ? ""
//                         : Number(e.target.value),
//                   })
//                 }
//               />

//               <div className="flex items-center gap-3">

//                 <div
//                   className="
//                     w-full h-2
//                     rounded-full
//                     bg-gray-200
//                     dark:bg-gray-700
//                     overflow-hidden
//                   "
//                 >
//                   <div
//                     className={`
//                       h-full rounded-full
//                       transition-all duration-300
//                       ${getProgressColor(draft.status)}
//                     `}
//                     style={{
//                       width: `${previewProgress}%`,
//                     }}
//                   />
//                 </div>

//                 <span className="text-sm">
//                   {previewProgress}%
//                 </span>

//               </div>

//               <TextField
//                 select
//                 label="Status"
//                 fullWidth
//                 size="small"
//                 value={draft.status}
//                 onChange={(e) =>
//                   setDraft({
//                     ...draft,
//                     status: e.target.value,
//                   })
//                 }
//               >
//                 <MenuItem value="On Track">
//                   On Track
//                 </MenuItem>

//                 <MenuItem value="In Progress">
//                   In Progress
//                 </MenuItem>

//                 <MenuItem value="At Risk">
//                   At Risk
//                 </MenuItem>

//               </TextField>
//             </div>
//           )}

//         </DialogContent>

//         <DialogActions sx={{ padding: 2 }}>

//           <Button
//             onClick={handleDialogClose}
//             color="inherit"
//           >
//             Cancel
//           </Button>

//           <button
//             type="button"
//             onClick={handleSaveProject}
//             disabled={!isFormValid}
//             className="
//               bg-secondary text-white
//               rounded-md px-4 py-2
//               text-sm cursor-pointer
//               disabled:opacity-50
//               disabled:cursor-not-allowed
//             "
//           >
//             {action === "add"
//               ? "Create Project"
//               : "Save Changes"}
//           </button>

//         </DialogActions>
//       </Dialog>

//       <Dialog
//         open={action === "delete"}
//         onClose={handleDialogClose}
//         fullWidth
//         maxWidth="xs"
//       >
//         <DialogTitle>
//           Delete Project
//         </DialogTitle>

//         <DialogContent>
//           Are you sure you want to delete{" "}

//           <strong>
//             {selectedProject?.projectname}
//           </strong>

//           ?

//           <p className="text-sm text-gray-500 mt-2">
//             This action cannot be undone.
//           </p>
//         </DialogContent>

//         <DialogActions>

//           <Button
//             onClick={handleDialogClose}
//             color="inherit"
//           >
//             Cancel
//           </Button>

//           <Button
//             color="error"
//             variant="contained"
//             onClick={handleDeleteProject}
//           >
//             Delete
//           </Button>

//         </DialogActions>
//       </Dialog>

//       <Dialog
//         open={action === "view"}
//         onClose={handleDialogClose}
//         fullWidth
//         maxWidth="sm"
//       >
//         <DialogTitle>
//           Project Details
//         </DialogTitle>

//         <DialogContent dividers>

//           {selectedProject && (
//             <div className="flex flex-col gap-4 py-3">

//               <div className="grid grid-cols-[120px_minmax(0,1fr)] gap-2">

//                 <span className="text-gray-500 dark:text-gray-400">
//                   Project Name
//                 </span>

//                 <span className="break-words">
//                   {selectedProject.projectname}
//                 </span>

//               </div>

//               <div className="grid grid-cols-[120px_1fr] gap-2">

//                 <span className="text-gray-500 dark:text-gray-400">
//                   Start Date
//                 </span>

//                 <span>
//                   {selectedProject.startdate}
//                 </span>

//               </div>

//               <div className="grid grid-cols-[120px_1fr] gap-2">

//                 <span className="text-gray-500 dark:text-gray-400">
//                   End Date
//                 </span>

//                 <span>
//                   {selectedProject.enddate}
//                 </span>

//               </div>

//               <div className="grid grid-cols-[120px_1fr] gap-2">

//                 <span className="text-gray-500 dark:text-gray-400">
//                   Status
//                 </span>

//                 <div>
//                   <span
//                     className={`
//                       inline-flex rounded-full
//                       px-3 py-1 text-xs font-medium
//                       ${getStatusColor(
//                         selectedProject.status
//                       )}
//                     `}
//                   >
//                     {selectedProject.status}
//                   </span>
//                 </div>

//               </div>

//               <div className="grid grid-cols-[120px_1fr] gap-2">

//                 <span className="text-gray-500 dark:text-gray-400">
//                   Progress
//                 </span>

//                 <span>
//                   {selectedProject.progress}%
//                 </span>

//               </div>

//               <div
//                 className="
//                   w-full h-3
//                   bg-gray-200 dark:bg-gray-700
//                   rounded-full overflow-hidden
//                 "
//               >
//                 <div
//                   className={`
//                     h-full rounded-full
//                     ${getProgressColor(
//                       selectedProject.status
//                     )}
//                   `}
//                   style={{
//                     width: `${selectedProject.progress}%`,
//                   }}
//                 />
//               </div>

//             </div>
//           )}

//         </DialogContent>

//         <DialogActions>
//           <Button onClick={handleDialogClose}>
//             Close
//           </Button>
//         </DialogActions>
//       </Dialog>

//     </div>
//   );
// }

// import React from 'react'
// import Header from '../components/projectManagement/Header'
// import { IdCard } from 'lucide-react'

// function ProjectManagement() {
//   return (
//     <div className='w-full '>
//       <div className='flex flex-col p-4'>
//           <div className="space-y-2">
//             <h1 className="
//               text-2xl
//               sm:text-3xl
//               lg:text-4xl
//               font-black
//             ">
//               Create New Project
//             </h1>

//             <p className="
//               text-sm
//               sm:text-base
//               lg:text-lg
//               text-gray-500
//               dark:text-gray-400
//             ">
//               Configure the client engagement, budget allocations,
//               team staffing, and timesheet governance.
//             </p>
//           </div>
//         <div className="
//             w-full min-w-0
//             p-4 sm:p-6 lg:p-8
//             bg-white
//             dark:bg-slate-900
//             rounded-xl
//             pt-10
//             border border-gray-200
//             dark:border-white/15
//           ">

//             <Header
//               title="Basic Information"
//               subtitle="Define core identification and billing categorization"
//               number="01"
//               icon={IdCard}
//             />

//            <div className="flex flex-col gap-2">

//               <label
//                 htmlFor="projectName"
//                 className="text-sm font-medium"
//               >
//                 Project Name
//                 <span className="text-red-700 ml-1">*</span>
//               </label>

//               <input
//                 id="projectName"
//                 type="text"
//                 placeholder="Enter project name"
//                 required
//                 className="
//                   w-full min-w-0
//                   border border-gray-300
//                   rounded-md
//                   py-3 px-3
//                   text-sm sm:text-base
//                   outline-none
//                   focus:border-green-600
//                   dark:border-white/15
//                   dark:bg-transparent
//                 "
//               />
//               <div className='grid grid-cols-1 md:grid-cols-2 gap-2'>
//                 <div className='flex flex-col'>
// <label
//                 htmlFor="projectName"
//                 className="text-sm font-medium"
//               >
//                 Project Name
//                 <span className="text-red-700 ml-1">*</span>
//               </label>

//               <input
//                 id="projectName"
//                 type="text"
//                 placeholder="Enter project name"
//                 required
//                 className="
//                   w-full min-w-0
//                   border border-gray-300
//                   rounded-md
//                   py-3 px-3
//                   text-sm sm:text-base
//                   outline-none
//                   focus:border-green-600
//                   dark:border-white/15
//                   dark:bg-transparent
//                 "
//               />
//               </div>
//               <div className='flex flex-col'>
//               <label
//                 htmlFor="projectName"
//                 className="text-sm font-medium"
//               >
//                 Project Name
//                 <span className="text-red-700 ml-1">*</span>
//               </label>

//               <input
//                 id="projectName"
//                 type="text"
//                 placeholder="Enter project name"
//                 required
//                 className="
//                   w-full min-w-0
//                   border border-gray-300
//                   rounded-md
//                   py-3 px-3
//                   text-sm sm:text-base
//                   outline-none
//                   focus:border-green-600
//                   dark:border-white/15
//                   dark:bg-transparent
//                 "
//               />
//               </div>
//               </div>

//             </div>
//       </div>

//       </div>

//       <div className=' grid
//         grid-cols-1
//         xl:grid-cols-[minmax(0,1fr)_400px]
//         gap-4 lg:gap-3'>
//           <div className='flex flex-col'>

//       <div className='  flex flex-col
//           min-w-0
//           bg-white
//           dark:bg-slate-900
//           rounded-xl
//           border border-gray-200
//           dark:border-white/15
//           p-4 sm:p-6
//           h-fit

//           xl:mt-28'>

//               <h2 className="text-lg font-semibold">
//             Project Summary
//           </h2>

//       </div>
//     </div>
//     </div>
//     </div>
//   )
// }

// export default ProjectManagement

"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import Header from "@/app/components/projectManagement/Header";
import type {
  CommercialBillingModel,
  CreateProjectInput,
  Currency,
  Project,
  ProjectBillingModelOption,
  ProjectCreationDefaults,
  ProjectFormDraft,
  ProjectFormTeamMember,
  ProjectFormWorkPackage,
  ProjectPriority,
  ProjectStatus,
  ProjectTaskApiResponse,
  ProjectTaskUpdateInput,
  WorkPackage,
} from "@/app/type/projectTypes";
import {
  useAddProjectTask,
  useCreateProject,
  useDeleteProjectTask,
  useNextProjectCode,
  useProjectById,
  useSaveProjectDraft,
  useProjectStaff,
  useUpdateProject,
  useUpdateProjectTask,
} from "@/app/hook/useProjects";
import { getProjectCreationDefaults } from "@/app/services/projectApi";
import { useProjectStore } from "@/app/store/projectStore";
import {
  projectDateOrderMessage,
  projectDatesOutOfOrder,
} from "@/app/utils/projectDates";
import { getProjectForecast, statusConfig } from "@/app/utils/projectUtils";
import { getDateKey } from "@/app/utils/timesheetUtils";

import {
  IdCard,
  Check,
  Wallet,
  AlertTriangle,
  UserRoundPlus,
  X,
  ClipboardList,
  Trash2,
  Plus,
  ShieldCheck,
  Shield,
  RefreshCw,
} from "lucide-react";
import { cn } from "@/lib/utils";

const projectPriorities: ProjectPriority[] = ["Low", "Medium", "High", "Urgent"];
const existingLeadValue = "existing-lead";
const projectFormErrorToastId = "project-form-error";
const draftToastStyle = {
  "--success-bg": "var(--warning-bg)",
  "--success-border": "var(--warning-border)",
  "--success-text": "var(--warning-text)",
} as React.CSSProperties;
const { icon: DraftIcon, className: draftBadgeClass } = statusConfig.Draft;
type ProjectLifecycleStatus = Exclude<ProjectStatus, "Draft">;

const legacyCurrencies: Record<string, Currency> = { india: "INR", usa: "USD", dinar: "KWD" };

/** Accepts INR/USD/KWD plus the old india/usa/dinar values saved in local drafts. */
function toCurrency(value: unknown): Currency | undefined {
  if (typeof value !== "string") return undefined;
  const code = value.trim();
  if (code === "INR" || code === "USD" || code === "KWD") return code;
  return legacyCurrencies[code.toLowerCase()];
}

const projectCodePrefix = () => `PRJ-${new Date().getFullYear()}-`;
const defaultProjectCode = () => `${projectCodePrefix()}000`;

/** Next code in the PRJ-YYYY-NNN sequence: PRJ-2026-000 → PRJ-2026-001 → PRJ-2026-002 … */
function generateProjectCode(currentCode: string) {
  const prefix = projectCodePrefix();
  const serial = currentCode.trim().toUpperCase().startsWith(prefix)
    ? Number.parseInt(currentCode.trim().slice(prefix.length), 10)
    : Number.NaN;
  const nextSerial = Number.isFinite(serial) ? serial + 1 : 1;
  return `${prefix}${String(nextSerial).padStart(3, "0")}`;
}

function nextWorkPackageId(workPackages: ProjectFormWorkPackage[]) {
  return workPackages.reduce((highestId, { id, taskCode }) => {
    const taskNumber = taskCode.match(/^TSK-(\d+)$/)?.[1];
    return Math.max(highestId, Number(id) || 0, Number(taskNumber) || 0);
  }, 103) + 1;
}

function getTaskCodeLabel(taskCode: string | null | undefined, taskId: string | number) {
  const code = taskCode?.trim();
  const id = String(taskId);
  const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  const codeContainsUuid = uuidPattern.test(code ?? "") || Boolean(code?.startsWith("TSK-") && uuidPattern.test(code.slice(4)));
  if (!code || codeContainsUuid || (uuidPattern.test(id) && (code === id || code === `TSK-${id}`))) {
    return "";
  }
  return code;
}

function fromProjectTaskApi(task: ProjectTaskApiResponse): WorkPackage {
  return {
    id: task.id,
    taskCode: getTaskCodeLabel(task.code, task.id),
    name: task.title,
    estimatedHours: task.estimated_hours,
    hours: task.estimated_hours,
    billable: task.is_billable,
    billing: task.is_billable ? "Billable" : "Internal",
    status: task.status,
  };
}

function getCommercialBillingModelValue(
  model: ProjectBillingModelOption,
): CommercialBillingModel {
  const normalized = (model.code + " " + model.name).toLocaleLowerCase();

  if (normalized.includes("fixed")) return "fixed";
  if (normalized.includes("non") || normalized.includes("internal")) return "non";
  return "time";
}

function CreateNewProject() {
  const projectId = useSearchParams().get("edit");
  const [storageReady, setStorageReady] = useState(false);

  useEffect(() => {
    let active = true;
    const store = useProjectStore.persist;
    const hydration = store?.hasHydrated() ? undefined : store?.rehydrate();
    void Promise.resolve(hydration).finally(() => {
      if (active) setStorageReady(true);
    });
    return () => {
      active = false;
    };
  }, []);

  if (!storageReady) {
    return <p className="p-6" role="status">Loading project form…</p>;
  }

  return projectId ? <EditProject projectId={projectId} /> : <ProjectForm />;
}

function EditProject({ projectId }: { projectId: string }) {
  const { data: session, status: sessionStatus } = useSession();
  const createdProjects = useProjectStore((state) => state.createdProjects);
  const isDemo = session?.demo === true;
  const projectQuery = useProjectById(projectId, !isDemo);

  if (
    sessionStatus === "loading" ||
    (sessionStatus === "authenticated" && !isDemo &&
      (projectQuery.isPending || projectQuery.isFetching))
  ) {
    return <p className="p-6" role="status">Loading project…</p>;
  }

  const legacyProject = isDemo
    ? createdProjects.find(({ id }) => id === projectId)
    : undefined;
  const project = projectQuery.isError ? undefined : projectQuery.data ?? legacyProject;

  if (!project) {
    return (
      <div className="space-y-3 p-6">
        <h1 className="text-2xl font-bold">Edit Project</h1>
        <p role="alert">{projectQuery.error?.message ?? "Project not found."}</p>
        <Link href="/project-management" className="text-primary underline">
          Back to projects
        </Link>
      </div>
    );
  }

  return <ProjectForm key={project.id} project={project} />;
}

function ProjectForm({ project }: { project?: Project }) {
  const router = useRouter();
  const staffQuery = useProjectStaff();
  const employees = staffQuery.data ?? [];
  const isDraftProject = project?.status === "Draft";
  const pageTitle = project ? "Edit Project" : "Create New Project";
  const createProjectMutation = useCreateProject();
  const addProjectTaskMutation = useAddProjectTask();
  const updateProjectTaskMutation = useUpdateProjectTask();
  const deleteProjectTaskMutation = useDeleteProjectTask();
  const updateProjectMutation = useUpdateProject();
  const saveDraftMutation = useSaveProjectDraft();
  const saveDraftPending = saveDraftMutation.isPending;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSaving = createProjectMutation.isPending ||
    updateProjectMutation.isPending ||
    saveDraftPending ||
    isSubmitting;
  const completionDateInput = useRef<HTMLInputElement>(null);
  const creationDefaults = useProjectStore((state) => state.creationDefaults);
  const addCreatedProject = useProjectStore((state) => state.addCreatedProject);
  const updateCreatedProject = useProjectStore((state) => state.updateCreatedProject);
  const setProjectFormDraft = useProjectStore((state) => state.setProjectFormDraft);
  const clearProjectFormDraft = useProjectStore((state) => state.clearProjectFormDraft);
  const setCreationDefaults = useProjectStore(
    (state) => state.setCreationDefaults,
  );

  const [initialDraft] = useState(() => {
    const draft = useProjectStore.getState().projectFormDraft;
    return !project && !draft?.editingProjectId ? draft : null;
  });
  const previousDraft = useRef<string | null>(null);
  const draftClosed = useRef(false);

  const [projectType, setProjectType] = useState<"billable" | "internal">(
    initialDraft?.projectType ?? (project?.billingType === "Non-Billable" ? "internal" : "billable"),
  );
  const [projectCodeInput, setProjectCodeInput] = useState(
    () => initialDraft?.projectCode || project?.code || defaultProjectCode(),
  );
  const [projectCodeEdited, setProjectCodeEdited] = useState(
    () => Boolean(project || initialDraft?.projectCode),
  );
  // GET /projects/next-code: the backend assigns the real code on create, so a new
  // project shows its preview until the user types a code of their own.
  const nextCodeQuery = useNextProjectCode(!project && !projectCodeEdited);
  const projectCode = projectCodeEdited
    ? projectCodeInput
    : nextCodeQuery.data?.code ?? projectCodeInput;
  // Only a typed code goes into the saved draft; a stored preview would go stale.
  const draftProjectCode = projectCodeEdited ? projectCodeInput : "";
  const setProjectCode = (code: string) => {
    setProjectCodeEdited(true);
    setProjectCodeInput(code);
  };
  const refreshProjectCode = async () => {
    const result = await nextCodeQuery.refetch();
    setProjectCode(result.data?.code ?? generateProjectCode(projectCode));
  };
  const [projectName, setProjectName] = useState(initialDraft?.projectName ?? project?.name ?? "");
  const [client, setClient] = useState(initialDraft?.client ?? project?.client ?? "");
  const [description, setDescription] = useState(initialDraft?.description ?? project?.description ?? "");
  const [domain, setDomain] = useState(initialDraft?.domain ?? project?.domain ?? "");
  const [startDate, setStartDate] = useState(initialDraft?.startDate ?? project?.startDate?.slice(0, 10) ?? "");
  const [minStartDate] = useState(() => project ? undefined : getDateKey(new Date()));
  const [dueDate, setDueDate] = useState(initialDraft?.dueDate ?? project?.dueDate?.slice(0, 10) ?? "");
  const savedStatus = initialDraft?.status ?? project?.status ?? "Planning";
  const [status, setStatus] = useState<ProjectLifecycleStatus>(
    savedStatus === "Draft" ? "Planning" : savedStatus,
  );
  const [submitError, setSubmitError] = useState("");
  const [defaultsError, setDefaultsError] = useState("");
  const [isLoadingDefaults, setIsLoadingDefaults] = useState(!project);
  const [priority, setPriority] = useState<ProjectPriority | undefined>(initialDraft?.priority ?? project?.priority);
  const [commercialBillingModel, setCommercialBillingModel] =
    useState<CommercialBillingModel>(
      initialDraft?.commercialBillingModel ?? project?.commercialBillingModel ??
        (project?.billingType === "Non-Billable" ? "non" : "time"),
    );
  const [currency, setCurrency] =
    useState<Currency>(
      () => toCurrency(initialDraft?.currency) ?? project?.currency ?? "USD",
    );

  const existingLead = project?.lead;
  const [managerValue, setManagerValue] = useState(() => {
    if (existingLead) return existingLeadValue;
    if (initialDraft) return String(initialDraft.managerId ?? "");
    return String(project ? "" : creationDefaults?.managerId ?? "");
  });
  const [enforceTask, setEnforceTask] = useState(
    project
      ? project.enforceTask ?? project.governance?.taskLinkage ?? false
      : initialDraft?.enforceTask ?? creationDefaults?.enforceTask ?? false,
  );
  const [requirePM, setRequirePM] = useState(
    project
      ? project.requirePM ?? project.governance?.pmApproval ?? false
      : initialDraft?.requirePM ?? creationDefaults?.requirePM ?? false,
  );
  const [proactive, setProactive] = useState(
    project
      ? project.proactive ?? project.governance?.budgetAlert ?? false
      : initialDraft?.proactive ?? creationDefaults?.proactive ?? false,
  );
  const [alertThreshold, setAlertThreshold] = useState<number | "">(
    project
      ? project.alertThreshold ?? 80
      : initialDraft?.alertThreshold ?? 80,
  );
  const [allowWeekend, setAllowWeekend] = useState(
    project
      ? project.allowWeekend ?? project.governance?.weekendLogging ?? false
      : initialDraft?.allowWeekend ?? creationDefaults?.allowWeekend ?? false,
  );

  const [teamMembers, setTeamMembers] = useState<ProjectFormTeamMember[]>(() => {
    if (!project) return initialDraft?.teamMembers ?? creationDefaults?.teamMembers ?? [];
    return (project.teamMembers ?? []).map((member) => ({
      id: member.id,
      name: member.name,
      designation: member.designation ?? member.role,
      role: member.role,
      hours: member.hours ?? member.weeklyHours,
    }));
  });
  const [workPackages, setWorkPackages] = useState<ProjectFormWorkPackage[]>(() => {
    if (!project) return (initialDraft?.workPackages ?? creationDefaults?.workPackages ?? []).map(task => ({
      ...task,
      taskCode: getTaskCodeLabel(task.taskCode, task.id),
    }));
    return (project.workPackages ?? []).map((task) => ({
      id: task.id,
      taskCode: getTaskCodeLabel(task.taskCode, task.id),
      name: task.name,
      hours: task.hours ?? task.estimatedHours,
      billable: task.billable ?? (task.billing === "Billable"),
      status: task.status,
    }));
  });
  const persistedTasksRef = useRef<WorkPackage[]>(
    (project?.workPackages ?? []).map((task) => ({ ...task })),
  );
  const taskIdAliasesRef = useRef(new Map<string, string>());
  const taskOperationsRef = useRef(new Map<string, Promise<void>>());
  const [nextTaskId, setNextTaskId] = useState(() => initialDraft?.nextTaskId ?? nextWorkPackageId(workPackages));

  useEffect(() => {
    let cancelled = false;

    const loadCreationDefaults = async () => {
      try {
        const defaults: ProjectCreationDefaults =
          await getProjectCreationDefaults();

        if (cancelled) return;

        setCreationDefaults(defaults);
        if (!project && !initialDraft) {
          setManagerValue(String(defaults.managerId));
          setDomain(defaults.domains[0] ?? "");
          const defaultBillingModel =
            defaults.billingModels.find((model) => getCommercialBillingModelValue(model) === "time") ??
            defaults.billingModels[0];
          if (defaultBillingModel) {
            setCommercialBillingModel(getCommercialBillingModelValue(defaultBillingModel));
          }
          setEnforceTask(defaults.enforceTask);
          setRequirePM(defaults.requirePM);
          setProactive(defaults.proactive);
          setAllowWeekend(defaults.allowWeekend);
          setTeamMembers(defaults.teamMembers);
          setWorkPackages(defaults.workPackages);
          setNextTaskId(nextWorkPackageId(defaults.workPackages));
        }
        setDefaultsError("");
      } catch (error) {
        if (!cancelled) {
          const message =
            error instanceof Error
              ? error.message
              : "Could not load project defaults.";
          setDefaultsError(message);
          toast.error("Could not load project defaults", {
            id: "project-defaults-error",
            description: message,
          });
        }
      } finally {
        if (!cancelled) setIsLoadingDefaults(false);
      }
    };

    void loadCreationDefaults();

    return () => {
      cancelled = true;
    };
  }, [project, initialDraft, setCreationDefaults]);

  const usingExistingLead = managerValue === existingLeadValue;
  const selectedManager = employees.find(manager => usingExistingLead
    ? manager.name === existingLead && (project?.managerId == null || manager.id === project.managerId)
    : String(manager.id) === managerValue);
  const leadName = usingExistingLead ? existingLead : selectedManager?.name;
  const managerId = usingExistingLead ? project?.managerId ?? selectedManager?.id : selectedManager?.id;
  const clients = new Set(creationDefaults?.clients ?? []);
  if (project?.client) clients.add(project.client);
  if (initialDraft?.client) clients.add(initialDraft.client);
  const domains = new Set(creationDefaults?.domains ?? []);
  const billingModelOptions = (creationDefaults?.billingModels ?? []).map((option) => ({
    ...option,
    value: getCommercialBillingModelValue(option),
  }));
  if (project?.domain) domains.add(project.domain);
  if (initialDraft?.domain) domains.add(initialDraft.domain);
  const hasDateOrderError = projectDatesOutOfOrder(startDate, dueDate);
  const saveDisabled = isSaving || (!project && (isLoadingDefaults || Boolean(defaultsError)));

  const [budgetHours, setBudgetHours] = useState<number | "">(initialDraft?.budgetHours ?? project?.budgetHours ?? 800);
  const [budgetRate, setBudgetRate] = useState<number | "">(initialDraft?.budgetRate ?? (project ? project.billingRate ?? "" : 100));
  const waitingForInitialDefaults = !project && !initialDraft && isLoadingDefaults;

  const alertThresholdSummary =
    alertThreshold === "" || budgetHours === ""
      ? "Enter a threshold and budget to preview the alert"
      : `Notify lead when cumulative hours hit ${alertThreshold}% (${Math.round(
          (Number(budgetHours) * Number(alertThreshold)) / 100,
        )} hrs)`;

  useLayoutEffect(() => {
    if (project || waitingForInitialDefaults || draftClosed.current) return;

    const draft: ProjectFormDraft = {
      projectType,
      projectCode: draftProjectCode,
      projectName,
      client,
      description,
      domain,
      startDate,
      dueDate,
      status,
      priority,
      commercialBillingModel,
      currency,
      managerId: managerId ?? null,
      enforceTask,
      requirePM,
      alertThreshold,
      proactive,
      allowWeekend,
      teamMembers,
      workPackages,
      nextTaskId,
      budgetHours,
      budgetRate,
    };

    const snapshot = JSON.stringify(draft);
    const changed = previousDraft.current !== null && previousDraft.current !== snapshot;
    previousDraft.current = snapshot;
    if (changed) setProjectFormDraft(draft);
  }, [
    project, waitingForInitialDefaults, projectType, draftProjectCode, projectName, client,
    description, domain, startDate, dueDate, status, priority,
    commercialBillingModel, managerId, enforceTask, requirePM, alertThreshold,
    proactive, allowWeekend, teamMembers, workPackages, nextTaskId, budgetHours,
    budgetRate, currency, setProjectFormDraft,
  ]);

  const allocatedHours = workPackages.reduce(
    (total, task) => total + Number(task.hours),
    0,
  );

  const remainingHours = Number(budgetHours) - allocatedHours;

  const allocatedPercentage =
    Number(budgetHours) > 0
      ? Math.round((allocatedHours / Number(budgetHours)) * 100)
      : 0;

  const enqueueProjectTaskOperation = (
    formTaskId: string,
    operation: () => Promise<void>,
  ) => {
    const previous = taskOperationsRef.current.get(formTaskId) ?? Promise.resolve();
    const pending = previous.catch(() => undefined).then(operation);
    taskOperationsRef.current.set(formTaskId, pending);
    void pending.finally(() => {
      if (taskOperationsRef.current.get(formTaskId) === pending) {
        taskOperationsRef.current.delete(formTaskId);
      }
    }).catch(() => undefined);
    return pending;
  };

  const persistProjectTask = (task: ProjectFormWorkPackage) => {
    if (!project) return Promise.resolve();

    const formTaskId = String(task.id);
    return enqueueProjectTaskOperation(formTaskId, async () => {
      const backendTaskId = taskIdAliasesRef.current.get(formTaskId) ?? formTaskId;
      const existingTask = persistedTasksRef.current.find(({ id }) => id === backendTaskId);
      const title = task.name.trim();
      const estimatedHours = Number(task.hours) || 0;

      if (!existingTask) {
        if (!title) return;

        const createdTask = await addProjectTaskMutation.mutateAsync({
          projectId: project.id,
          task: {
            title,
            estimated_hours: estimatedHours,
            is_billable: task.billable,
          },
        });
        const savedTask = fromProjectTaskApi(createdTask);
        persistedTasksRef.current = [...persistedTasksRef.current, savedTask];
        taskIdAliasesRef.current.set(formTaskId, savedTask.id);
        taskIdAliasesRef.current.set(savedTask.id, savedTask.id);
        setWorkPackages((current) => current.map((currentTask) =>
          String(currentTask.id) === formTaskId
            ? {
                ...currentTask,
                id: savedTask.id,
                taskCode: savedTask.taskCode ?? currentTask.taskCode,
                name: savedTask.name,
                hours: savedTask.hours ?? savedTask.estimatedHours,
                billable: savedTask.billable ?? currentTask.billable,
                status: savedTask.status,
              }
            : currentTask,
        ));
        return;
      }

      const patch: ProjectTaskUpdateInput = {};
      if (title && existingTask.name !== title) patch.title = title;
      if ((existingTask.hours ?? existingTask.estimatedHours) !== estimatedHours) {
        patch.estimated_hours = estimatedHours;
      }
      if ((existingTask.billable ?? existingTask.billing === "Billable") !== task.billable) {
        patch.is_billable = task.billable;
      }
      if (Object.keys(patch).length === 0) return;

      const updatedTask = await updateProjectTaskMutation.mutateAsync({
        projectId: project.id,
        taskId: existingTask.id,
        task: patch,
      });
      const savedTask = fromProjectTaskApi(updatedTask);
      persistedTasksRef.current = persistedTasksRef.current.map((currentTask) =>
        currentTask.id === existingTask.id ? savedTask : currentTask,
      );
    });
  };

  const handleTaskBlur = (task: ProjectFormWorkPackage) => {
    if (!project) return;
    void persistProjectTask(task).catch((error: unknown) => {
      toast.error("Could not save task", {
        description: error instanceof Error ? error.message : undefined,
      });
    });
  };

  const updateTaskName = (id: ProjectFormWorkPackage["id"], name: string) => {
    setWorkPackages((prev) =>
      prev.map((task) => (task.id === id ? { ...task, name } : task)),
    );
  };

  const updateTaskHours = (id: ProjectFormWorkPackage["id"], value: string) => {
    setWorkPackages((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              hours: value === "" ? "" : Math.max(0, Number(value)),
            }
          : task,
      ),
    );
  };

  const toggleBillable = (id: ProjectFormWorkPackage["id"]) => {
    const task = workPackages.find((item) => item.id === id);
    const updatedTask = task ? { ...task, billable: !task.billable } : undefined;
    setWorkPackages((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, billable: !task.billable } : task,
      ),
    );
    if (updatedTask) handleTaskBlur(updatedTask);
  };
  const toggleEnforce = () => {
    setEnforceTask((prev) => !prev);
  };
  const togglerequirePM = () => {
    setRequirePM((prev) => !prev);
  };
  const toggleProactive = () => {
    setProactive((prev) => !prev);
  };
  const toggleAllowWeekend = () => {
    setAllowWeekend((prev) => !prev);
  };

  const removeTask = (id: ProjectFormWorkPackage["id"]) => {
    const formTaskId = String(id);
    const taskToRemove = workPackages.find((task) => task.id === id);
    setWorkPackages((prev) => prev.filter((task) => task.id !== id));

    if (!project) return;

    const backendTaskId = taskIdAliasesRef.current.get(formTaskId) ?? formTaskId;
    const hasPendingWrite = taskOperationsRef.current.has(formTaskId);
    const isPersisted = persistedTasksRef.current.some((task) => task.id === backendTaskId);
    if (!hasPendingWrite && !isPersisted) return;

    const pendingDelete = enqueueProjectTaskOperation(formTaskId, async () => {
      const resolvedTaskId = taskIdAliasesRef.current.get(formTaskId) ?? formTaskId;
      const persistedTask = persistedTasksRef.current.find((task) => task.id === resolvedTaskId);
      if (!persistedTask) return;

      await deleteProjectTaskMutation.mutateAsync({
        projectId: project.id,
        taskId: resolvedTaskId,
      });
      persistedTasksRef.current = persistedTasksRef.current.filter(
        (task) => task.id !== resolvedTaskId,
      );
    });

    void pendingDelete.catch((error: unknown) => {
      if (taskToRemove) {
        const restoredId = taskIdAliasesRef.current.get(formTaskId) ?? formTaskId;
        const restoredTask = persistedTasksRef.current.find((task) => task.id === restoredId) ?? {
          taskCode: taskToRemove.taskCode,
          id: restoredId,
          name: taskToRemove.name,
          estimatedHours: Number(taskToRemove.hours) || 0,
          hours: Number(taskToRemove.hours) || 0,
          billable: taskToRemove.billable,
          billing: taskToRemove.billable ? "Billable" as const : "Internal" as const,
          status: taskToRemove.status,
        };
        setWorkPackages((current) => current.some((task) => String(task.id) === restoredId)
          ? current
          : [...current, {
              id: restoredTask.id,
              taskCode: restoredTask.taskCode ?? taskToRemove.taskCode,
              name: restoredTask.name,
              hours: restoredTask.hours ?? restoredTask.estimatedHours,
              billable: restoredTask.billable ?? taskToRemove.billable,
              status: restoredTask.status,
            }]);
      }
      toast.error("Could not delete task", {
        description: error instanceof Error ? error.message : undefined,
      });
    });
  };

  const addWorkPackage = () => {
    const newTask: ProjectFormWorkPackage = {
      id: nextTaskId,
      taskCode: `TSK-${nextTaskId}`,
      name: "",
      hours: "",
      billable: true,
    };

    setWorkPackages((prev) => [...prev, newTask]);

    setNextTaskId((prev) => prev + 1);
  };

  const getInitials = (name: string) => {
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase();
  };

  const totalHours = teamMembers.reduce(
    (total, member) => total + Number(member.hours),
    0,
  );
  const retainStaffingSummary = project && !project.teamMembers && teamMembers.length === 0;
  const staffCount = retainStaffingSummary ? project.staff : teamMembers.length;
  const weeklyHours = retainStaffingSummary ? project.weeklyHours : totalHours;
  const { targetWeeks, projectedWeeks, runsShort } = getProjectForecast(
    startDate,
    dueDate,
    budgetHours,
    weeklyHours,
  );

  // Configuration Forecast values
  const forecastNumber = (value: number, digits = 1) =>
    value.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
  const roundWeeks = (weeks: number) => Math.round(weeks * 10) / 10;
  // Compare the same rounded values the alert prints, so it never says "28.0 wks vs. your 28-wk timeline".
  // "burnsOut": budget is used up before the due date.
  // "exceedsTimeline": the team can't use the budget before the due date (hours don't fit the timeline).
  const runRateAlert: "burnsOut" | "exceedsTimeline" | null =
    projectedWeeks === null || targetWeeks === null || targetWeeks === 0
      ? null
      : runsShort && roundWeeks(projectedWeeks) < roundWeeks(targetWeeks)
        ? "burnsOut"
        : roundWeeks(projectedWeeks) > roundWeeks(targetWeeks)
          ? "exceedsTimeline"
          : null;
  const hoursByDueDate = targetWeeks === null ? 0 : Math.round(weeklyHours * targetWeeks);
  const forecastBillable = projectType === "billable" && commercialBillingModel !== "non";
  const formatMoney = (amount: number) =>
    new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  const contractValue =
    forecastBillable && budgetHours !== "" && budgetRate !== ""
      ? Number(budgetHours) * Number(budgetRate)
      : null;
  const pmCount = managerId ? 1 : 0;
  // The project lead may also be listed in the team table; count them once, as the PM.
  const leadInTeam = Boolean(managerId) && teamMembers.some((member) => String(member.id) === String(managerId));
  const supportStaffCount = Math.max(0, staffCount - (leadInTeam ? 1 : 0));
  const fullTimeCapacity = staffCount * 40;
  const capacityPercent = fullTimeCapacity > 0 ? Math.round((weeklyHours / fullTimeCapacity) * 100) : 0;
  const capacityLabel =
    capacityPercent === 0
      ? "No hours allocated"
      : capacityPercent > 100
        ? "Over capacity"
        : capacityPercent < 50
          ? "Under-utilised"
          : "Optimal staffing range";
  const forecastRows: { label: string; value: string; mono?: boolean; accent?: boolean }[] = [
    { label: "System Reference", value: projectCode.trim() || project?.code || "Assigned on save", mono: true },
    {
      label: "Target Duration",
      value:
        targetWeeks === null
          ? "—"
          : `${forecastNumber(targetWeeks, Number.isInteger(targetWeeks) ? 0 : 1)} ${targetWeeks === 1 ? "Week" : "Weeks"} (${forecastNumber(targetWeeks / (52 / 12))} Mos)`,
    },
    {
      label: "Total Budget Cap",
      value: budgetHours === "" ? "—" : `${forecastNumber(Number(budgetHours))} hrs`,
      mono: true,
    },
    {
      label: "Estimated Contract Value",
      value:
        contractValue === null
          ? forecastBillable ? "—" : "Non-billable"
          : formatMoney(contractValue).includes(currency)
            ? formatMoney(contractValue)
            : `${formatMoney(contractValue)} (${currency})`,
      mono: true,
      accent: contractValue !== null,
    },
    {
      label: "Team Staffing",
      value: `${pmCount} PM + ${supportStaffCount} Staff (${forecastNumber(weeklyHours, 0)} hrs/wk)`,
    },
    {
      label: "Projected Run Rate",
      value: projectedWeeks === null ? "—" : `${forecastNumber(projectedWeeks)} wks to cap`,
      accent: projectedWeeks !== null,
    },
    {
      label: "Billing Paradigm",
      value: !forecastBillable ? "Non-Billable" : commercialBillingModel === "fixed" ? "Fixed Fee" : "Time & Materials",
    },
  ];

  const updateRole =(id: ProjectFormTeamMember["id"], role: string) => {
    setTeamMembers((prev) =>
      prev.map((member) => (member.id === id ? { ...member, role } : member)),
    );
  };

  const updateHours = (id: ProjectFormTeamMember["id"], value: string) => {
    const hours = value === "" ? "" : Math.max(0, Math.min(168, Number(value)));

    setTeamMembers((prev) =>
      prev.map((member) => (member.id === id ? { ...member, hours } : member)),
    );
  };

  const removeMember = (id: ProjectFormTeamMember["id"]) => {
    setTeamMembers((prev) => prev.filter((member) => member.id !== id));
  };

  const [showAddMember, setShowAddMember] = useState(false);
  const [newMemberId, setNewMemberId] = useState("");

  const availableEmployees = employees.filter(
    (employee) => !teamMembers.some((member) => String(member.id) === String(employee.id)),
  );

  const addMember = () => {
    const employee = availableEmployees.find(
      (item) => String(item.id) === newMemberId,
    );

    if (!employee) return;

    setTeamMembers((prev) => [
      ...prev,
      {
        id: employee.id,
        name: employee.name,
        designation: employee.designation,
        role: employee.designation,
        hours: 0,
      },
    ]);

    setNewMemberId("");
    setShowAddMember(false);
  };

  const openAddMember = () => {
    setNewMemberId(availableEmployees[0] ? String(availableEmployees[0].id) : "");
    setShowAddMember(true);
  };

  const cancelAddMember = () => {
    setShowAddMember(false);
    setNewMemberId("");
  };

  const discardCreateDraft = () => {
    draftClosed.current = true;
    clearProjectFormDraft();
  };

  const showSubmitError = (message: string) => {
    setSubmitError(message);
    toast.error(message, { id: projectFormErrorToastId });
  };

  const syncProjectTasks = async (
    projectId: string,
    desiredTasks: WorkPackage[],
  ): Promise<WorkPackage[]> => {
    const desiredById = new Map(desiredTasks.map((task) => [String(task.id), task]));
    let persistedTasks = [...persistedTasksRef.current];
    const resolvedTasks = new Map<string, WorkPackage>();

    for (const existingTask of [...persistedTasks]) {
      if (desiredById.has(existingTask.id)) continue;
      await deleteProjectTaskMutation.mutateAsync({ projectId, taskId: existingTask.id });
      persistedTasks = persistedTasks.filter((task) => task.id !== existingTask.id);
      persistedTasksRef.current = persistedTasks;
    }

    for (const desiredTask of desiredTasks) {
      const desiredId = String(desiredTask.id);
      const existingTask = persistedTasks.find((task) => task.id === desiredId);
      if (!existingTask) continue;

      const patch: ProjectTaskUpdateInput = {};
      const desiredTitle = desiredTask.name.trim();
      const desiredHours = Number(desiredTask.hours ?? desiredTask.estimatedHours) || 0;
      const desiredBillable = desiredTask.billable ?? desiredTask.billing === "Billable";

      if (existingTask.name !== desiredTitle) patch.title = desiredTitle;
      if ((existingTask.hours ?? existingTask.estimatedHours) !== desiredHours) {
        patch.estimated_hours = desiredHours;
      }
      if ((existingTask.billable ?? existingTask.billing === "Billable") !== desiredBillable) {
        patch.is_billable = desiredBillable;
      }

      let savedTask = existingTask;
      if (Object.keys(patch).length > 0) {
        const updatedTask = await updateProjectTaskMutation.mutateAsync({
          projectId,
          taskId: existingTask.id,
          task: patch,
        });
        savedTask = fromProjectTaskApi(updatedTask);
        persistedTasks = persistedTasks.map((task) =>
          task.id === existingTask.id ? savedTask : task,
        );
        persistedTasksRef.current = persistedTasks;
      }

      resolvedTasks.set(desiredId, savedTask);
    }

    for (const desiredTask of desiredTasks) {
      const desiredId = String(desiredTask.id);
      if (resolvedTasks.has(desiredId)) continue;

      const createdTask = await addProjectTaskMutation.mutateAsync({
        projectId,
        task: {
          title: desiredTask.name.trim(),
          estimated_hours: Number(desiredTask.hours ?? desiredTask.estimatedHours) || 0,
          is_billable: desiredTask.billable ?? desiredTask.billing === "Billable",
        },
      });
      const savedTask = fromProjectTaskApi(createdTask);
      persistedTasks = [...persistedTasks, savedTask];
      persistedTasksRef.current = persistedTasks;
      taskIdAliasesRef.current.set(desiredId, savedTask.id);
      taskIdAliasesRef.current.set(savedTask.id, savedTask.id);
      resolvedTasks.set(desiredId, savedTask);
      setWorkPackages((current) => current.map((task) =>
        String(task.id) === desiredId
          ? {
              ...task,
              id: savedTask.id,
              taskCode: savedTask.taskCode ?? task.taskCode,
              name: savedTask.name,
              hours: savedTask.hours ?? savedTask.estimatedHours,
              billable: savedTask.billable ?? task.billable,
              status: savedTask.status,
            }
          : task,
      ));
    }

    return desiredTasks.map((task) =>
      resolvedTasks.get(String(task.id)) ?? task,
    );
  };

  const handleSaveProject = async (saveAsDraft = false) => {
    if (isSubmitting) return;
    setSubmitError("");

    if (minStartDate && startDate && startDate < minStartDate) {
      showSubmitError("Project Start Date must be today or later.");
      return;
    }

    if (hasDateOrderError) {
      completionDateInput.current?.focus();
      toast.error(projectDateOrderMessage, { id: projectFormErrorToastId });
      return;
    }

    if (!projectName.trim()) {
      showSubmitError("Enter a project name.");
      return;
    }

    if (
      projectType === "billable" &&
      commercialBillingModel !== "non" &&
      !client
    ) {
      showSubmitError("Select a client for this billable project.");
      return;
    }

    if (!dueDate) {
      showSubmitError("Select an expected completion date.");
      return;
    }

    if (budgetHours === "") {
      showSubmitError("Enter the budgeted hours.");
      return;
    }

    if (!leadName) {
      showSubmitError("Select a project lead.");
      return;
    }

    setIsSubmitting(true);

    const billable = projectType === "billable" && commercialBillingModel !== "non";
    const projectInput: CreateProjectInput = {
      code: projectCode.trim(),
      name: projectName.trim(),
      client,
      description: description.trim(),
      domain: domain.trim() || "General",
      lead: leadName,
      staff: staffCount,
      weeklyHours,
      budgetHours: Number(budgetHours),
      status: saveAsDraft ? "Draft" : status,
      ...(priority ? { priority } : {}),
      dueDate,
      managerId,
      enforceTask,
      requirePM,
      proactive,
      alertThreshold: alertThreshold === "" ? 80 : alertThreshold,
      allowWeekend,
      ...(startDate || project?.startDate ? { startDate } : {}),
      billingType: billable ? "Billable" : "Non-Billable",
      currency,
      commercialBillingModel,
      ...(billable && budgetRate !== ""
        ? { billingRate: Number(budgetRate) }
        : {}),
      workPackages: workPackages
        .filter((task) => task.name.trim())
        .map((task) => ({
          id: String(task.id),
          taskCode: task.taskCode,
          name: task.name.trim(),
          estimatedHours: Number(task.hours) || 0,
          hours: Number(task.hours) || 0,
          billable: task.billable,
          billing: task.billable
            ? ("Billable" as const)
            : ("Internal" as const),
        })),
      ...(retainStaffingSummary ? {} : {
        teamMembers: teamMembers.map((member) => ({
          id: String(member.id),
          name: member.name,
          designation: member.designation,
          role: member.role,
          hours: Number(member.hours) || 0,
          weeklyHours: Number(member.hours) || 0,
        })),
      }),
      governance: {
        taskLinkage: enforceTask,
        pmApproval: requirePM,
        budgetAlert: proactive,
        weekendLogging: allowWeekend,
      },
    };
    const projectInputWithoutTasks = { ...projectInput };
    delete projectInputWithoutTasks.workPackages;

    try {
      const pendingTaskOperations = [...taskOperationsRef.current.values()];
      if (pendingTaskOperations.length > 0) {
        await Promise.all(pendingTaskOperations);
      }

      let savedProject: Project;
      if (saveAsDraft) {
        savedProject = await saveDraftMutation.mutateAsync({
          id: project?.id,
          project: project ? projectInputWithoutTasks : projectInput,
        });
      } else if (project) {
        savedProject = await updateProjectMutation.mutateAsync({
          id: project.id,
          project: projectInputWithoutTasks,
        });
      } else {
        savedProject = await createProjectMutation.mutateAsync(projectInput);
      }

      if (project) {
        savedProject = {
          ...savedProject,
          workPackages: await syncProjectTasks(
            project.id,
            projectInput.workPackages ?? [],
          ),
        };
        updateCreatedProject(savedProject);
      } else {
        addCreatedProject(savedProject);
        discardCreateDraft();
      }
      toast.dismiss(projectFormErrorToastId);
      const successMessage = saveAsDraft
        ? "Draft saved"
        : isDraftProject ? "Project submitted" : project ? "Project updated" : "Project created";
      toast.success(successMessage, {
        description: projectInput.name,
        style: saveAsDraft ? draftToastStyle : undefined,
      });
      router.push("/project-management");
    } catch (error) {
      showSubmitError(
        error instanceof Error ? error.message : "Could not save project.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = `
    w-full min-w-0
    border border-gray-300
    rounded-md
    py-2 px-2
    text-sm sm:text-base
    outline-none
    focus:border-green-600
    dark:border-white/15
    dark:bg-transparent
  `;
  const buttonClass = `
    w-full min-w-0
    border border-gray-300
    flex items-center
    rounded-md
    py-1.5 px-2
    text-sm sm:text-base
    cursor-pointer transition-colors
    hover:border-secondary/70 hover:bg-secondary/10
    focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary
    dark:border-white/15
    dark:bg-transparent
    dark:hover:bg-secondary/20
  `;

  const labelClass = "text-sm font-medium";

  const cardClass = `
    w-full min-w-0
    p-4 sm:p-6
    bg-white dark:bg-slate-900
    rounded-xl
    text-nowrap
    border border-gray-200
    dark:border-white/15
  `;

  if (waitingForInitialDefaults) {
    return <p className="p-6" role="status">Loading project form…</p>;
  }

  return (
    <div
      className=" w-full min-w-0
  p-4 sm:p-6
  pb-56 sm:pb-48 xl:pb-24"
    >
      <div className="space-y-2 mb-6">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
            {pageTitle}
          </h1>
          {isDraftProject && (
            <span className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium ${draftBadgeClass}`}>
              <DraftIcon size={14} aria-hidden="true" />
              Draft
            </span>
          )}
        </div>

        <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400">
          Configure the client engagement, budget allocations, team staffing,
          and timesheet governance.
        </p>
      </div>

      <div
        className="
          grid grid-cols-1
          xl:grid-cols-[minmax(0,1fr)_340px]
          2xl:grid-cols-[minmax(0,1fr)_400px]
          gap-6 items-start
        "
      >
        <div className="flex flex-col min-w-0 gap-6">
          <section className={cardClass}>
            <Header
              title="Basic Information"
              subtitle="Define core identification and billing categorization"
              number="01"
              icon={IdCard}
            />

            {/* <div className="border-b border-gray-200 dark:border-white/15 my-5" /> */}

            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <label htmlFor="projectName" className={labelClass}>
                  Project Name
                  <span className="text-red-600 ml-1">*</span>
                </label>

                <input
                  id="projectName"
                  name="projectName"
                  type="text"
                  value={projectName}
                  onChange={(event) => setProjectName(event.target.value)}
                  placeholder="Enter project name"
                  required
                  className={inputClass}
                />
              </div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
  <div className="flex flex-col gap-2">
    <label htmlFor="projectCode" className={labelClass}>Project Code  <span className="text-red-600 ml-1">*</span></label>
    <div className="relative">
      <input
        id="projectCode"
        name="projectCode"
        type="text"
        value={projectCode}
        onChange={(event) => setProjectCode(event.target.value.toUpperCase())}
        placeholder="e.g. PRJ-2026-047"
        autoComplete="off"
        required
        className={cn(inputClass, "w-full pr-12")}
      />
      <button
        type="button"
        onClick={() => void refreshProjectCode()}
        disabled={nextCodeQuery.isFetching}
        aria-label="Next project code"
        title="Next project code"
        className="absolute right-1 top-1/2 grid size-9 -translate-y-1/2 cursor-pointer place-items-center rounded-md text-gray-500 transition-colors hover:bg-secondary/10 hover:text-primary focus-visible:outline-2 focus-visible:outline-secondary dark:text-gray-400"
      >
        <RefreshCw size={18} aria-hidden="true" />
      </button>
    </div>
  </div>
              <div className="flex flex-col gap-2">
                <div className="flex flex-col min-w-0 gap-2">
                  <span id="projectTypeLabel" className={labelClass}>
                    Project Type
                    <span className="text-red-600 ml-1">*</span>
                  </span>

                  <div
                    role="group"
                    aria-labelledby="projectTypeLabel"
                    className="
                      grid grid-cols-2
                      bg-green-50
                      dark:bg-green-900/20
                      rounded-md p-1 gap-1
                    "
                  >
                    <button
                      type="button"
                      aria-pressed={projectType === "billable"}
                      onClick={() => {
                        setProjectType("billable");
                        if (commercialBillingModel === "non") {
                          setCommercialBillingModel("time");
                        }
                      }}
                      className={`
                        flex items-center justify-center
                        gap-1 rounded-md
                        px-2 py-2.5 text-xs sm:text-sm
                        cursor-pointer transition-colors
                        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary
                        ${
                          projectType === "billable"
                            ? "bg-green-700 text-white hover:bg-green-800 dark:hover:bg-green-600"
                            : "text-gray-600 hover:bg-secondary/10 dark:text-gray-300 dark:hover:bg-secondary/20"
                        }
                      `}
                    >
                      {projectType === "billable" && (
                        <Check size={15} className="shrink-0" />
                      )}
                      Client Billable
                    </button>

                    <button
                      type="button"
                      aria-pressed={projectType === "internal"}
                      onClick={() => {
                        setProjectType("internal");
                        setCommercialBillingModel("non");
                      }}
                      className={`
                        flex items-center justify-center
                        gap-1 rounded-md
                        px-2 py-2.5 text-xs sm:text-sm
                        cursor-pointer transition-colors
                        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary
                        ${
                          projectType === "internal"
                            ? "bg-green-700 text-white hover:bg-green-800 dark:hover:bg-green-600"
                            : "text-gray-600 hover:bg-secondary/10 dark:text-gray-300 dark:hover:bg-secondary/20"
                        }
                      `}
                    >
                      {projectType === "internal" && (
                        <Check size={15} className="shrink-0" />
                      )}
                      Internal Project
                    </button>
                  </div>
                </div>
              </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label htmlFor="client" className={labelClass}>
                    Client / Account Entity
                    <span className="text-red-600 ml-1">*</span>
                  </label>

                  <select
                    id="client"
                    name="client"
                    value={client}
                    onChange={(event) => setClient(event.target.value)}
                    required
                    className={inputClass}
                  >
                    <option value="" disabled>
                      Select client
                    </option>

                    {Array.from(clients, (option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="projectDomain" className={labelClass}>
                    Practice / Domain
                  </label>
                  {/* <input
                  id="projectDomain"
                  value={domain}
                  onChange={(event) => setDomain(event.target.value)}
                  placeholder="Enter project domain"
                  className={inputClass}
                /> */}

                  <select
                    id="projectDomain"
                    name="projectDomain"
                    value={domain}
                    onChange={(event) => setDomain(event.target.value)}
                    required
                    className={inputClass}
                  >
                    <option value="" disabled>Select practice / domain</option>
                    {Array.from(domains, (option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="description" className={labelClass}>
                  Scope of Work & Contractual Objectives
                </label>

                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  placeholder="Enter project description and objectives"
                  className={`${inputClass} resize-y`}
                />
              </div>
            </div>
          </section>

          <section className={cardClass}>
            <Header
              title="Timeline & Budget Constraints"
              subtitle="Establish milestone schedule and billable capacity"
              number="02"
              icon={Wallet}
            />

            <div className="border-b border-gray-200 dark:border-white/15 my-5" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label htmlFor="startDate" className={labelClass}>
                  Project Start Date
                </label>

                <input
                  id="startDate"
                  type="date"
                  value={startDate}
                  min={minStartDate}
                  onChange={(event) => setStartDate(event.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="endDate" className={labelClass}>
                  Expected Completion Date
                </label>

                <input
                  id="endDate"
                  type="date"
                  ref={completionDateInput}
                  value={dueDate}
                  min={startDate || undefined}
                  onChange={(event) => setDueDate(event.target.value)}
                  aria-invalid={hasDateOrderError}
                  aria-describedby={hasDateOrderError ? "project-date-order-error" : undefined}
                  required
                  className={inputClass}
                />
                {hasDateOrderError && (
                  <p id="project-date-order-error" className="text-sm text-red-600" role="alert">
                    {projectDateOrderMessage}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="projectStatus" className={labelClass}>
                  {project ? "Lifecycle State" : "Initial Lifecycle State"}{" "}
                  <span className="gap-1 text-red-700">*</span>
                </label>

                <select
                  id="projectStatus"
                  value={status}
                  onChange={(event) =>
                    setStatus(event.target.value as ProjectLifecycleStatus)
                  }
                  className={inputClass}
                >
                  <option value="Planning">Planning</option>
                  <option value="On Track">On Track</option>
                  <option value="In Progress">In Progress</option>
                  <option value="At Risk">At Risk</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <p id="project-priority-label" className={labelClass}>
                  Operational Priority
                </p>

                {/* <select id="priority" className={inputClass}>
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                  <option>Critical</option>
                </select> */}
                <div className="grid grid-cols-4 gap-2" role="group" aria-labelledby="project-priority-label">
                  {projectPriorities.map((option) => (
                    <button
                      key={option}
                      type="button"
                      className={`${buttonClass} aria-pressed:border-green-600 aria-pressed:bg-secondary/10`}
                      aria-pressed={priority === option}
                      onClick={() => setPriority(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
              {/* <div className="grid w-full min-w-0 grid-cols-1 gap-4 md:col-span-2 md:grid-cols-2 xl:grid-cols-4">
                <div className="flex min-w-0 flex-col gap-2">
                  <label htmlFor="commercialBillingModel" className={labelClass}>
                    Commercial Billing Model
                    <span className="ml-1 text-red-500">*</span>
                  </label>

                  <select
                    id="commercialBillingModel"
                    value={commercialBillingModel}
                    onChange={(event) =>
                      setCommercialBillingModel(
                        event.target.value as CommercialBillingModel,
                      )
                    }
                    className={`${inputClass} w-full min-w-0`}
                    required
                  >
                    <option value="time">Time &amp; Material (Hourly Rate)</option>
                    <option value="fixed">Fixed Fee</option>
                    <option value="non">Non-Billable</option>
                  </select>
                </div>

                <div className="grid min-w-0 grid-cols-1 gap-4 md:col-span-1 xl:col-span-3 xl:grid-cols-3">
                  <div className="flex min-w-0 flex-col gap-2">
                    <label htmlFor="budgetHours" className={labelClass}>
                      Budgeted Hours
                      <span className="ml-1 text-red-500">*</span>
                    </label>

                    <input
                      id="budgetHours"
                      type="number"
                      min={0}
                      value={budgetHours}
                      onChange={(event) =>
                        setBudgetHours(
                          event.target.value === ""
                            ? ""
                            : Number(event.target.value),
                        )
                      }
                      className={`${inputClass} w-full min-w-0`}
                      required
                    />
                  </div>

                  {projectType === "billable" && commercialBillingModel !== "non" && (
                    <div className="flex items-end min-w-0 w-full gap-3">
                      <div className="flex w-24 shrink-0 flex-col gap-2">
                        <label htmlFor="currency" className={labelClass}>
                          Currency
                        </label>

                        <select
                          id="currency"
                          value={currency}
                          onChange={(event) =>
                            setCurrency(event.target.value as Currency)
                          }
                          className={`${inputClass} w-full min-w-0`}
                          required
                        >
                          <option value="india">INR</option>
                          <option value="usa">USD</option>
                          <option value="dinar">Dinar</option>
                        </select>
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col gap-2">
                        <label htmlFor="budgetRate" className={labelClass}>
                          Default Rate per Hour
                        </label>

                        <input
                          id="budgetRate"
                          type="number"
                          min={0}
                          value={budgetRate}
                          onChange={(event) =>
                            setBudgetRate(
                              event.target.value === ""
                                ? ""
                                : Number(event.target.value),
                            )
                          }
                          className={`${inputClass} w-full min-w-0`}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div> */}


              <div className="
  flex flex-col
  xl:flex-row
  xl:items-end
  w-full min-w-0
  md:col-span-2
  gap-4
">

 

  <div className="flex flex-1 min-w-0 flex-col gap-2">
    <label
      htmlFor="commercialBillingModel"
      className={labelClass}
    >
      Commercial Billing Model
      <span className="ml-1 text-red-500">*</span>
    </label>

    <select
      id="commercialBillingModel"
      value={commercialBillingModel}
      onChange={(event) =>
        setCommercialBillingModel(
          event.target.value as CommercialBillingModel,
        )
      }
      className={inputClass}
      required
    >
      {billingModelOptions.length > 0 ? (
        billingModelOptions.map((option) => (
          <option key={option.id} value={option.value}>
            {option.name}
          </option>
        ))
      ) : (
        <option value={commercialBillingModel} disabled>
          {isLoadingDefaults ? "Loading billing models..." : "No billing models available"}
        </option>
      )}
    </select>
  </div>


 

  <div className="flex flex-1 min-w-0 flex-col gap-2">
    <label htmlFor="budgetHours" className={labelClass}>
      Budgeted Hours
      <span className="ml-1 text-red-500">*</span>
    </label>

    <input
      id="budgetHours"
      type="number"
      min={0}
      value={budgetHours}
      onChange={(event) =>
        setBudgetHours(
          event.target.value === ""
            ? ""
            : Number(event.target.value)
        )
      }
      className={`${inputClass} w-full min-w-0`}
      required
    />
  </div>


  

  {projectType === "billable" &&
    commercialBillingModel !== "non" && (

      <div className="
        flex flex-1
        items-end
        w-full min-w-0
        gap-2
      ">

      

        <div className="
          flex flex-col
          w-24 shrink-0
          gap-2
        ">
          <label htmlFor="currency" className={labelClass}>
            Currency
          </label>

          <select
            id="currency"
            value={currency}
            onChange={(event) =>
              setCurrency(event.target.value as Currency)
            }
            className={`${inputClass} w-full min-w-0`}
            required
          >
<option value="INR">INR (₹)</option>
<option value="USD">USD ($)</option>
<option value="KWD">KWD (د.ك)</option>
          </select>
        </div>


       

        <div className="
          flex flex-col
          flex-1 min-w-0
          gap-2
        ">
          <label htmlFor="budgetRate" className={labelClass}>
            Default Rate per Hour
          </label>

          <input
            id="budgetRate"
            type="number"
            min={0}
            step={0.01}
            value={budgetRate}
            onChange={(event) =>
              setBudgetRate(
                event.target.value === ""
                  ? ""
                  : Number(event.target.value)
              )
            }
            className={`${inputClass} w-full min-w-0`}
          />
        </div>

      </div>
  )}

</div>
              {/* <div className="flex flex-col gap-2">
                <label className={labelClass}>Staffing Summary</label>
                <div className="grid grid-cols-2 gap-2">
                  <div className={`${inputClass} flex items-center justify-between gap-2`}>
                    <span>{totalHours} hrs / week</span>
                  </div>
                  <div className={`${inputClass} flex items-center justify-between gap-2`}>
                    <span>{teamMembers.length} team members</span>
                  </div>
                </div>
              </div> */}
            </div>
          </section>

          <section className={cardClass}>
            <Header
              title="Team Staffing & Allocation"
              subtitle="Assign project leadership and allocate weekly member capacity"
              number="03"
              icon={UserRoundPlus}
            />

            <div className="flex flex-col gap-6 w-full min-w-0 mt-5">
              <div className="flex flex-col gap-2 w-full min-w-0">
                <label htmlFor="projectManager" className={labelClass}>
                  Designated Project Lead / Approver
                  <span className="text-red-500 ml-1">*</span>
                </label>

                <div
                  className="
        flex items-center gap-4
        w-full min-w-0
        p-4 rounded-xl
        border border-gray-200
        bg-gray-50
        dark:bg-slate-800/40
        dark:border-white/15
      "
                >
                  {/* Manager Avatar */}

                  <div
                    className="
          flex items-center justify-center
          w-12 h-12 shrink-0
          rounded-full
          bg-primary text-white
          font-semibold
        "
                  >
                    {leadName ? getInitials(leadName) : "?"}
                  </div>

                  {/* Manager Details */}

                  <div className="flex flex-1 min-w-0 flex-col gap-2">
                    <select
                      id="projectManager"
                      className={`${inputClass} w-full min-w-0`}
                      value={managerValue}
                      onChange={(event) => setManagerValue(event.target.value)}
                      required
                    >
                      <option value="">{staffQuery.isPending ? "Loading project staff…" : "Select Project Manager"}</option>
                      {existingLead && (
                        <option value={existingLeadValue}>{existingLead}</option>
                      )}

                      {employees.map((manager) => (
                        <option key={manager.id} value={manager.id}>
                          {manager.name} — {manager.designation}
                        </option>
                      ))}
                    </select>

                    <p
                      className="
            text-sm break-all
            text-gray-500
            dark:text-gray-400
          "
                    >
                      {selectedManager
                        ? `${selectedManager.email} · ${selectedManager.department}`
                        : leadName || staffQuery.isPending || staffQuery.isError ? null : "Please select a project lead"}
                    </p>
                    {staffQuery.isError && (
                      <p role="alert" className="text-sm text-destructive">
                        {staffQuery.error.message}{" "}
                        <button type="button" className="underline" onClick={() => void staffQuery.refetch()}>Retry</button>
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 w-full min-w-0">
                <div
                  className="
        flex flex-wrap
        items-center justify-between
        gap-2
      "
                >
                  <h3 className="text-sm font-semibold">
                    Allocated Project Staff ({teamMembers.length})
                  </h3>

                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Total Dedicated:{" "}
                    <span
                      className="
            font-semibold
            text-gray-900
            dark:text-gray-200
          "
                    >
                      {totalHours} hrs/wk
                    </span>
                  </p>
                </div>

                <div
                  className="
        w-full min-w-0
        overflow-x-auto
        rounded-xl
        border border-gray-200
        dark:border-white/15
      "
                >
                  <table
                    className="
          w-full min-w-[650px]
          border-collapse
          text-left text-sm
        "
                  >
                    <thead
                      className="
            bg-gray-50
            dark:bg-slate-800/60
            text-gray-600
            dark:text-gray-400
          "
                    >
                      <tr className="border-b border-gray-200 dark:border-white/10">
                        <th className="px-5 py-4 font-semibold">TEAM MEMBER</th>

                        <th className="px-5 py-4 font-semibold">
                          ROLE DESIGNATION
                        </th>

                        <th className="px-5 py-4 font-semibold">
                          WEEKLY CAPACITY
                        </th>

                        <th className="px-3 py-4">
                          <span className="sr-only">Actions</span>
                        </th>
                      </tr>
                    </thead>

                    <tbody
                      className="
            divide-y divide-gray-200
            dark:divide-white/10
          "
                    >
                      {teamMembers.map((member) => (
                        <tr
                          key={member.id}
                          className="
                  hover:bg-gray-50/50
                  dark:hover:bg-slate-800/30
                  transition-colors
                "
                        >
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <div
                                className="
                      flex items-center justify-center
                      w-9 h-9 shrink-0
                      rounded-full
                      bg-primary text-white
                      text-xs font-semibold
                    "
                              >
                                {getInitials(member.name)}
                              </div>

                              <div className="flex flex-col gap-1">
                                <p className="font-semibold text-sm">
                                  {member.name}
                                </p>

                                <p
                                  className="
                        text-xs
                        text-gray-500
                        dark:text-gray-400
                      "
                                >
                                  {member.designation}
                                </p>
                              </div>
                            </div>
                          </td>

                          <td className="px-5 py-4">
                            <input
                              type="text"
                              aria-label={`${member.name} project role`}
                              value={member.role}
                              onChange={(e) =>
                                updateRole(member.id, e.target.value)
                              }
                              className="
                      w-full max-w-[220px]
                      px-3 py-2
                      rounded-lg
                      border border-gray-200
                      dark:border-white/15
                      bg-gray-50
                      dark:bg-slate-800/40
                      text-primary
                      text-sm
                      outline-none
                      focus:border-primary
                    "
                            />
                          </td>

                          <td className="px-5 py-4">
                            <div className="flex items-center gap-2">
                              <input
                                type="number"
                                min={0}
                                max={168}
                                aria-label={`${member.name} weekly hours`}
                                value={member.hours}
                                onChange={(e) =>
                                  updateHours(member.id, e.target.value)
                                }
                                className="
                        w-20
                        px-2 py-2
                        text-center
                        font-semibold
                        rounded-lg
                        border border-gray-200
                        dark:border-white/15
                        bg-transparent
                        outline-none
                        focus:border-primary
                        [appearance:textfield]
                        [&::-webkit-inner-spin-button]:appearance-none
                        [&::-webkit-outer-spin-button]:appearance-none
                      "
                              />

                              <span
                                className="
                      text-sm whitespace-nowrap
                      text-gray-500
                      dark:text-gray-400
                    "
                              >
                                hrs/wk
                              </span>
                            </div>
                          </td>

                          <td className="px-3 py-4">
                            <button
                              type="button"
                              aria-label={`Remove ${member.name}`}
                              onClick={() => removeMember(member.id)}
                              className="
                      flex items-center justify-center
                      p-2 rounded-md
                      text-gray-500
                      hover:text-red-500
                      hover:bg-red-500/10
                      transition-colors
                      focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500
                      cursor-pointer
                    "
                            >
                              <X size={18} />
                            </button>
                          </td>
                        </tr>
                      ))}

                      {teamMembers.length === 0 && (
                        <tr>
                          <td
                            colSpan={4}
                            className="
                    py-8 text-center
                    text-gray-500
                  "
                          >
                            No team members assigned.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {staffQuery.isError && (
                  <p role="alert" className="text-sm text-destructive">
                    {staffQuery.error.message}{" "}
                    <button type="button" className="underline" onClick={() => void staffQuery.refetch()}>
                      Retry
                    </button>
                  </p>
                )}

                {showAddMember ? (
                  <div className="flex flex-col gap-3 rounded-xl border border-primary/50 bg-primary/[0.03] p-3 dark:bg-primary/10 sm:flex-row sm:items-center">
                    <label htmlFor="additionalTeamMember" className="sr-only">
                      Select employee to add to project team
                    </label>
                    <select
                      id="additionalTeamMember"
                      aria-label="Select employee to add to project team"
                      className={`${inputClass} min-w-0 flex-1`}
                      value={newMemberId}
                      disabled={staffQuery.isPending || staffQuery.isError || availableEmployees.length === 0}
                      onChange={(event) => setNewMemberId(event.target.value)}
                    >
                      {availableEmployees.length === 0 ? (
                        <option value="">All employees are assigned</option>
                      ) : (
                        availableEmployees.map((employee) => (
                          <option key={employee.id} value={String(employee.id)}>
                            {employee.name} ({employee.designation})
                          </option>
                        ))
                      )}
                    </select>

                    <button
                      type="button"
                      onClick={addMember}
                      disabled={!newMemberId || staffQuery.isPending || staffQuery.isError}
                      className="rounded-lg bg-primary px-5 py-2.5 font-medium text-white transition-colors enabled:hover:bg-green-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Add to Team
                    </button>

                    <button
                      type="button"
                      onClick={cancelAddMember}
                      className="rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary dark:text-gray-300 dark:hover:bg-white/10"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={staffQuery.isPending || staffQuery.isError || availableEmployees.length === 0}
                    onClick={openAddMember}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-primary/60 bg-primary/5 px-4 py-3 text-sm font-medium text-primary transition-colors enabled:hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:opacity-50 dark:border-accent/60 dark:text-accent dark:enabled:hover:bg-accent/15"
                  >
                    <UserRoundPlus size={19} aria-hidden="true" />
                    Assign Additional Team Member
                  </button>
                )}
              </div>
            </div>
          </section>

          <section className={cardClass}>
            <Header
              title="Initial Milestones & Work Packages"
              subtitle="Break down initial deliverables for immediate timesheet logging"
              number="04"
              icon={ClipboardList}
            />

            <div className="flex flex-col gap-4 w-full min-w-0 mt-5">
              <div
                className="
      w-full min-w-0
      overflow-x-auto
      rounded-xl
      border border-gray-200
      dark:border-white/15
    "
              >
                <table
                  className="
        w-full min-w-[700px]
        border-collapse
        text-left text-sm
      "
                >
                  <thead
                    className="
          bg-primary/5
          dark:bg-slate-800/60
          text-gray-600
          dark:text-gray-400
        "
                  >
                    <tr
                      className="
            border-b border-gray-200
            dark:border-white/10
          "
                    >
                      <th className="w-[65%] px-5 py-4 font-semibold">
                        TASK CODE & TITLE
                      </th>

                      <th className="px-5 py-4 font-semibold whitespace-nowrap">
                        EST. HOURS
                      </th>

                      <th className="px-5 py-4 font-semibold text-center">
                        BILLABLE
                      </th>

                      <th className="px-3 py-4">
                        <span className="sr-only">Actions</span>
                      </th>
                    </tr>
                  </thead>

                  <tbody
                    className="
          divide-y divide-gray-200
          dark:divide-white/10
        "
                  >
                    {workPackages.map((task) => (
                      <tr
                        key={task.id}
                        className="
                hover:bg-gray-50/50
                dark:hover:bg-slate-800/30
                transition-colors
              "
                      >
                        <td className="px-5 py-3">
                          <div
                            className="
                  flex items-center gap-3
                  w-full min-w-0
                "
                          >
                            {task.taskCode && <div
                              className="
                    flex items-center justify-center
                    w-fit px-3 py-2
                    shrink-0
                    rounded-md
                    bg-secondary/20
                    text-black
                    text-xs font-semibold
                    whitespace-nowrap
                  "
                            >
                              {task.taskCode}
                            </div>}

                            <input
                              type="text"
                              disabled={isSubmitting}
                              aria-label={`${task.name || "Work package"} title`}
                              placeholder="Enter work package title..."
                              value={task.name}
                              onChange={(e) =>
                                updateTaskName(task.id, e.target.value)
                              }
                              onBlur={() => handleTaskBlur(task)}
                              className="
                      flex-1 w-full min-w-0
                      px-3 py-2.5
                      rounded-lg
                      border border-gray-200
                      dark:border-white/15
                      bg-transparent
                      text-sm
                      outline-none
                      focus:border-primary
                      placeholder:text-gray-400
                    "
                            />
                          </div>
                        </td>

                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2">
                            <input
                              type="number"
                              min={0}
                              disabled={isSubmitting}
                              aria-label={`Estimated hours for ${task.name || "work package"}`}
                              value={task.hours}
                              onChange={(e) =>
                                updateTaskHours(task.id, e.target.value)
                              }
                              onBlur={() => handleTaskBlur(task)}
                              className="
                      w-20
                      px-2 py-2.5
                      rounded-lg
                      border border-gray-200
                      dark:border-white/15
                      bg-transparent
                      text-center
                      text-sm font-semibold
                      outline-none
                      focus:border-primary
                      [appearance:textfield]
                      [&::-webkit-inner-spin-button]:appearance-none
                      [&::-webkit-outer-spin-button]:appearance-none
                    "
                            />

                            <span
                              className="
                    text-sm
                    text-gray-500
                    dark:text-gray-400
                    whitespace-nowrap
                  "
                            >
                              hrs
                            </span>
                          </div>
                        </td>

                        <td className="px-5 py-3">
                          <div className="flex items-center justify-center">
                            <button
                              type="button"
                              disabled={isSubmitting}
                              role="switch"
                              aria-label={`Billable setting for ${task.name || "work package"}`}
                              aria-checked={task.billable}
                              onClick={() => toggleBillable(task.id)}
                              className={`
                      relative
                      w-11 h-6 shrink-0
                      rounded-full
                      transition-colors duration-300
                      cursor-pointer
                      hover:ring-2 hover:ring-secondary/40
                      focus-visible:outline-2
                      focus-visible:outline-offset-2
                      focus-visible:outline-primary
                      ${
                        task.billable
                          ? "bg-secondary"
                          : "bg-gray-300 dark:bg-slate-600"
                      }
                    `}
                            >
                              <span
                                className={`
                        absolute top-1 left-1
                        w-4 h-4
                        rounded-full
                        bg-white
                        shadow-sm
                        transition-transform duration-300
                        ${task.billable ? "translate-x-5" : "translate-x-0"}
                      `}
                              />
                            </button>
                          </div>
                        </td>

                        <td className="px-3 py-3">
                          <button
                            type="button"
                            disabled={isSubmitting}
                            aria-label={`Delete ${task.name || "work package"}`}
                            onClick={() => removeTask(task.id)}
                            className="
                    flex items-center justify-center
                    p-2 rounded-md
                    text-gray-500
                    hover:text-red-500
                    hover:bg-red-500/10
                    transition-colors
                    focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500
                    cursor-pointer
                  "
                          >
                            <Trash2 size={17} />
                          </button>
                        </td>
                      </tr>
                    ))}

                    {workPackages.length === 0 && (
                      <tr>
                        <td
                          colSpan={4}
                          className="
                  py-8 text-center
                  text-gray-500
                  dark:text-gray-400
                "
                        >
                          No work package tasks added.
                        </td>
                      </tr>
                    )}
                  </tbody>

                  <tfoot
                    className="
          bg-primary/5
          dark:bg-slate-800/60
          border-t border-gray-200
          dark:border-white/10
        "
                  >
                    <tr>
                      <td colSpan={4} className="px-5 py-4">
                        <div
                          className="
                flex flex-wrap
                items-center justify-between
                gap-3
                text-sm
              "
                        >
                          <div
                            className="
                  flex flex-wrap
                  items-center gap-2
                "
                          >
                            <span className="font-semibold">
                              Initial Deliverables Subtotal:
                            </span>

                            <span
                              className="
                    text-secondary
                    font-semibold
                  "
                            >
                              {allocatedHours} hrs allocated
                            </span>

                            <span
                              className="
                    text-gray-500
                    dark:text-gray-400
                  "
                            >
                              of {budgetHours || 0} hrs budget (
                              {allocatedPercentage}%)
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <span
                              className="
                    text-gray-500
                    dark:text-gray-400
                  "
                            >
                              {remainingHours < 0
                                ? "Over Budget:"
                                : "Remaining Unassigned:"}
                            </span>

                            <span
                              className={`
                    font-semibold
                    ${
                      remainingHours < 0
                        ? "text-red-500"
                        : "text-green-900 dark:text-gray-200"
                    }
                  `}
                            >
                              {Math.abs(remainingHours)} hrs
                            </span>
                          </div>
                        </div>
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              <button
                type="button"
                disabled={isSubmitting}
                onClick={addWorkPackage}
                className="
        flex items-center gap-2
        self-start
        text-secondary
        text-sm font-medium
        rounded-sm hover:underline hover:text-primary dark:hover:text-accent
        transition-colors
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary
        cursor-pointer
      "
              >
                <Plus size={19} />
                Add Work Package Task
              </button>
            </div>
          </section>
        </div>

        <div
          className="
  flex flex-col gap-1
  w-full min-w-0
  h-fit
  xl:sticky xl:top-4
"
        >
          <aside
            aria-labelledby="configuration-forecast-title"
            className="min-w-0 h-fit rounded-xl border border-secondary/15 bg-white p-5 sm:p-6 dark:border-white/15 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 id="configuration-forecast-title" className="text-lg font-semibold">
                Configuration Forecast
              </h2>
              {/* <span className="text-sm font-semibold text-green-700 dark:text-green-400">
                Live Preview
              </span> */}
              <div className="flex items-center gap-2">
  <span className="relative flex h-3 w-3">
    <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping" />
    <span className="relative inline-flex h-3 w-3 rounded-full bg-green-600" />
  </span>

  <span className="text-sm font-semibold text-green-600">
    Live Preview
  </span>
</div>
            </div>

            <div className="my-4 border-t border-green-200 dark:border-white/10" />

            <dl className="space-y-4 text-sm">
              {forecastRows.map((item) => (
                <div key={item.label} className="flex items-center justify-between gap-3">
                  <dt className="text-gray-600 dark:text-gray-400">{item.label}</dt>
                  <dd
                    className={[
                      "text-right font-semibold",
                      item.mono ? "font-mono" : "",
                      item.accent ? "text-green-700 dark:text-green-400" : "",
                    ].join(" ")}
                  >
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
            {runRateAlert && projectedWeeks !== null && targetWeeks !== null && (
              <div
                role="status"
                className="mt-5 flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-300"
              >
                <AlertTriangle size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
                <p className="leading-relaxed">
                  <strong>Run Rate Alert:</strong>{" "}
                  {runRateAlert === "burnsOut" ? (
                    <>
                      At {forecastNumber(weeklyHours, 0)} hrs/wk, {forecastNumber(Number(budgetHours), 0)} hrs burns out in{" "}
                      <strong>{forecastNumber(projectedWeeks)} wks</strong> vs. your{" "}
                      <strong>{forecastNumber(targetWeeks, Number.isInteger(targetWeeks) ? 0 : 1)}-wk</strong> timeline.
                    </>
                  ) : (
                    <>
                      At {forecastNumber(weeklyHours, 0)} hrs/wk, {forecastNumber(Number(budgetHours), 0)} hrs needs{" "}
                      <strong>{forecastNumber(projectedWeeks)} wks</strong> vs. your{" "}
                      <strong>{forecastNumber(targetWeeks, Number.isInteger(targetWeeks) ? 0 : 1)}-wk</strong> timeline.
                      Only about <strong>{hoursByDueDate.toLocaleString("en-US")} hrs</strong> fit before the due date.
                    </>
                  )}
                </p>
              </div>
            )}

            <div className="mt-5 space-y-3 rounded-lg border border-green-100 bg-green-50/60 p-4 dark:border-white/10 dark:bg-slate-800">
              <div className="flex items-center justify-between gap-2 text-sm">
                <span className="font-semibold">Weekly Capacity Load</span>
                <span className="font-mono font-semibold text-green-700 dark:text-green-400">
                  {forecastNumber(weeklyHours, 0)} hrs / week
                </span>
              </div>
              <div
                role="progressbar"
                aria-label="Weekly capacity allocated"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.min(capacityPercent, 100)}
                className="h-2 w-full overflow-hidden rounded-full bg-green-100 dark:bg-white/10"
              >
                <div
                  className={`h-full rounded-full transition-[width] duration-300 ${capacityPercent > 100 ? "bg-amber-500" : "bg-green-700"}`}
                  style={{ width: `${Math.min(capacityPercent, 100)}%` }}
                />
              </div>
              <div className="flex items-center justify-between gap-2 text-xs text-gray-600 dark:text-gray-400">
                <span>{capacityLabel}</span>
                <span>{capacityPercent}% Allocated</span>
              </div>
            </div>
          </aside>

          <aside
            className="
            min-w-0
            bg-white
            dark:bg-slate-900
            rounded-xl
            border border-green-200
            dark:border-white/15
            p-4 sm:p-6
            h-fit
            
          "
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex flex-col items-start ">
                <h2 className="text-start font-semibold">
                  Timesheet Governance
                </h2>
                <p className="text-sm">
                  Compliance controls enforced at submission
                </p>
              </div>

              <span className=" text-green-800 px-3 py-1 rounded-full text-xs">
                <ShieldCheck size={16} />
              </span>
            </div>

            <div className="border-t border-secondary/20 dark:border-white/15 my-5" />

            <div className="mt-4 space-y-6">
              <div className="flex justify-between">
                <div className="flex flex-col">
                  <h1 className="text-[15px] font-semibold">
                    Enforce task-level linkage
                  </h1>
                  <p className="text-[11px] ">
                    All logged hours must bind to an approved work package
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-label="Enforce task-level linkage"
                  aria-checked={enforceTask}
                  onClick={() => toggleEnforce()}
                  className={`
                      relative
                      w-11 h-6 shrink-0
                      rounded-full
                      transition-colors duration-300
                      cursor-pointer
                      hover:ring-2 hover:ring-secondary/40
                      focus-visible:outline-2
                      focus-visible:outline-offset-2
                      focus-visible:outline-primary
                      ${
                        enforceTask
                          ? "bg-secondary"
                          : "bg-gray-300 dark:bg-slate-600"
                      }
                    `}
                >
                  <span
                    className={`
                        absolute top-1 left-1
                        w-4 h-4
                        rounded-full
                        bg-white
                        shadow-sm
                        transition-transform duration-300
                        ${enforceTask ? "translate-x-5" : "translate-x-0"}
                      `}
                  />
                </button>
              </div>
              <div className="flex justify-between">
                <div className="flex flex-col">
                  <h1 className="text-[15px] font-semibold">
                    Require PM approval queue
                  </h1>
                  <p className="text-[11px] ">
                    Submissions route to {leadName || "the project lead"} before payroll sync
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-label="Require project manager approval"
                  aria-checked={requirePM}
                  onClick={() => togglerequirePM()}
                  className={`
                      relative
                      w-11 h-6 shrink-0
                      rounded-full
                      transition-colors duration-300
                      cursor-pointer
                      hover:ring-2 hover:ring-secondary/40
                      focus-visible:outline-2
                      focus-visible:outline-offset-2
                      focus-visible:outline-primary
                      ${
                        requirePM
                          ? "bg-secondary"
                          : "bg-gray-300 dark:bg-slate-600"
                      }
                    `}
                >
                  <span
                    className={`
                        absolute top-1 left-1
                        w-4 h-4
                        rounded-full
                        bg-white
                        shadow-sm
                        transition-transform duration-300
                        ${requirePM ? "translate-x-5" : "translate-x-0"}
                      `}
                  />
                </button>
              </div>
              <div className="flex justify-between">
                <div className="flex flex-col">
                  <h1 className="text-[15px] font-semibold">
                    Proactive threshold alerts
                  </h1>
                  <p className="text-[11px] ">
                    {alertThresholdSummary}
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-label="Proactive threshold alerts"
                  aria-checked={proactive}
                  onClick={() => toggleProactive()}
                  className={`
                      relative
                      w-11 h-6 shrink-0
                      rounded-full
                      transition-colors duration-300
                      cursor-pointer
                      hover:ring-2 hover:ring-secondary/40
                      focus-visible:outline-2
                      focus-visible:outline-offset-2
                      focus-visible:outline-primary
                      ${
                        proactive
                          ? "bg-secondary"
                          : "bg-gray-300 dark:bg-slate-600"
                      }
                    `}
                >
                  <span
                    className={`
                        absolute top-1 left-1
                        w-4 h-4
                        rounded-full
                        bg-white
                        shadow-sm
                        transition-transform duration-300
                        ${proactive ? "translate-x-5" : "translate-x-0"}
                      `}
                  />
                </button>
              </div>

              
<div className="flex items-center justify-between gap-4 rounded-lg border border-secondary bg-secondary/10 p-3 dark:border-white/15 dark:bg-secondary/20">
  <label
    htmlFor="alertThreshold"
    className="text-[13px] font-semibold"
  >
    Alert threshold (%)
  </label>

  <input
    id="alertThreshold"
    type="number"
    min={1}
    max={100}
    value={alertThreshold}
    onChange={(e) => {
      const value = e.target.value;
      setAlertThreshold(value === "" ? "" : Number(value));
    }}
    className="w-20 rounded-md border border-secondary/30 bg-background px-2 py-1.5 text-center text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-white/15"
  />
</div>

              <div className="flex justify-between">
                <div className="flex flex-col">
                  <h1 className="text-[15px] font-semibold">
                    Allow weekend time logging
                  </h1>
                  <p className="text-[11px] ">
                    Permit assigned team members to log hours on Sat and Sun
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-label="Allow weekend time logging"
                  aria-checked={allowWeekend}
                  onClick={() => toggleAllowWeekend()}
                  className={`
                      relative
                      w-11 h-6 shrink-0
                      rounded-full
                      transition-colors duration-300
                      cursor-pointer
                      hover:ring-2 hover:ring-secondary/40
                      focus-visible:outline-2
                      focus-visible:outline-offset-2
                      focus-visible:outline-primary
                      ${
                        allowWeekend
                          ? "bg-secondary"
                          : "bg-gray-300 dark:bg-slate-600"
                      }
                    `}
                >
                  <span
                    className={`
                        absolute top-1 left-1
                        w-4 h-4
                        rounded-full
                        bg-white
                        shadow-sm
                        transition-transform duration-300
                        ${allowWeekend ? "translate-x-5" : "translate-x-0"}
                      `}
                  />
                </button>
              </div>
            </div>

            <div
              className="
              flex justify-center items-center gap-3
              bg-green-50
              dark:bg-amber-900/20
              dark:border-amber-800
              rounded-lg p-4 mt-4
              text-sm text-black
              dark:text-amber-400
            "
            >
              <Shield size={20} className="shrink-0 text-green-700" />

              <p className="leading-normal ">
                <strong>Policy Compliant:</strong>
                <span className="text-gray-700">
                  Standard Enterprise Governance(V4.2) automatically applied.
                </span>
              </p>
            </div>

            {defaultsError && (
              <p className="mt-4 text-sm text-red-600" role="alert">
                {defaultsError}
              </p>
            )}

            {submitError && (
              <p className="mt-4 text-sm text-red-600" role="alert">
                {submitError}
              </p>
            )}
          </aside>
        </div>
      </div>
      <footer
        className="
    fixed
    bottom-0
    left-0 lg:left-[var(--dashboard-sidebar-width,0px)]
    right-0
    lg:transition-[left] lg:duration-500 lg:ease-[cubic-bezier(0.65,0,0.35,1)]
    z-40
    bg-white dark:bg-slate-900
    border-t border-gray-200
    dark:border-white/15
    p-4 sm:px-6
  "
      >
        <div
          className="
     flex flex-wrap
    items-center
    justify-between
    gap-4
    min-w-0
    "
        >
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Fields marked with
            <span className="text-red-500 mx-1">*</span>
            are required to save a project.
          </p>

          <div
            className="
      flex flex-wrap
      items-center
      justify-end
      gap-3
      w-full lg:w-auto
    "
          >
            <button
              type="button"
              onClick={() => {
                if (!project) discardCreateDraft();
                router.push("/project-management");
              }}
              className="
          rounded-lg
          dark:border-white/20
          px-4 py-2
          text-sm font-medium
          cursor-pointer transition-colors
          hover:bg-secondary/10 dark:hover:bg-secondary/20
          focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary
        "
            >
              Discard and Exit
            </button>

            <button
              type="button"
              onClick={() => void handleSaveProject(true)}
              disabled={saveDisabled}
              className="
          rounded-lg
          border border-gray-300
          dark:border-white/20
          px-4 py-2
          text-sm font-medium
          whitespace-nowrap
          cursor-pointer
          transition-colors enabled:hover:bg-secondary/10 dark:enabled:hover:bg-secondary/20
          focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary
          disabled:cursor-not-allowed
          disabled:opacity-60
        "
            >
              {saveDraftPending ? "Saving Draft..." : "Save Draft"}
            </button>

            <button
              type="button"
              onClick={() => void handleSaveProject()}
              disabled={saveDisabled}
              className="
          rounded-lg
          bg-green-700
          px-4 py-2
          text-sm font-semibold
          text-white
          whitespace-nowrap
          cursor-pointer
          transition-colors enabled:hover:bg-green-800 dark:enabled:hover:bg-green-600
          focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary
          disabled:cursor-not-allowed
          disabled:opacity-60
        "
            >
              {isLoadingDefaults
                ? "Loading defaults..."
                : saveDraftPending
                  ? "Saving Draft..."
                  : isSaving
                    ? project ? "Saving..." : "Creating..."
                    : isDraftProject ? "Save Project" : project ? "Save Changes" : "Create Project"}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default CreateNewProject;