// // // // "use client"

// // // // import React from 'react'
// // // // import Table from '@mui/material/Table';
// // // // import TableBody from '@mui/material/TableBody';
// // // // import TableCell from '@mui/material/TableCell';
// // // // import TableContainer from '@mui/material/TableContainer';
// // // // import TableHead from '@mui/material/TableHead';
// // // // import TableRow from '@mui/material/TableRow';
// // // // import Paper from '@mui/material/Paper';
// // // // import { TableVirtuoso, TableComponents } from 'react-virtuoso';
// // // // import Chance from 'chance';


// // // // interface Data {
// // // //   id: number;
// // // //   firstName: string;
// // // //   lastName: string;
// // // //   age: number;
// // // //   phone: string;
// // // //   state: string;
// // // // }

// // // // interface ColumnData {
// // // //   dataKey: keyof Data;
// // // //   label: string;
// // // //   numeric?: boolean;
// // // //   width?: number;
// // // // }

// // // // const chance = new Chance(42);

// // // // function createData(id: number): Data {
// // // //   return {
// // // //     id,
// // // //     firstName: chance.first(),
// // // //     lastName: chance.last(),
// // // //     age: chance.age(),
// // // //     phone: chance.phone(),
// // // //     state: chance.state({ full: true }),
// // // //   };
// // // // }

// // // // const columns: ColumnData[] = [
// // // //   {
// // // //     width: 100,
// // // //     label: 'First Name',
// // // //     dataKey: 'firstName',
// // // //   },
// // // //   {
// // // //     width: 100,
// // // //     label: 'Last Name',
// // // //     dataKey: 'lastName',
// // // //   },
// // // //   {
// // // //     width: 50,
// // // //     label: 'Age',
// // // //     dataKey: 'age',
// // // //     numeric: true,
// // // //   },
// // // //   {
// // // //     width: 110,
// // // //     label: 'State',
// // // //     dataKey: 'state',
// // // //   },
// // // //   {
// // // //     width: 130,
// // // //     label: 'Phone Number',
// // // //     dataKey: 'phone',
// // // //   },
// // // // ];

// // // // const rows: Data[] = Array.from({ length: 200 }, (_, index) => createData(index));

// // // // const VirtuosoTableComponents: TableComponents<Data> = {
// // // //   Scroller: React.forwardRef<HTMLDivElement>((props, ref) => (
// // // //     <TableContainer component={Paper} {...props} ref={ref} />
// // // //   )),
// // // //   Table: (props:any) => (
// // // //     <Table {...props} sx={{ borderCollapse: 'separate', tableLayout: 'fixed' }} />
// // // //   ),
// // // //   TableHead: React.forwardRef<HTMLTableSectionElement>((props, ref) => (
// // // //     <TableHead {...props} ref={ref} />
// // // //   )),
// // // //   TableRow,
// // // //   TableBody: React.forwardRef<HTMLTableSectionElement>((props, ref) => (
// // // //     <TableBody {...props} ref={ref} />
// // // //   )),
// // // // };


// // // // function fixedHeaderContent() {
// // // //   return (
// // // //     <TableRow>
// // // //       {columns.map((column) => (
// // // //         <TableCell
// // // //           key={column.dataKey}
// // // //           variant="head"
// // // //           align={column.numeric || false ? 'right' : 'left'}
// // // //           style={{ width: column.width }}
// // // //             sx={{
// // // //           backgroundColor: "#65A879",
// // // //           color: "#FFFFFF",
// // // //           fontWeight: "bold",
// // // //         }}
// // // //         >
// // // //           {column.label}
// // // //         </TableCell>
// // // //       ))}
// // // //     </TableRow>
// // // //   );
// // // // }

// // // // function rowContent(_index: number, row: Data) {
// // // //   return (
// // // //     <React.Fragment>
// // // //       {columns.map((column) => (
// // // //         <TableCell
// // // //           key={column.dataKey}
// // // //           component={column.dataKey === 'firstName' ? 'th' : 'td'}
// // // //           scope={column.dataKey === 'firstName' ? 'row' : undefined}
// // // //           align={column.numeric || false ? 'right' : 'left'}
// // // //         >
// // // //           {row[column.dataKey]}
// // // //         </TableCell>
// // // //       ))}
// // // //     </React.Fragment>
// // // //   );
// // // // }

// // // // export default function TaskTimesheet() {
// // // //   return (
// // // //     <div className="flex w-full min-w-0 min-h-0">
// // // //       <div className="flex w-full min-w-0 flex-col gap-4 p-6">

// // // //         <h1 className="text-2xl font-bold">
// // // //           Time Sheets
// // // //         </h1>

// // // //         <div className="w-full min-w-0">
// // // //           <Paper
// // // //             sx={{
// // // //               height: 600,
// // // //               width: "100%",
// // // //               overflow: "hidden",
// // // //             }}
// // // //           >
// // // //             <TableVirtuoso
// // // //               style={{ height: "100%" }}
// // // //               data={rows}
// // // //               components={VirtuosoTableComponents}
// // // //               fixedHeaderContent={fixedHeaderContent}
// // // //               itemContent={rowContent}
// // // //             />
// // // //           </Paper>
// // // //         </div>

// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }
// // //  "use client"
// // //  import React from"react";
// // // import { useState } from "react";
// // // import TextField from "@mui/material/TextField";
// // // import Select from "@mui/material/Select";
// // // import MenuItem from "@mui/material/MenuItem";
// // // import IconButton from "@mui/material/IconButton";
// // // import Button from "@mui/material/Button";
// // // import { Pencil, Check, X, Trash2, Plus } from "lucide-react";
// // // import Table from '@mui/material/Table';
// // // import TableBody from '@mui/material/TableBody';
// // // import TableCell from '@mui/material/TableCell';
// // // import TableContainer from '@mui/material/TableContainer';
// // // import TableHead from '@mui/material/TableHead';
// // // import TableRow from '@mui/material/TableRow';
// // // import Paper from '@mui/material/Paper';
// // // import { TableVirtuoso, TableComponents } from 'react-virtuoso';
// // // import Chance from 'chance';

// // // type Status = "Pending" | "Approved" | "Rejected";
// // // type PhoneType = "Work" | "Mobile" | "Home";

// // // interface Data {
// // //   id: number;
// // //   projectName: string;
// // //   taskName: string;
// // //   date: string;
// // //   loginTime: string;
// // //   logoutTime: string;
// // //   status: "Pending" | "Approved" | "Rejected";
// // // }

// // // const chance = new Chance(42);

// // // function fixedHeaderContent() {
// // //   return (
// // //     <TableRow>
// // //       {columns.map((column) => (
// // //         <TableCell
// // //           key={column.label}
// // //           style={{ width: column.width }}
// // //           sx={{
// // //             backgroundColor: "#65A879",
// // //             color: "#fff",
// // //             fontWeight: 600,
// // //           }}
// // //         >
// // //           {column.label}
// // //         </TableCell>
// // //       ))}
// // //     </TableRow>
// // //   );
// // // }

// // // // const rows: Data[] = Array.from({ length: 200 }, (_, index) => createData(index));

// // // const VirtuosoTableComponents: TableComponents<Data> = {
// // //   Scroller: React.forwardRef<HTMLDivElement>((props, ref) => (
// // //     <TableContainer component={Paper} {...props} ref={ref} />
// // //   )),
// // //   Table: (props:any) => (
// // //     <Table {...props} sx={{ borderCollapse: 'separate', tableLayout: 'fixed' }} />
// // //   ),
// // //   TableHead: React.forwardRef<HTMLTableSectionElement>((props, ref) => (
// // //     <TableHead {...props} ref={ref} />
// // //   )),
// // //   TableRow,
// // //   TableBody: React.forwardRef<HTMLTableSectionElement>((props, ref) => (
// // //     <TableBody {...props} ref={ref} />
// // //   )),
// // // };



// // // function createData(id: number): Data {
// // //   return {
// // //     id,
// // //     firstName: chance.first(),
// // //     lastName: chance.last(),
// // //     age: chance.age(),
// // //     phone: "Work",
// // //     state: chance.state({ full: true }),
// // //     status: "Pending",
// // //   };
// // // }

// // // const columns = [
// // //   { label: "Date", width: 150 },
// // //   { label: "Login Time", width: 80 },
// // //   { label: "Logout Time", width: 80 },
  
// // //   { label: "Project Name", width: 130 },
// // //   { label: "Task Name", width: 150 },
// // //   { label: "Status", width: 160 },
// // //   { label: "Actions", width: 150 },
// // // ];

// // // export default function TaskTimesheet() {
// // //   const [rows, setRows] = useState<Data[]>(() =>
// // //     Array.from({ length: 5 }, (_, i) => createData(i + 1))
// // //   );

// // //   const [editingId, setEditingId] = useState<number | null>(null);
// // //   const [draft, setDraft] = useState<Data | null>(null);
// // //   const [nextId, setNextId] = useState(201);

// // //   const states = [
// // //     "California",
// // //     "Texas",
// // //     "Florida",
// // //     "New York",
// // //   ];

// // //   // Start editing a row
// // //   const handleEdit = (row: Data) => {
// // //     setEditingId(row.id);
// // //     setDraft({ ...row });
// // //   };

// // //   // Save edited row
// // //   const handleSave = () => {
// // //     if (!draft) return;

// // //     if (!draft.firstName.trim() || !draft.lastName.trim()) {
// // //       alert("First and last name are required");
// // //       return;
// // //     }

// // //     setRows((prev) =>
// // //       prev.map((row) =>
// // //         row.id === draft.id ? draft : row
// // //       )
// // //     );

// // //     setEditingId(null);
// // //     setDraft(null);
// // //   };

// // //   // Cancel editing
// // //   const handleCancel = () => {
// // //     setEditingId(null);
// // //     setDraft(null);
// // //   };

// // //   // Delete row
// // //   const handleDelete = (id: number) => {
// // //     setRows((prev) =>
// // //       prev.filter((row) => row.id !== id)
// // //     );
// // //   };

// // //   // Update phone or status directly
// // //   const updateField = <K extends keyof Data>(
// // //     id: number,
// // //     field: K,
// // //     value: Data[K]
// // //   ) => {
// // //     setRows((prev) =>
// // //       prev.map((row) =>
// // //         row.id === id
// // //           ? { ...row, [field]: value }
// // //           : row
// // //       )
// // //     );
// // //   };

// // //   // Add new row
// // //   const handleAdd = () => {
// // //     const newRow: Data = {
// // //       id: nextId,
// // //       firstName: "",
// // //       lastName: "",
// // //       age: 18,
// // //       state: "California",
// // //       phone: "Work",
// // //       status: "Pending",
// // //     };

// // //     setRows((prev) => [newRow, ...prev]);
// // //     setNextId((prev) => prev + 1);

// // //     setEditingId(newRow.id);
// // //     setDraft(newRow);
// // //   };

// // //   // Render each table row
// // //   const rowContent = (_index: number, row: Data) => {
// // //     const isEditing = editingId === row.id;

// // //     return (
// // //       <>
// // //         {/* First Name */}
// // //         <TableCell>
// // //           {isEditing && draft ? (
// // //             <TextField
// // //               size="small"
// // //               value={draft.firstName}
// // //               onChange={(e) =>
// // //                 setDraft({
// // //                   ...draft,
// // //                   firstName: e.target.value,
// // //                 })
// // //               }
// // //             />
// // //           ) : (
// // //             row.firstName
// // //           )}
// // //         </TableCell>

// // //         {/* Last Name */}
// // //         {/* <TableCell>
// // //           {isEditing && draft ? (
// // //             <TextField
// // //               size="small"
// // //               value={draft.lastName}
// // //               onChange={(e) =>
// // //                 setDraft({
// // //                   ...draft,
// // //                   lastName: e.target.value,
// // //                 })
// // //               }
// // //             />
// // //           ) : (
// // //             row.lastName
// // //           )}
// // //         </TableCell> */}

// // //         <TableCell>{row.age}</TableCell>

// // //         {/* Age - Read Only */}
// // //        {/* <TableCell>
// // //   {isEditing && draft ? (
// // //     <TextField
// // //       size="small"
// // //       type="number"
// // //       value={draft.age}
// // //       onChange={(e) =>
// // //         setDraft({
// // //           ...draft,
// // //           age: Number(e.target.value),
// // //         })
// // //       }
// // //     />
// // //   ) : (
// // //     row.age
// // //   )}
// // // </TableCell> */}
// // // <TableCell>{row.age}</TableCell>

// // //         {/* State - Dropdown when editing */}
// // //         <TableCell>
// // //           {isEditing && draft ? (
// // //             <Select
// // //               size="small"
// // //               fullWidth
// // //               value={draft.state}
// // //               onChange={(e) =>
// // //                 setDraft({
// // //                   ...draft,
// // //                   state: e.target.value,
// // //                 })
// // //               }
// // //             >
// // //               {Array.from(new Set([...states, draft.state]))
// // //                 .map((state) => (
// // //                   <MenuItem key={state} value={state}>
// // //                     {state}
// // //                   </MenuItem>
// // //                 ))}
// // //             </Select>
// // //           ) : (
// // //             row.state
// // //           )}
// // //         </TableCell>

// // //         {/* Phone Dropdown */}
// // //         {/* <TableCell>
// // //           <Select
// // //             size="small"
// // //             fullWidth
// // //             disabled={editingId !== null}
// // //             value={row.phone}
// // //             onChange={(e) =>
// // //               updateField(
// // //                 row.id,
// // //                 "phone",
// // //                 e.target.value as PhoneType
// // //               )
// // //             }
// // //           >
// // //             {(["Work", "Mobile", "Home"] as const).map(
// // //               (phone) => (
// // //                 <MenuItem key={phone} value={phone}>
// // //                   {phone}
// // //                 </MenuItem>
// // //               )
// // //             )}
// // //           </Select>
// // //         </TableCell> */}
// // //         {/* <TableCell>{row.age}</TableCell> */}
// // //           <TableCell>
// // //   {isEditing && draft ? (
// // //     <TextField
// // //       size="small"
// // //       type="number"
// // //       value={draft.age}
// // //       onChange={(e) =>
// // //         setDraft({
// // //           ...draft,
// // //           age: Number(e.target.value),
// // //         })
// // //       }
// // //     />
// // //   ) : (
// // //     row.age
// // //   )}
// // // </TableCell>

// // //         {/* Status Dropdown */}
// // //         <TableCell>
// // //           <Select
// // //             size="small"
// // //             fullWidth
// // //             disabled={editingId !== null}
// // //             value={row.status}
// // //             onChange={(e) =>
// // //               updateField(
// // //                 row.id,
// // //                 "status",
// // //                 e.target.value as Status
// // //               )
// // //             }
// // //           >
// // //             {(["Pending", "Approved", "Rejected"] as const)
// // //               .map((status) => (
// // //                 <MenuItem key={status} value={status}>
// // //                   {status}
// // //                 </MenuItem>
// // //               ))}
// // //           </Select>
// // //         </TableCell>

// // //         {/* Actions */}
// // //         <TableCell>
// // //           {isEditing ? (
// // //             <div className="flex gap-1">
// // //               <IconButton
// // //                 color="success"
// // //                 onClick={handleSave}
// // //                 aria-label="Save"
// // //               >
// // //                 <Check size={18} />
// // //               </IconButton>

// // //               <IconButton
// // //                 onClick={handleCancel}
// // //                 aria-label="Cancel"
// // //               >
// // //                 <X size={18} />
// // //               </IconButton>
// // //             </div>
// // //           ) : (
// // //             <div className="flex gap-1">
// // //               <IconButton
// // //                 disabled={editingId !== null}
// // //                 onClick={() => handleEdit(row)}
// // //                 aria-label="Edit"
// // //               >
// // //                 <Pencil size={18} />
// // //               </IconButton>

// // //               <IconButton
// // //                 color="error"
// // //                 disabled={editingId !== null}
// // //                 onClick={() => handleDelete(row.id)}
// // //                 aria-label="Delete"
// // //               >
// // //                 <Trash2 size={18} />
// // //               </IconButton>
// // //             </div>
// // //           )}
// // //         </TableCell>
// // //       </>
// // //     );
// // //   };

// // //   return (
// // //     <div className="flex w-full min-w-0 flex-col gap-4 p-6">
// // //       <div className="flex items-center justify-between">
// // //         <h1 className="text-2xl font-bold">
// // //           Time Sheets
// // //         </h1>

// // //         <Button
// // //           variant="contained"
// // //           disabled={editingId !== null}
// // //           startIcon={<Plus size={18} />}
// // //           onClick={handleAdd}
// // //           sx={{
// // //             backgroundColor: "#65A879",
// // //           }}
// // //         >
// // //           Add Row
// // //         </Button>
// // //       </div>

// // //       <Paper sx={{ height: 600, width: "100%", minWidth: 0 }}>
// // //         <TableVirtuoso
// // //           style={{ height: "100%" }}
// // //           data={rows}
// // //           computeItemKey={(_index, row) => row.id}
// // //           components={VirtuosoTableComponents}
// // //           fixedHeaderContent={fixedHeaderContent}
// // //           itemContent={rowContent}
// // //         />
// // //       </Paper>
// // //     </div>
// // //   );
// // // }




// // "use client";

// // import React, { useState } from "react";

// // import Table from "@mui/material/Table";
// // import TableBody from "@mui/material/TableBody";
// // import TableCell from "@mui/material/TableCell";
// // import TableContainer from "@mui/material/TableContainer";
// // import TableHead from "@mui/material/TableHead";
// // import TableRow from "@mui/material/TableRow";
// // import Paper from "@mui/material/Paper";
// // import TextField from "@mui/material/TextField";
// // import Select from "@mui/material/Select";
// // import MenuItem from "@mui/material/MenuItem";
// // import IconButton from "@mui/material/IconButton";
// // import Button from "@mui/material/Button";
// // import Dialog from "@mui/material/Dialog";
// // import DialogTitle from "@mui/material/DialogTitle";
// // import DialogContent from "@mui/material/DialogContent";
// // import DialogActions from "@mui/material/DialogActions";
// // import Box from "@mui/material/Box";

// // import { TableVirtuoso } from "react-virtuoso";
// // import type { TableComponents } from "react-virtuoso";

// // import TablePagination from "@mui/material/TablePagination";
// // import { TimePicker } from "@mui/x-date-pickers/TimePicker";
// // import { DatePicker } from "@mui/x-date-pickers/DatePicker";
// // import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
// // import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
// // import dayjs from "dayjs";
// // import DialogPopup from "@/app/components/Dialog";
// // import useDialog from "@/app/hook/useDialog";

// // import {
// //   Pencil,
// //   Check,
// //   X,
// //   Trash2,
// //   Plus,
// // } from "lucide-react";


// // type Status = "Pending" | "Approved" | "Rejected";

// // interface Data {
// //   id: number;
// //   date: string;
// //   loginTime: string;
// //   logoutTime: string;
// //   projectName: string;
// //   taskName: string;
// //   status: Status;
// // }

// // interface ColumnData {
// //   key: string;
// //   label: string;
// //   width: number;
// // }


// // const columns: ColumnData[] = [
// //   { key: "date", label: "Date", width: 150 },
// //   { key: "loginTime", label: "Login Time", width: 130 },
// //   { key: "logoutTime", label: "Logout Time", width: 130 },
// //   { key: "projectName", label: "Project Name", width: 200 },
// //   { key: "taskName", label: "Task Name", width: 200 },
// //   { key: "status", label: "Status", width: 150 },
// //   { key: "actions", label: "Actions", width: 120 },
// // ];


// // const initialRows: Data[] = [
// //   {
// //     id: 1,
// //     date: "2026-11-20",
// //     loginTime: "09:00",
// //     logoutTime: "18:00",
// //     projectName: "HR Management",
// //     taskName: "Dashboard Development",
// //     status: "Pending",
// //   },
// //   {
// //     id: 2,
// //     date: "2026-11-19",
// //     loginTime: "09:30",
// //     logoutTime: "18:30",
// //     projectName: "DNS Management",
// //     taskName: "API Integration",
// //     status: "Approved",
// //   },
// // ];


// // const VirtuosoTableComponents: TableComponents<Data> = {
// //   Scroller: React.forwardRef<HTMLDivElement>(
// //     (props, ref) => (
// //       <TableContainer
// //         component={Paper}
// //         {...props}
// //         ref={ref}
// //          className="
// //           !bg-white
// //           dark:!bg-gray-800
// //            border border-gray-300
// //         "
// //       />
// //     )
// //   ),

// //   Table: (props) => (
// //     <Table
// //       {...props}
// //       sx={{
// //         borderCollapse: "separate",
// //         tableLayout: "fixed",
// //         minWidth: 1080,
       
// //       }}
// //        className="
// //       !bg-white
// //       dark:!bg-gray-800
// //       [&_tbody_.MuiTableCell-root]:!text-gray-900
// //       dark:[&_tbody_.MuiTableCell-root]:!text-gray-100
// //       dark:[&_tbody_.MuiTableCell-root]:!border-gray-700
// //     "
// //     />
// //   ),

// //   TableHead: React.forwardRef<HTMLTableSectionElement>(
// //     (props, ref) => (
// //       <TableHead {...props} ref={ref} />
// //     )
// //   ),



// //     TableRow: (props) => (
// //     <TableRow
// //       {...props}
// //       className="bg-white dark:bg-gray-800"
// //       sx={{
// //         "& .MuiTableCell-root": {
// //           borderBottom: "1px solid",
// //           borderColor: "divider",
// //         },
// //       }}
// //     />
// //   ),

// //   TableBody: React.forwardRef<HTMLTableSectionElement>(
// //     (props, ref) => (
// //       <TableBody {...props} ref={ref} />
// //     )
// //   ),
// // };


// // function fixedHeaderContent() {
// //   return (
// //     <TableRow>
// //       {columns.map((column) => (
// //         <TableCell
// //           key={column.key}
// //           variant="head"
// //           style={{ width: column.width }}
// //            className="
// //             !bg-[#65A879]
// //             dark:!bg-[#285C42]
// //             !text-white
// //           "
// //           // sx={{
// //           //   backgroundColor: "#65A879",
// //           //   color: "#FFFFFF",
// //           //   fontWeight: 600,
// //           // }}
// //         >
// //           {column.label}
// //         </TableCell>
// //       ))}
// //     </TableRow>
// //   );
// // }


// // export default function TaskTimesheet() {
// //   const [rows, setRows] = useState<Data[]>(initialRows);

// //   const {
// //     selectedId,
// //     openDialog,
// //     closeDialog,
// //   } = useDialog<number>();


// // //  const handleDelete = (id: number) => {
// // //   setRows((prev) =>
// // //     prev.filter((row) => row.id !== id)
// // //   );

// // //   closeDialog();
// // // };

// //   const [page, setPage] = useState(0);
// // const [rowsPerPage, setRowsPerPage] = useState(5);

// //   const [nextId, setNextId] = useState(3);

// //   const [editingId, setEditingId] = useState<number | null>(
// //     null
// //   );

// //   const [draft, setDraft] = useState<Data | null>(null);

// //   const [isNewRow, setIsNewRow] = useState(false);

  
// //   const [projects, setProjects] = useState<string[]>([
// //     "HR Management",
// //     "DNS Management",
// //   ]);


// //   const [showAddProject, setShowAddProject] =
// //     useState(false);

// //   const [newProject, setNewProject] = useState("");

  
// //   const handleChangePage = (
// //   event: React.MouseEvent<HTMLButtonElement> | null,
// //   newPage: number
// // ) => {
// //   setPage(newPage);
// // };

// // const handleChangeRowsPerPage = (
// //   event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
// // ) => {
// //   setRowsPerPage(parseInt(event.target.value, 10));
// //   setPage(0);
// // };

// // const safePage = Math.min(
// //   page,
// //   Math.max(0, Math.ceil(rows.length / rowsPerPage) - 1)
// // );

// // const paginatedRows = rows.slice(
// //   safePage * rowsPerPage,
// //   safePage * rowsPerPage + rowsPerPage
// // );


// //   const handleEdit = (row: Data) => {
// //     setEditingId(row.id);
// //     setDraft({ ...row });
// //     setIsNewRow(false);
// //   };

  
// //   const handleSave = () => {
// //     if (!draft) return;

// //     if (!draft.date) {
// //       alert("Please select a date");
// //       return;
// //     }

// //     if (!draft.projectName) {
// //       alert("Please select a project");
// //       return;
// //     }

// //     if (!draft.taskName.trim()) {
// //       alert("Please enter a task name");
// //       return;
// //     }

// //     if (!draft.loginTime || !draft.logoutTime) {
// //       alert("Please enter login and logout times");
// //       return;
// //     }

// //     if (draft.logoutTime <= draft.loginTime) {
// //       alert("Logout time must be after login time");
// //       return;
// //     }

// //     setRows((prev) =>
// //       prev.map((row) =>
// //         row.id === draft.id ? draft : row
// //       )
// //     );

// //     setEditingId(null);
// //     setDraft(null);
// //     setIsNewRow(false);
// //   };


// //   const handleCancel = () => {
// //     if (isNewRow && editingId !== null) {
// //       setRows((prev) =>
// //         prev.filter((row) => row.id !== editingId)
// //       );
// //     }

// //     setEditingId(null);
// //     setDraft(null);
// //     setIsNewRow(false);
// //   };


// //   const handleDelete = (id: number) => {
// //     setRows((prev) =>
// //       prev.filter((row) => row.id !== id)
// //     );

// //      closeDialog();
// //   };


// //   const handleAddRow = () => {
// //     const newRow: Data = {
// //       id: nextId,
// //       date: "",
// //       loginTime: "",
// //       logoutTime: "",
// //       projectName: "",
// //       taskName: "",
// //       status: "Pending",
// //     };

// //     setRows((prev) => [newRow, ...prev]);

// //     setNextId((prev) => prev + 1);
// //     setEditingId(newRow.id);
// //     setDraft(newRow);
// //     setIsNewRow(true);
// //   };


// //   const handleAddProject = () => {
// //     const name = newProject.trim();

// //     if (!name) {
// //       alert("Please enter a project name");
// //       return;
// //     }

// //     const existingProject = projects.find(
// //       (project) =>
// //         project.toLowerCase() === name.toLowerCase()
// //     );

// //     if (existingProject) {
// //       alert("Project already exists");
// //       return;
// //     }

    
// //     setProjects((prev) => [...prev, name]);

    
// //     if (draft) {
// //       setDraft((prev) =>
// //         prev ? { ...prev, projectName: name } : prev
// //       );
// //     }

// //     setNewProject("");
// //     setShowAddProject(false);
// //   };

  
// //   const updateDraft = <K extends keyof Data>(
// //     field: K,
// //     value: Data[K]
// //   ) => {
// //     setDraft((prev) =>
// //       prev ? { ...prev, [field]: value } : prev
// //     );
// //   };

  
// //   const rowContent = (_index: number, row: Data) => {
// //     const isEditing = editingId === row.id;

// //     return (
// //       <>
// //         {/* <TableCell>
// //           {isEditing && draft ? (
// //             <TextField
// //               type="date"
// //               size="small"
              
// //               fullWidth
// //               value={draft.date}
// //               onChange={(e) =>
// //                 updateDraft("date", e.target.value)
// //               }
// //                className="dark:text-gray-300 dark:bg-gray-300"
               
// //             />
// //           ) : (
// //             row.date
// //           )}
// //         </TableCell> */}

// // <TableCell>
// //   {isEditing && draft ? (
// //     <LocalizationProvider dateAdapter={AdapterDayjs}>
// //       <DatePicker
// //         value={draft.date ? dayjs(draft.date) : null}
// //         onChange={(newDate) =>
// //           updateDraft(
// //             "date",
// //             newDate ? newDate.format("YYYY-MM-DD") : ""
// //           )
// //         }
// //         slotProps={{
// //           textField: {
// //             size: "small",
// //             fullWidth: true,
// //           },
// //           day: {
// //             sx: {
// //               "&.Mui-selected": {
// //                 backgroundColor: "#16a34a",
// //                 color: "#ffffff",
// //               },
// //               "&.Mui-selected:hover": {
// //                 backgroundColor: "#16a34a",
// //               },
// //               "&.Mui-selected:focus": {
// //                 backgroundColor: "#16a34a",
// //               },
// //             },
// //           },
// //         }}
// //       />
// //     </LocalizationProvider>
// //   ) : (
// //     row.date
// //   )}
// // </TableCell>

       
// //         {/* <TableCell>
// //           {isEditing && draft ? (
// //             <TextField
// //               type="time"
// //               size="small"
// //               fullWidth
// //               value={draft.loginTime}
// //               onChange={(e) =>
// //                 updateDraft("loginTime", e.target.value)
// //               }
// //                className="dark:text-gray-300 dark:bg-gray-300"
// //             />
// //           ) : (
// //             row.loginTime
// //           )}
// //         </TableCell> */}
// // <TableCell>
// //   {isEditing && draft ? (
// //     <LocalizationProvider dateAdapter={AdapterDayjs}>
// //       <TimePicker
// //         ampm={true}
// //         format="HH:mm"
// //         value={
// //           draft.loginTime
// //             ? dayjs(`2000-01-01T${draft.loginTime}`)
// //             : null
// //         }
// //         onChange={(newValue) => {
// //           updateDraft(
// //             "loginTime",
// //             newValue && newValue.isValid()
// //               ? newValue.format("HH:mm")
// //               : ""
// //           );
// //         }}
// //         slotProps={{
// //           textField: {
// //             size: "small",
// //             fullWidth: true,
// //             sx: {
// //               backgroundColor: "#ffff",
// //               "& .MuiPickersInputBase-root": {
// //                 color: "#00000",
// //               },
// //             },
// //           },
// //           desktopPaper: {
// //             sx: {
// //               "& .MuiMenuItem-root.Mui-selected": {
// //                 backgroundColor: "#16a34a",
// //                 color: "#ffffff",
// //               },
// //               "& .MuiMenuItem-root.Mui-selected:hover": {
// //                 backgroundColor: "#15803d",
// //               },
// //             },
// //           },
// //         }}
// //       />
// //     </LocalizationProvider>
// //   ) : (
// //     row.loginTime
// //   )}
// // </TableCell>
       
// //         {/* <TableCell>
// //           {isEditing && draft ? (
// //             <TextField
// //               type="time"
// //               size="small"
// //               fullWidth
// //               value={draft.logoutTime}
// //               onChange={(e) =>
// //                 updateDraft("logoutTime", e.target.value)
// //               }
// //                className="dark:text-gray-300 dark:bg-gray-300"
// //             />
// //           ) : (
// //             row.logoutTime
// //           )}
// //         </TableCell> */}


// // <TableCell>
// //   {isEditing && draft ? (
// //     <LocalizationProvider dateAdapter={AdapterDayjs}>
// //       <TimePicker
// //         ampm={true}
// //         format="HH:mm"
// //         value={
// //           draft.logoutTime
// //             ? dayjs(`2000-01-01T${draft.logoutTime}`)
// //             : null
// //         }
// //         onChange={(newValue) => {
// //           updateDraft(
// //             "logoutTime",
// //             newValue && newValue.isValid()
// //               ? newValue.format("HH:mm")
// //               : ""
// //           );
// //         }}
// //         slotProps={{
// //           textField: {
// //             size: "small",
// //             fullWidth: true,
// //             sx: {
// //               backgroundColor: "#ffff",
// //               "& .MuiPickersInputBase-root": {
// //                 color: "#00000",
// //               },
// //             },
// //           },
// //           desktopPaper: {
// //             sx: {
// //               "& .MuiMenuItem-root.Mui-selected": {
// //                 backgroundColor: "#16a34a",
// //                 color: "#ffffff",
// //               },
// //               "& .MuiMenuItem-root.Mui-selected:hover": {
// //                 backgroundColor: "#15803d",
// //               },
// //             },
// //           },
// //         }}
// //       />
// //     </LocalizationProvider>
// //   ) : (
// //     row.loginTime
// //   )}
// // </TableCell>
       
// //         <TableCell>
// //           {isEditing && draft ? (
// //             <Box sx={{ display: "flex", gap: 1 }}>
// //               <Select
// //                 size="small"
// //                 fullWidth
// //                 displayEmpty
// //                 value={draft.projectName}
// //                 onChange={(e) =>
// //                   updateDraft(
// //                     "projectName",
// //                     e.target.value
// //                   )
// //                 }
// //                  className="dark:text-gray-300 dark:bg-gray-300"
// //               >
// //                 <MenuItem value="" disabled>
// //                   Select Project
// //                 </MenuItem>

// //                 {projects.map((project) => (
// //                   <MenuItem
// //                     key={project}
// //                     value={project}
// //                   >
// //                     {project}
// //                   </MenuItem>
// //                 ))}
// //               </Select>

// //               <IconButton
// //                 color="primary"
// //                 aria-label="Add project"
// //                 onClick={() => setShowAddProject(true)}
// //               >
// //                 <Plus size={18} />
// //               </IconButton>
// //             </Box>
// //           ) : (
// //             row.projectName || "-"
// //           )}
// //         </TableCell>

     
// //         <TableCell>
// //           {isEditing && draft ? (
// //             <TextField
// //               size="small"
// //               fullWidth
// //               placeholder="Enter task"
// //               value={draft.taskName}
// //               onChange={(e) =>
// //                 updateDraft(
// //                   "taskName",
// //                   e.target.value
// //                 )
// //               }
// //                className="dark:text-gray-300 dark:bg-gray-300"
// //             />
// //           ) : (
// //             row.taskName || "-"
// //           )}
// //         </TableCell>

// //         <TableCell>
// //           {isEditing && draft ? (
// //             <Select
// //               size="small"
// //               fullWidth
// //               value={draft.status}
// //               onChange={(e) =>
// //                 updateDraft(
// //                   "status",
// //                   e.target.value as Status
// //                 )
// //               }
// //               className="dark:text-gray-300 dark:bg-gray-300"
// //             >
// //               <MenuItem value="Pending">
// //                 Pending
// //               </MenuItem>
// //               <MenuItem value="Approved">
// //                 Approved
// //               </MenuItem>
// //               <MenuItem value="Rejected">
// //                 Rejected
// //               </MenuItem>
// //             </Select>
// //           ) : (
// //             row.status
// //           )}
// //         </TableCell>

    
// //         <TableCell>
// //           {isEditing ? (
// //             <Box sx={{ display: "flex" }}>
// //               <IconButton
// //                 color="success"
// //                 aria-label="Save row"
// //                 onClick={handleSave}
// //               >
// //                 <Check size={18} className="dark:text-gray-300"/>
// //               </IconButton>

// //               <IconButton
// //                 aria-label="Cancel editing"
// //                 onClick={handleCancel}
// //               >
// //                 <X size={18} className="dark:text-gray-300"/>
// //               </IconButton>
// //             </Box>
// //           ) : (
// //             <Box sx={{ display: "flex" }}>
// //               <IconButton
// //                 disabled={editingId !== null}
// //                 aria-label="Edit row"
// //                 onClick={() => handleEdit(row)}
// //               >
// //                 <Pencil size={18} className="dark:text-gray-300"/>
// //               </IconButton>

// //       <IconButton
// //   color="error"
// //   disabled={editingId !== null}
// //   aria-label="Delete row"
// //   onClick={() => openDialog(row.id)}
// // >
// //   <Trash2 size={18} />
// // </IconButton>
// //             </Box>
// //           )}
// //         </TableCell>
// //       </>
// //     );
// //   };


// //   return (
// //     <div className="flex w-full min-w-0 flex-col gap-4 p-6">
  
// //       <div className="flex items-center justify-between">
// //         <h1 className="text-2xl font-bold dark:text-gray-300">
// //           Time Sheets
// //         </h1>

// //         <Button
// //   variant="contained"
// //   size="small"
// //   startIcon={<Plus size={14} />}
// //   onClick={handleAddRow}
// //   disabled={editingId !== null}
// //   sx={(theme) => ({
// //     height: "30px",
// //     minWidth: "auto",
// //     width: "fit-content",

// //     padding: "4px 10px",
// //     fontSize: "12px",
// //     textTransform: "none",
// //     borderRadius: "6px",

// //     backgroundColor:
// //       theme.palette.mode === "dark"
// //         ? "#65A879"
// //         : "#65A879",

// //     color: "#ffffff",

// //     border:
// //       theme.palette.mode === "dark"
// //         ? "1px solid rgba(255,255,255,0.15)"
// //         : "1px solid transparent",

// //     boxShadow: "none",

// //     "&:hover": {
// //       backgroundColor:
// //         theme.palette.mode === "dark"
// //           ? "#374151"
// //           : "#4C8A60",

// //       boxShadow:
// //         theme.palette.mode === "dark"
// //           ? "0 0 8px rgba(101,168,121,0.4)"
// //           : "none",
// //     },

// //     "& .MuiButton-startIcon": {
// //       marginRight: "4px",
// //       marginLeft: "0px",
// //     },
// //   })}
// // >
// //   Add Row
// // </Button>
// //       </div>
// // {rows && rows.length === 0 ? (
// //   <div className="flex justify-center items-center min-h-[calc(100dvh-80px)]">
// //   <p className=" text-2xl font-bold">NO Data To Display</p>
// //   </div> 
// //   ) 
// //   :
// // (
// //   <div>


// //       {/* <Paper
// //         sx={{
// //           height: 565,
// //           width: "100%",
// //           minWidth: 0,
// //           overflow: "hidden",
// //         }}
// //          className="
// //     !bg-white
// //     dark:!bg-gray-800
// //     dark:!text-gray-100
// //   "
// //       >
// //         <TableVirtuoso
// //           style={{ height: "100%" }}
// //           data={rows}
// //           computeItemKey={(_index, row) => row.id}
// //           components={VirtuosoTableComponents}
// //           fixedHeaderContent={fixedHeaderContent}
// //           itemContent={rowContent}
// //         />
// //       </Paper> */}



// // <Paper
// //   sx={(theme) => ({
// //     height: 565,
// //     width: "100%",
// //     minWidth: 0,
// //     overflow: "hidden",
// //     display: "flex",
// //     flexDirection: "column",
// //     borderRadius: "8px",

// //     backgroundImage: "none",

// //     backgroundColor:
// //       theme.palette.mode === "dark"
// //         ? "rgba(51,65,85,0.2)"
// //         : "#ffffff",

// //     border: "1px solid",
// //     borderColor: "divider",

// //     transition: "box-shadow 0.2s ease-in-out",

// //     "&:hover": {
// //       boxShadow:
// //         theme.palette.mode === "dark"
// //           ? "0 0 8px rgba(101,168,121,0.9)"
// //           : "none",
// //     },

// //     // Table header
// //     "& .MuiTableHead-root .MuiTableCell-root": {
// //       backgroundColor:
// //         theme.palette.mode === "dark"
// //           ? "#0000"
// //           : "#f1f5f9",

// //       color: theme.palette.text.primary,
// //       fontWeight: 600,
// //       borderColor: "divider",
// //     },

// //     // Table body cells
// //     "& .MuiTableBody-root .MuiTableCell-root": {
// //       color: theme.palette.text.primary,
// //       backgroundColor: "transparent",
// //       borderColor: "divider",
// //     },

// //     // Row hover
// //     "& .MuiTableBody-root .MuiTableRow-root:hover": {
// //       backgroundColor:
// //         theme.palette.mode === "dark"
// //           ? "rgba(255,255,255,0.04)"
// //           : "#f8fafc",
// //     },
// //   })}
// // >
// //   <div className="min-h-0 flex-1">
// //     <TableVirtuoso
// //       style={{ height: "100%" }}
// //       data={paginatedRows}
// //       computeItemKey={(_index, row) => row.id}
// //       components={VirtuosoTableComponents}
// //       fixedHeaderContent={fixedHeaderContent}
// //       itemContent={rowContent}
// //     />
// //   </div>

// //   <TablePagination
// //     component="div"
// //     count={rows.length}
// //     page={safePage}
// //     onPageChange={handleChangePage}
// //     rowsPerPage={rowsPerPage}
// //     onRowsPerPageChange={handleChangeRowsPerPage}
// //     rowsPerPageOptions={[5, 10, 25]}
// //     sx={(theme) => ({
// //       borderTop: "1px solid",
// //       borderColor: "divider",
// //       flexShrink: 0,

// //       backgroundColor:
// //         theme.palette.mode === "dark"
// //           ? "rgba(51,65,85,0.2)"
// //           : "#ffffff",

// //       color: theme.palette.text.primary,

// //       "& .MuiTablePagination-selectIcon": {
// //         color: "inherit",
// //       },

// //       "& .MuiTablePagination-actions button:not(.Mui-disabled)": {
// //         color: "inherit",
// //       },
// //     })}
// //   />
// // </Paper>

// // <DialogPopup
// //   id={selectedId}
// //   title="Delete Timesheet"
// //   description="Are you sure you want to delete this timesheet?"
// //   confirmText="Delete"
// //   cancelText="Cancel"
// //   onConfirm={handleDelete}
// //   onClose={closeDialog}
// // />

      
// //       <Dialog
// //         open={showAddProject}
// //         onClose={() => {
// //           setShowAddProject(false);
// //           setNewProject("");
// //         }}
// //         fullWidth
// //         maxWidth="xs"
// //       >
// //         <DialogTitle>Add New Project</DialogTitle>

// //         <DialogContent>
// //           <TextField
// //             autoFocus
// //             fullWidth
// //             size="small"
// //             label="Project Name"
// //             placeholder="Enter project name"
// //             value={newProject}
// //             onChange={(e) =>
// //               setNewProject(e.target.value)
// //             }
// //             sx={{ mt: 1 }}
// //           />
// //         </DialogContent>

// //         <DialogActions>
// //           <Button
// //             onClick={() => {
// //               setShowAddProject(false);
// //               setNewProject("");
// //             }}
// //           >
// //             Cancel
// //           </Button>

// //           <Button
// //             variant="contained"
// //             onClick={handleAddProject}
// //             sx={{
// //               backgroundColor: "#65A879",
// //             }}
// //           >
// //             Save Project
// //           </Button>
// //         </DialogActions>
// //       </Dialog>
// //   </div>
// // )
// // }
   
// //     </div>
// //   );
// // }



// "use client";

// import React, { useState } from "react";
// import type { SxProps, Theme } from "@mui/material/styles";

// import Table from "@mui/material/Table";
// import TableBody from "@mui/material/TableBody";
// import TableCell from "@mui/material/TableCell";
// import TableContainer from "@mui/material/TableContainer";
// import TableHead from "@mui/material/TableHead";
// import TableRow from "@mui/material/TableRow";
// import Paper from "@mui/material/Paper";
// import TextField from "@mui/material/TextField";
// import Select from "@mui/material/Select";
// import MenuItem from "@mui/material/MenuItem";
// import IconButton from "@mui/material/IconButton";
// import Button from "@mui/material/Button";
// import Dialog from "@mui/material/Dialog";
// import DialogTitle from "@mui/material/DialogTitle";
// import DialogContent from "@mui/material/DialogContent";
// import DialogActions from "@mui/material/DialogActions";
// import Box from "@mui/material/Box";

// import { TableVirtuoso } from "react-virtuoso";
// import type { TableComponents } from "react-virtuoso";

// import TablePagination from "@mui/material/TablePagination";
// import { TimePicker } from "@mui/x-date-pickers/TimePicker";
// import { DatePicker } from "@mui/x-date-pickers/DatePicker";
// import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
// import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
// import dayjs from "dayjs";
// import DialogPopup from "@/app/components/Dialog";
// import useDialog from "@/app/hook/useDialog";

// import {
//   Pencil,
//   Check,
//   X,
//   Trash2,
//   Plus,
// } from "lucide-react";

// type Status = "Pending" | "Approved" | "Rejected";

// interface Data {
//   id: number;
//   date: string;
//   loginTime: string;
//   logoutTime: string;
//   projectName: string;
//   taskName: string;
//   status: Status;
// }

// interface ColumnData {
//   key: string;
//   label: string;
//   width: number;
// }

// const columns: ColumnData[] = [
//   { key: "date", label: "Date", width: 150 },
//   { key: "loginTime", label: "Login Time", width: 130 },
//   { key: "logoutTime", label: "Logout Time", width: 130 },
//   { key: "projectName", label: "Project Name", width: 200 },
//   { key: "taskName", label: "Task Name", width: 200 },
//   { key: "status", label: "Status", width: 150 },
//   { key: "actions", label: "Actions", width: 120 },
// ];

// const initialRows: Data[] = [
//   {
//     id: 1,
//     date: "2026-11-20",
//     loginTime: "09:00",
//     logoutTime: "18:00",
//     projectName: "HR Management",
//     taskName: "Dashboard Development",
//     status: "Pending",
//   },
//   {
//     id: 2,
//     date: "2026-11-19",
//     loginTime: "09:30",
//     logoutTime: "18:30",
//     projectName: "DNS Management",
//     taskName: "API Integration",
//     status: "Approved",
//   },
//   {
//     id: 3,
//     date: "2026-11-19",
//     loginTime: "09:30",
//     logoutTime: "18:30",
//     projectName: "DNS Management",
//     taskName: "API Integration",
//     status: "Approved",
//   },
//   {
//     id: 4,
//     date: "2026-11-19",
//     loginTime: "09:30",
//     logoutTime: "18:30",
//     projectName: "DNS Management",
//     taskName: "API Integration",
//     status: "Approved",
//   },
//   {
//     id: 5,
//     date: "2026-11-19",
//     loginTime: "09:30",
//     logoutTime: "18:30",
//     projectName: "DNS Management",
//     taskName: "API Integration",
//     status: "Approved",
//   },
//   {
//     id: 6,
//     date: "2026-11-19",
//     loginTime: "09:30",
//     logoutTime: "18:30",
//     projectName: "DNS Management",
//     taskName: "API Integration",
//     status: "Approved",
//   },
//   {
//     id: 7,
//     date: "2026-11-19",
//     loginTime: "09:30",
//     logoutTime: "18:30",
//     projectName: "DNS Management",
//     taskName: "API Integration",
//     status: "Approved",
//   },
//   {
//     id: 8,
//     date: "2026-11-19",
//     loginTime: "09:30",
//     logoutTime: "18:30",
//     projectName: "DNS Management",
//     taskName: "API Integration",
//     status: "Approved",
//   },
//   {
//     id: 9,
//     date: "2026-11-19",
//     loginTime: "09:30",
//     logoutTime: "18:30",
//     projectName: "DNS Management",
//     taskName: "API Integration",
//     status: "Approved",
//   },
//   {
//     id: 10,
//     date: "2026-11-19",
//     loginTime: "09:30",
//     logoutTime: "18:30",
//     projectName: "DNS Management",
//     taskName: "API Integration",
//     status: "Approved",
//   },
//   {
//     id: 11,
//     date: "2026-11-19",
//     loginTime: "09:30",
//     logoutTime: "18:30",
//     projectName: "DNS Management",
//     taskName: "API Integration",
//     status: "Approved",
//   },
//   {
//     id: 12,
//     date: "2026-11-19",
//     loginTime: "09:30",
//     logoutTime: "18:30",
//     projectName: "DNS Management",
//     taskName: "API Integration",
//     status: "Approved",
//   },
//   {
//     id: 13,
//     date: "2026-11-19",
//     loginTime: "09:30",
//     logoutTime: "18:30",
//     projectName: "DNS Management",
//     taskName: "API Integration",
//     status: "Approved",
//   },
//   {
//     id: 14,
//     date: "2026-11-19",
//     loginTime: "09:30",
//     logoutTime: "18:30",
//     projectName: "DNS Management",
//     taskName: "API Integration",
//     status: "Approved",
//   },
//   {
//     id: 15,
//     date: "2026-11-19",
//     loginTime: "09:30",
//     logoutTime: "18:30",
//     projectName: "DNS Management",
//     taskName: "API Integration",
//     status: "Approved",
//   },
// ];




// const inputSx = (theme: Theme) => ({
//   backgroundColor:
//     theme.palette.mode === "dark"
//       ? "rgba(51,65,85,0.2)"
//       : "#ffffff",

//   color: theme.palette.text.primary,

//   borderRadius: "6px",

//   "& .MuiInputBase-input": {
//     color: theme.palette.text.primary,
//     fontSize: "13px",
//   },

//   "& .MuiPickersInputBase-root": {
//     color: theme.palette.text.primary,
//     fontSize: "13px",
//   },

//   "& .MuiOutlinedInput-notchedOutline, & .MuiPickersOutlinedInput-notchedOutline": {
//     borderColor: theme.palette.divider,
//   },

//   "&:hover .MuiOutlinedInput-notchedOutline": {
//     borderColor: "#65A879",
//   },

//   "& .Mui-focused .MuiOutlinedInput-notchedOutline": {
//     borderColor: "#65A879",
//   },

//   "& .MuiSvgIcon-root": {
//     color: theme.palette.text.secondary,
//   },
// });

// const popupSx = (theme: Theme) => ({
//   backgroundColor:
//     theme.palette.mode === "dark"
//       ? "#1f2937"
//       : "#ffffff",

//   backgroundImage: "none",

//   color: theme.palette.text.primary,

//   border: "1px solid",

//   borderColor:
//     theme.palette.mode === "dark"
//       ? "rgba(255,255,255,0.15)"
//       : "#e5e7eb",

//   borderRadius: "8px",

//   boxShadow:
//     theme.palette.mode === "dark"
//       ? "0 0 8px rgba(101,168,121,0.2)"
//       : "0 4px 12px rgba(0,0,0,0.1)",
// });

// const VirtuosoTableComponents: TableComponents<Data> = {
//   Scroller: React.forwardRef<HTMLDivElement>((props, ref) => (
//     <TableContainer {...props} ref={ref} sx={{ backgroundColor: "transparent" }} />
//   )),
//   Table: (props) => (
//     <Table {...props} sx={{ borderCollapse: "separate", borderSpacing: 0, tableLayout: "fixed", minWidth: 1080, backgroundColor: "transparent" }} />
//   ),
//   TableHead: React.forwardRef<HTMLTableSectionElement>((props, ref) => (
//     <TableHead {...props} ref={ref} />
//   )),
//   TableRow,
//   TableBody: React.forwardRef<HTMLTableSectionElement>((props, ref) => (
//     <TableBody {...props} ref={ref} />
//   )),
// };

// // function fixedHeaderContent() {
// //   return (
// //     <TableRow>
// //       {columns.map((column) => (
// //         <TableCell key={column.key} variant="head" style={{ width: column.width }}
// //           sx={(theme) => ({
// //             backgroundColor: theme.palette.mode === "dark" ? "#285C42" : "#65A879",
// //             color: "#ffffff", fontWeight: 600, borderColor: theme.palette.divider,
// //           })}>
// //           {column.label}
// //         </TableCell>
// //       ))}
// //     </TableRow>
// //   );
// // }
// const fixedHeaderContent = () => {
//   return (
//     <TableRow>
//       {columns.map((column) => (
//         <TableCell
//           key={column.key}
//           sx={(theme) => ({
//             backgroundColor:
//               theme.palette.mode === "dark"
//                 ? "#1f2937"
//                 : "#65A879",

//             color: "#ffffff",
//             fontWeight: 600,
//             fontSize: "13px",
//             width: column.width,
//             padding: "12px 16px",
//             borderColor: theme.palette.divider,
//           })}
//         >
//           {column.label}
//         </TableCell>
//       ))}
//     </TableRow>
//   );
// };
// import type { MenuProps } from "@mui/material/Menu";

// const dropdownMenuProps: Partial<MenuProps> = {
//   slotProps: {
//     paper: {
//       sx: (theme) => ({
//         backgroundColor:
//           theme.palette.mode === "dark"
//             ? "#1f2937"
//             : "#ffffff",

//         backgroundImage: "none",
//         color: theme.palette.text.primary,

//         border: "1px solid",
//         borderColor: theme.palette.divider,
//         borderRadius: "8px",

//         "& .MuiMenuItem-root": {
//           fontSize: "13px",

//           "&:hover": {
//             backgroundColor:
//               theme.palette.mode === "dark"
//                 ? "#374151"
//                 : "#f3f4f6",
//           },

//           "&.Mui-selected": {
//             backgroundColor: "rgba(101,168,121,0.2)",
//           },

//           "&.Mui-selected:hover": {
//             backgroundColor: "rgba(101,168,121,0.3)",
//           },
//         },
//       }),
//     },
//   },
// };

// export default function TaskTimesheet() {
//   const [rows, setRows] = useState<Data[]>(initialRows);

//   const {
//     selectedId,
//     openDialog,
//     closeDialog,
//   } = useDialog<number>();

//   const [page, setPage] = useState(0);
// const [rowsPerPage, setRowsPerPage] = useState(5);

//   const [nextId, setNextId] = useState(initialRows.length);

//   const [editingId, setEditingId] = useState<number | null>(
//     null
//   );

//   const [draft, setDraft] = useState<Data | null>(null);

//   const [isNewRow, setIsNewRow] = useState(false);

//   const [projects, setProjects] = useState<string[]>([
//     "HR Management",
//     "DNS Management",
//   ]);

//   const [showAddProject, setShowAddProject] =
//     useState(false);

//   const [newProject, setNewProject] = useState("");

//   const handleChangePage = (
//   event: React.MouseEvent<HTMLButtonElement> | null,
//   newPage: number
// ) => {
//   setPage(newPage);
// };

// const handleChangeRowsPerPage = (
//   event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
// ) => {
//   setRowsPerPage(parseInt(event.target.value, 10));
//   setPage(0);
// };

// const safePage = Math.min(
//   page,
//   Math.max(0, Math.ceil(rows.length / rowsPerPage) - 1)
// );

// const paginatedRows = rows.slice(
//   safePage * rowsPerPage,
//   safePage * rowsPerPage + rowsPerPage
// );

//   const handleEdit = (row: Data) => {
//     setEditingId(row.id);
//     setDraft({ ...row });
//     setIsNewRow(false);
//   };

//   const handleSave = () => {
//     if (!draft) return;

//     if (!draft.date) {
//       alert("Please select a date");
//       return;
//     }

//     if (!draft.projectName) {
//       alert("Please select a project");
//       return;
//     }

//     if (!draft.taskName.trim()) {
//       alert("Please enter a task name");
//       return;
//     }

//     if (!draft.loginTime || !draft.logoutTime) {
//       alert("Please enter login and logout times");
//       return;
//     }

//     if (draft.logoutTime <= draft.loginTime) {
//       alert("Logout time must be after login time");
//       return;
//     }

//     setRows((prev) =>
//       prev.map((row) =>
//         row.id === draft.id ? draft : row
//       )
//     );

//     setEditingId(null);
//     setDraft(null);
//     setIsNewRow(false);
//   };

//   const handleCancel = () => {
//     if (isNewRow && editingId !== null) {
//       setRows((prev) =>
//         prev.filter((row) => row.id !== editingId)
//       );
//     }

//     setEditingId(null);
//     setDraft(null);
//     setIsNewRow(false);
//   };

//   const handleDelete = (id: number) => {
//     setRows((prev) =>
//       prev.filter((row) => row.id !== id)
//     );

//      closeDialog();
//   };

//   const handleAddRow = () => {
//     const newRow: Data = {
//       id: nextId,
//       date: "",
//       loginTime: "",
//       logoutTime: "",
//       projectName: "",
//       taskName: "",
//       status: "Pending",
//     };

//     setRows((prev) => [newRow, ...prev]);
//     setPage(0);

//     setNextId((prev) => prev + 1);
//     setEditingId(newRow.id);
//     setDraft(newRow);
//     setIsNewRow(true);
//   };

//   const handleAddProject = () => {
//     const name = newProject.trim();

//     if (!name) {
//       alert("Please enter a project name");
//       return;
//     }

//     const existingProject = projects.find(
//       (project) =>
//         project.toLowerCase() === name.toLowerCase()
//     );

//     if (existingProject) {
//       alert("Project already exists");
//       return;
//     }

//     setProjects((prev) => [...prev, name]);

//     if (draft) {
//       setDraft((prev) =>
//         prev ? { ...prev, projectName: name } : prev
//       );
//     }

//     setNewProject("");
//     setShowAddProject(false);
//   };

//   const updateDraft = <K extends keyof Data>(
//     field: K,
//     value: Data[K]
//   ) => {
//     setDraft((prev) =>
//       prev ? { ...prev, [field]: value } : prev
//     );
//   };

//   const rowContent = (_index: number, row: Data) => {
//     const isEditing = editingId === row.id;

//     return (
//       <>

// <TableCell>
//   {isEditing && draft ? (
//     <LocalizationProvider dateAdapter={AdapterDayjs}>
//       <DatePicker
//         value={draft.date ? dayjs(draft.date) : null}
//         onChange={(newDate) =>
//           updateDraft(
//             "date",
//             newDate && newDate.isValid() ? newDate.format("YYYY-MM-DD") : ""
//           )
//         }
//         slotProps={{
//           textField: {
//             size: "small",
//             fullWidth: true,
//             sx: inputSx,
//           },
//           desktopPaper: { sx: popupSx },
//           mobilePaper: { sx: popupSx },
//           day: {
//             sx: {
//               "&.Mui-selected": {
//                 backgroundColor: "#16a34a",
//                 color: "#ffffff",
//               },
//               "&.Mui-selected:hover": {
//                 backgroundColor: "#16a34a",
//               },
//               "&.Mui-selected:focus": {
//                 backgroundColor: "#16a34a",
//               },
//             },
//           },
//         }}
//       />
//     </LocalizationProvider>
//   ) : (
//     row.date
//   )}
// </TableCell>

// <TableCell>
//   {isEditing && draft ? (
//     <LocalizationProvider dateAdapter={AdapterDayjs}>
//       <TimePicker
//         ampm={false}
//         format="HH:mm"
//         value={
//           draft.loginTime
//             ? dayjs(`2000-01-01T${draft.loginTime}`)
//             : null
//         }
//         onChange={(newValue) => {
//           updateDraft(
//             "loginTime",
//             newValue && newValue.isValid()
//               ? newValue.format("HH:mm")
//               : ""
//           );
//         }}
//         slotProps={{
//           textField: {
//             size: "small",
//             fullWidth: true,
//             sx: inputSx,
//           },
//           desktopPaper: { sx: popupSx },
//           mobilePaper: { sx: popupSx },
//         }}
//       />
//     </LocalizationProvider>
//   ) : (
//     row.loginTime
//   )}
// </TableCell>

// <TableCell>
//   {isEditing && draft ? (
//     <LocalizationProvider dateAdapter={AdapterDayjs}>
//       <TimePicker
//         ampm={false}
//         format="HH:mm"
//         value={
//           draft.logoutTime
//             ? dayjs(`2000-01-01T${draft.logoutTime}`)
//             : null
//         }
//         onChange={(newValue) => {
//           updateDraft(
//             "logoutTime",
//             newValue && newValue.isValid()
//               ? newValue.format("HH:mm")
//               : ""
//           );
//         }}
//         slotProps={{
//           textField: {
//             size: "small",
//             fullWidth: true,
//             sx: inputSx,
//           },
//           desktopPaper: { sx: popupSx },
//           mobilePaper: { sx: popupSx },
//         }}
//       />
//     </LocalizationProvider>
//   ) : (
//     row.logoutTime
//   )}
// </TableCell>
       
//        <TableCell>
//   {isEditing && draft ? (
//     <Box sx={{ display: "flex", gap: 1 }}>
//       <Select
//         size="small"
//         fullWidth
//         displayEmpty
//         value={draft.projectName}
//         onChange={(e) =>
//           updateDraft("projectName", e.target.value)
//         }
//         sx={inputSx}
//         MenuProps={dropdownMenuProps}
//       >
//         <MenuItem value="" disabled>
//           Select Project
//         </MenuItem>

//         {projects.map((project) => (
//           <MenuItem key={project} value={project}>
//             {project}
//           </MenuItem>
//         ))}
//       </Select>

//       <IconButton
//         color="primary"
//         aria-label="Add project"
//         onClick={() => setShowAddProject(true)}
//       >
//         <Plus size={18} />
//       </IconButton>
//     </Box>
//   ) : (
//     row.projectName || "-"
//   )}
// </TableCell>

//         <TableCell>
//           {isEditing && draft ? (
//             <TextField
//               size="small"
//               fullWidth
//               placeholder="Enter task"
//               value={draft.taskName}
//               onChange={(e) =>
//                 updateDraft(
//                   "taskName",
//                   e.target.value
//                 )
//               }
//                sx={inputSx}
//             />
//           ) : (
//             row.taskName || "-"
//           )}
//         </TableCell>

//         <TableCell>
//   {isEditing && draft ? (
//     <Select
//       size="small"
//       fullWidth
//       value={draft.status}
//       onChange={(e) =>
//         updateDraft("status", e.target.value as Status)
//       }
//       sx={inputSx}
//       MenuProps={dropdownMenuProps}
//     >
//       <MenuItem value="Pending">
//         Pending
//       </MenuItem>

//       <MenuItem value="Approved">
//         Approved
//       </MenuItem>

//       <MenuItem value="Rejected">
//         Rejected
//       </MenuItem>
//     </Select>
//   ) : (
//     row.status
//   )}
// </TableCell>

//         <TableCell>
//           {isEditing ? (
//             <Box sx={{ display: "flex" }}>
//               <IconButton
//                 color="success"
//                 aria-label="Save row"
//                 onClick={handleSave}
//               >
//                 <Check size={18}/>
//               </IconButton>

//               <IconButton
//                 aria-label="Cancel editing"
//                 onClick={handleCancel}
//               >
//                 <X size={18}/>
//               </IconButton>
//             </Box>
//           ) : (
//             <Box sx={{ display: "flex" }}>
//               <IconButton
//                 disabled={editingId !== null}
//                 aria-label="Edit row"
//                 onClick={() => handleEdit(row)}
//               >
//                 <Pencil size={18}/>
//               </IconButton>

//       <IconButton
//   color="error"
//   disabled={editingId !== null}
//   aria-label="Delete row"
//   onClick={() => openDialog(row.id)}
// >
//   <Trash2 size={18} />
// </IconButton>
//             </Box>
//           )}
//         </TableCell>
//       </>
//     );
//   };

//   return (
//     <div className="flex w-full min-w-0 flex-col gap-4 p-6">
  
//       <div className="flex items-center justify-between">
//         <h1 className="text-2xl font-bold dark:text-gray-100">
//           Time Sheets
//         </h1>

//         <Button
//   variant="contained"
//   size="small"
//   startIcon={<Plus size={14} />}
//   onClick={handleAddRow}
//   disabled={editingId !== null}
//   sx={(theme) => ({
//     height: "30px",
//     minWidth: "auto",
//     width: "fit-content",

//     padding: "4px 10px",
//     fontSize: "12px",
//     textTransform: "none",
//     borderRadius: "6px",

//     backgroundColor: "#65A879",

//     color: "#ffffff",

//     border:
//       theme.palette.mode === "dark"
//         ? "1px solid rgba(255,255,255,0.15)"
//         : "1px solid transparent",

//     boxShadow: "none",

//     "&:hover": {
//       backgroundColor:
//         theme.palette.mode === "dark"
//           ? "#374151"
//           : "#4C8A60",

//       boxShadow:
//         theme.palette.mode === "dark"
//           ? "0 0 8px rgba(101,168,121,0.4)"
//           : "none",
//     },

//     "& .MuiButton-startIcon": {
//       marginRight: "4px",
//       marginLeft: "0px",
//     },
//   })}
// >
//   Add Row
// </Button>
//       </div>
// {rows.length === 0 ? (
//   <div className="flex justify-center items-center min-h-[calc(100dvh-80px)]">
//   <p className="text-2xl font-bold dark:text-gray-100">NO Data To Display</p>
//   </div> 
//   ) 
//   :
// (
//   <div>

// <Paper
//   sx={(theme) => ({
//         height: {
//       xs: 350,
//       sm: 400,
//       md: 500,
//       lg: 565,
//       xl: 650,
//     },
//     width: "100%",
//     minWidth: 0,
//     overflow: "hidden",
//     display: "flex",
//     flexDirection: "column",
//     borderRadius: "8px",

//     backgroundImage: "none",

//     backgroundColor:
//       theme.palette.mode === "dark"
//         ? "rgba(51,65,85,0.2)"
//         : "#ffffff",

//     border: "1px solid",
//     borderColor: "divider",

//     transition: "box-shadow 0.2s ease-in-out",

//     "&:hover": {
//       boxShadow:
//         theme.palette.mode === "dark"
//           ? "0 0 8px rgba(101,168,121,0.4)"
//           : "none",
//     },

//     "& .MuiTableBody-root .MuiTableCell-root": {
//       color: theme.palette.text.primary,
//       backgroundColor: "transparent",
//       borderColor: "divider",
//     },

//     "& .MuiTableBody-root .MuiTableRow-root:hover": {
//       backgroundColor:
//         theme.palette.mode === "dark"
//           ? "rgba(255,255,255,0.04)"
//           : "#f8fafc",
//     },
//   })}
// >
//   <div className="min-h-0 flex-1">
//     <TableVirtuoso
//       style={{ height: "100%" }}
//       data={paginatedRows}
//       computeItemKey={(_index, row) => row.id}
//       components={VirtuosoTableComponents}
//       fixedHeaderContent={fixedHeaderContent}
//       itemContent={rowContent}
//     />
//   </div>

//   <TablePagination
//     component="div"
//     count={rows.length}
//     page={safePage}
//     onPageChange={handleChangePage}
//     rowsPerPage={rowsPerPage}
//     onRowsPerPageChange={handleChangeRowsPerPage}
//     rowsPerPageOptions={[5, 10, 25]}
//     sx={(theme) => ({
//       borderTop: "1px solid",
//       borderColor: "divider",
//       flexShrink: 0,

//       backgroundColor:
//         theme.palette.mode === "dark"
//           ? "rgba(51,65,85,0.2)"
//           : "#ffffff",

//       color: theme.palette.text.primary,

//       "& .MuiTablePagination-selectIcon": {
//         color: "inherit",
//       },

//       "& .MuiTablePagination-actions button:not(.Mui-disabled)": {
//         color: "inherit",
//       },
//     })}
//   />
// </Paper>

// <DialogPopup
//   id={selectedId}
//   title="Delete Timesheet"
//   description="Are you sure you want to delete this timesheet?"
//   confirmText="Delete"
//   cancelText="Cancel"
//   onConfirm={handleDelete}
//   onClose={closeDialog}
// />

//       <Dialog
//   open={showAddProject}
//   onClose={() => {
//     setShowAddProject(false);
//     setNewProject("");
//   }}
//   fullWidth
//   maxWidth="xs"
//   slotProps={{
//     paper: {
//       sx: popupSx,
//     },
//   }}
// >
//   <DialogTitle
//     sx={{
//       fontSize: "18px",
//       fontWeight: 600,
//       color: "text.primary",
//     }}
//   >
//     Add New Project
//   </DialogTitle>

//   <DialogContent>
//     <TextField
//       autoFocus
//       fullWidth
//       size="small"
//       label="Project Name"
//       placeholder="Enter project name"
//       value={newProject}
//       onChange={(e) =>
//         setNewProject(e.target.value)
//       }
//       sx={[inputSx, { mt: 1 }]}
//     />
//   </DialogContent>

//   <DialogActions sx={{ padding: "12px 24px" }}>
//     <Button
//       size="small"
//       onClick={() => {
//         setShowAddProject(false);
//         setNewProject("");
//       }}
//       sx={{
//         textTransform: "none",
//         color: "text.secondary",
//       }}
//     >
//       Cancel
//     </Button>

//     <Button
//       size="small"
//       variant="contained"
//       onClick={handleAddProject}
//       sx={{
//         backgroundColor: "#65A879",
//         color: "#ffffff",
//         textTransform: "none",
//         boxShadow: "none",

//         "&:hover": {
//           backgroundColor: "#4C8A60",
//           boxShadow: "none",
//         },
//       }}
//     >
//       Save Project
//     </Button>
//   </DialogActions>
// </Dialog>
//   </div>
// )
// }
   
//     </div>
//   );
// }

"use client"
import React from 'react'
import { Suspense, use, useState, type SetStateAction } from "react";
import { useSession } from "next-auth/react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { canReviewTimesheets, getTimesheetRole } from "@/lib/auth/timesheetRoles";
import { useLoggableProjects } from "@/app/hook/useLoggableProjects";
import { useProjects } from "@/app/hook/useProjects";
import LogTimeDialog from "@/app/components/projectManagement/LogTimeDialog";
import type { WeeklyInitialization } from "@/app/components/projectManagement/CreateWeeklyTimesheet";
import { RevisionRequestsView, TeamApprovalsView, TimeLogsView } from "@/app/components/timesheet/TimesheetActivityViews";
import { getTimesheetActivity, saveTimesheetActivity, type ActivityAction } from "@/app/services/timesheetActivity";
import { formatTimesheetReviewer, isTimesheetLocked, type ActivitySaveResult, type TimesheetActivity } from "@/app/type/timesheetActivity";
import { getEntryHours } from "@/app/utils/dailyTaskUtils";
import ConfirmDialog from "@/app/components/common/ConfirmDialog";
import { Clock8, FilePlusCorner, ListChecks, Plus, ShieldCheck, UserRoundCheck, Clock,
  BriefcaseBusiness,
  UsersRound,
  CircleCheck,
  CircleExclamationPoint, } from "lucide-react";
  import type { KpiCard } from "../../components/DashboardKpiCards";
import WeekSelector from '../../components/timesheet/WeekSelector';
import DashboardKpiCards from '../../components/DashboardKpiCards';
import WeeklyAllocationMatrix from "@/app/components/timesheet/WeeklyAllocationMatrix";

import DailyTaskSheet from "@/app/components/timesheet/DailyTaskSheet";

import type {
  Project,
  TimesheetRow,
  WeeklyTimesheetData,
} from "@/app/type/timesheetTypes";

import {
  getWeekStart,
  getDateKey,
  getRowTotal,
  getWeeklyTotal,
  addDays,
} from "@/app/utils/timesheetUtils";

import type {
  DailyTaskEntry,
} from "@/app/type/dailyTaskTypes";

function getTimesheetProject(projects: Project[], projectId: string) {
  return projects.find(project => project.id === projectId || project.code === projectId);
}

function normalizeTimesheetProjectId(projects: Project[], projectId: string) {
  return getTimesheetProject(projects, projectId)?.id ?? projectId;
}

function normalizeTimesheetTaskId(projects: Project[], projectId: string, taskId: string) {
  const project = getTimesheetProject(projects, projectId);
  const task = project?.tasks.find(item => item.id === taskId || item.code === taskId);
  if (task) return task.id;
  return !taskId && project?.tasks.length === 1 ? project.tasks[0].id : taskId;
}

function syncDailyTaskHoursToRows(
  rows: TimesheetRow[],
  previousEntries: DailyTaskEntry[],
  currentEntries: DailyTaskEntry[],
  weekStart: string,
  projects: Project[],
): TimesheetRow[] {
  const groups = new Map<string, {
    projectId: string;
    taskId: string;
    dayIndex: number;
    previousHours: number;
    currentHours: number;
    previousEntries: DailyTaskEntry[];
    currentEntries: DailyTaskEntry[];
  }>();
  const dates = Array.from({ length: 7 }, (_, index) =>
    getDateKey(addDays(new Date(`${weekStart}T00:00:00`), index)),
  );

  const addEntries = (entries: DailyTaskEntry[], source: "previous" | "current") => {
    for (const entry of entries) {
      const dayIndex = dates.indexOf(entry.date);
      if (dayIndex < 0 || !entry.projectId) continue;
      const projectId = normalizeTimesheetProjectId(projects, entry.projectId);
      const taskId = normalizeTimesheetTaskId(projects, projectId, entry.taskId);
      const key = JSON.stringify([projectId, taskId, dayIndex]);
      const group = groups.get(key) ?? {
        projectId,
        taskId,
        dayIndex,
        previousHours: 0,
        currentHours: 0,
        previousEntries: [],
        currentEntries: [],
      };
      const hours = getEntryHours(entry);
      if (source === "previous") {
        group.previousHours += hours;
        group.previousEntries.push(entry);
      }
      else {
        group.currentHours += hours;
        group.currentEntries.push(entry);
      }
      groups.set(key, group);
    }
  };

  addEntries(previousEntries, "previous");
  addEntries(currentEntries, "current");

  const nextRows = rows.map(row => ({
    ...row,
    hours: Array.from({ length: 7 }, (_, index) => row.hours[index] ?? 0),
  }));

  for (const group of groups.values()) {
    let rowIndex = nextRows.findIndex(row =>
      normalizeTimesheetProjectId(projects, row.projectId) === group.projectId &&
      normalizeTimesheetTaskId(projects, row.projectId, row.taskId) === group.taskId,
    );
    const created = rowIndex < 0 && group.currentEntries.length > 0;
    if (rowIndex < 0 && !created) continue;

    if (group.currentEntries.length === 0 && group.previousEntries.length > 0) {
      const hasRemainingDailyEntries = currentEntries.some(entry =>
        normalizeTimesheetProjectId(projects, entry.projectId) === group.projectId &&
        normalizeTimesheetTaskId(projects, entry.projectId, entry.taskId) === group.taskId,
      );
      const row = rowIndex >= 0 ? nextRows[rowIndex] : undefined;
      if (!hasRemainingDailyEntries && row?.id.startsWith("daily-entry:")) {
        nextRows.splice(rowIndex, 1);
        continue;
      }
    }

    if (created) {
      const entry = group.currentEntries[group.currentEntries.length - 1];
      nextRows.push({
        id: `daily-entry:${group.projectId}:${group.taskId || "general"}`,
        projectId: group.projectId,
        taskId: group.taskId,
        description: entry.description,
        status: entry.status,
        mode: entry.mode,
        billable: entry.billable,
        hours: Array(7).fill(0),
      });
      rowIndex = nextRows.length - 1;
    }

    const dailyHoursChanged = Math.abs(group.currentHours - group.previousHours) > 0.001;
    if (created || dailyHoursChanged) {
      nextRows[rowIndex].hours[group.dayIndex] = group.currentHours;
    }

    const currentIds = new Set(group.currentEntries.map(entry => entry.id));
    const changedEntry = [...group.currentEntries].reverse().find(entry => {
      const previous = group.previousEntries.find(candidate => candidate.id === entry.id);
      return !previous || previous.description !== entry.description ||
        previous.status !== entry.status || previous.mode !== entry.mode ||
        previous.billable !== entry.billable;
    });
    const removedEntry = group.previousEntries.some(entry => !currentIds.has(entry.id));
    const metadataEntry = changedEntry ?? (removedEntry ? group.currentEntries[group.currentEntries.length - 1] : undefined);
    if (created || metadataEntry) {
      const entry = metadataEntry ?? group.currentEntries[group.currentEntries.length - 1];
      if (entry) {
        nextRows[rowIndex] = {
          ...nextRows[rowIndex],
          projectId: group.projectId,
          taskId: group.taskId,
          description: entry.description,
          status: entry.status,
          mode: entry.mode,
          billable: entry.billable,
        };
      }
    }
  }

  return nextRows;
}

function minutesToTime(minutes: number) {
  const safeMinutes = Math.max(0, Math.min(1439, minutes));
  const hours = Math.floor(safeMinutes / 60);
  const remainder = safeMinutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
}

function timeRangeForHours(entry: DailyTaskEntry | undefined, hours: number) {
  const durationMinutes = Math.max(1, Math.min(1439, Math.round(hours * 60)));
  const [rawHours, rawMinutes] = (entry?.login ?? "09:00").split(":").map(Number);
  const currentStart = rawHours * 60 + rawMinutes;
  const startMinutes = Number.isFinite(currentStart)
    ? Math.max(0, Math.min(currentStart, 1439 - durationMinutes))
    : Math.min(9 * 60, 1439 - durationMinutes);

  return {
    login: minutesToTime(startMinutes),
    logout: minutesToTime(startMinutes + durationMinutes),
  };
}

function syncWeeklyRowsToDailyEntries(
  previousEntries: DailyTaskEntry[],
  previousRows: TimesheetRow[],
  currentRows: TimesheetRow[],
  weekStart: string,
  projects: Project[],
): DailyTaskEntry[] {
  let nextEntries = [...previousEntries];
  const weekDates = Array.from({ length: 7 }, (_, index) =>
    getDateKey(addDays(new Date(`${weekStart}T00:00:00`), index)),
  );
  const sameAssignment = (entry: DailyTaskEntry, row: TimesheetRow) =>
    normalizeTimesheetProjectId(projects, entry.projectId) ===
      normalizeTimesheetProjectId(projects, row.projectId) &&
    normalizeTimesheetTaskId(projects, entry.projectId, entry.taskId) ===
      normalizeTimesheetTaskId(projects, row.projectId, row.taskId);
  const makeEntry = (row: TimesheetRow, date: string): DailyTaskEntry => {
    const project = getTimesheetProject(projects, row.projectId);
    return {
      id: crypto.randomUUID(),
      date,
      projectId: normalizeTimesheetProjectId(projects, row.projectId),
      taskId: normalizeTimesheetTaskId(projects, row.projectId, row.taskId),
      description: row.description,
      assignedBy: project?.lead ?? "",
      status: row.status,
      mode: row.mode,
      billable: row.billable,
      login: "",
      logout: "",
    };
  };

  // Deleting a matrix row also removes its daily-sheet entries for this week.
  const currentRowIds = new Set(currentRows.map(row => row.id));
  for (const removedRow of previousRows.filter(row => !currentRowIds.has(row.id))) {
    nextEntries = nextEntries.filter(entry =>
      entry.date < weekStart || entry.date > weekDates[6] || !sameAssignment(entry, removedRow),
    );
  }

  for (const row of currentRows) {
    const previousRow = previousRows.find(item => item.id === row.id);
    const assignmentChanged = Boolean(previousRow) && (
      normalizeTimesheetProjectId(projects, previousRow!.projectId) !==
        normalizeTimesheetProjectId(projects, row.projectId) ||
      normalizeTimesheetTaskId(projects, previousRow!.projectId, previousRow!.taskId) !==
        normalizeTimesheetTaskId(projects, row.projectId, row.taskId)
    );
    const metadataChanged = Boolean(previousRow) && (
      previousRow!.description !== row.description ||
      previousRow!.status !== row.status ||
      previousRow!.mode !== row.mode ||
      previousRow!.billable !== row.billable ||
      assignmentChanged
    );
    const priorAssignment = previousRow;
    const matchesRow = (entry: DailyTaskEntry) =>
      sameAssignment(entry, row) || Boolean(priorAssignment && sameAssignment(entry, priorAssignment));

    // Propagate row-level values to every matching day. If the project or task
    // changed in the matrix, move those entries to the new assignment too.
    nextEntries = nextEntries.map(entry => {
      if (entry.date < weekStart || entry.date > weekDates[6] || !matchesRow(entry)) return entry;
      const projectChanged = Boolean(priorAssignment) &&
        normalizeTimesheetProjectId(projects, entry.projectId) !==
          normalizeTimesheetProjectId(projects, row.projectId);
      const project = getTimesheetProject(projects, row.projectId);
      return {
        ...entry,
        projectId: normalizeTimesheetProjectId(projects, row.projectId),
        taskId: normalizeTimesheetTaskId(projects, row.projectId, row.taskId),
        description: row.description,
        status: row.status,
        mode: row.mode,
        billable: row.billable,
        ...(projectChanged ? { assignedBy: project?.lead ?? entry.assignedBy } : {}),
      };
    });

    for (let dayIndex = 0; dayIndex < 7; dayIndex += 1) {
      const date = weekDates[dayIndex];
      const requestedHours = row.hours[dayIndex] ?? 0;
      const priorHours = previousRow?.hours[dayIndex] ?? 0;
      const hoursChanged = previousRow
        ? Math.abs(requestedHours - priorHours) > 0.001
        : requestedHours > 0;
      const matchingIndexes = nextEntries.flatMap((entry, index) =>
        entry.date === date && sameAssignment(entry, row) ? [index] : [],
      );
      const missingLoggedCell = metadataChanged && requestedHours > 0 && matchingIndexes.length === 0;
      if (!hoursChanged && !missingLoggedCell) continue;

      if (requestedHours <= 0) {
        if (!hoursChanged) continue;
        const matchingIds = new Set(matchingIndexes.map(index => nextEntries[index].id));
        nextEntries = nextEntries.filter(entry => !matchingIds.has(entry.id));
        continue;
      }

      if (!matchingIndexes.length) {
        const entry = makeEntry(row, date);
        nextEntries.push({ ...entry, ...timeRangeForHours(entry, requestedHours) });
        continue;
      }
      if (!hoursChanged) continue;

      const durations = matchingIndexes.map(index =>
        Math.round(getEntryHours(nextEntries[index]) * 60),
      );
      const oldTotal = durations.reduce((total, value) => total + value, 0);
      let remainingMinutes = Math.max(matchingIndexes.length, Math.min(1439, Math.round(requestedHours * 60)));
      const allocations = durations.map((duration, index) => {
        if (index === durations.length - 1) return remainingMinutes;
        const remainingEntries = durations.length - index - 1;
        const proportional = oldTotal > 0
          ? Math.round(requestedHours * 60 * duration / oldTotal)
          : index === 0 ? Math.round(requestedHours * 60) : 0;
        const allocated = Math.max(1, Math.min(remainingMinutes - remainingEntries, proportional));
        remainingMinutes -= allocated;
        return allocated;
      });
      nextEntries = nextEntries.map((entry, index) => {
        const matchingIndex = matchingIndexes.indexOf(index);
        if (matchingIndex < 0) return entry;
        return { ...entry, ...timeRangeForHours(entry, allocations[matchingIndex]) };
      });
    }

  }

  return nextEntries;
}


function TaskTimesheet({ requestedDate }: { requestedDate: Date | null }) {
  const { data: session } = useSession();
  const reviewAllowed = Boolean(session?.user?.role && canReviewTimesheets(session.user.role));
  const role = getTimesheetRole(session?.user?.role);
  const { data: portfolio = [] } = useProjects();
  const { data: loggableProjects = [], isPending: loadingProjects, isError: projectError } = useLoggableProjects();
  const projects = loggableProjects.map((project, index) => {
    const defaultAssignee = project.assignable_by.find(person => person.id === project.default_assigned_by_id)
      ?? project.assignable_by[0];
    return {
      id: project.id,
      code: project.project_code,
      name: project.name,
      client: project.client_name ?? "No client",
      lead: defaultAssignee?.full_name ?? "",
      leadId: defaultAssignee?.id ?? project.default_assigned_by_id,
      status: project.status.toLowerCase().split("_").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" "),
      remainingHours: project.hours_left,
      color: `var(--color-timesheet-project-${index % 6 + 1})`,
      billable: project.is_billable,
      billingModelName: project.billing_model_name,
      billableLocked: project.billable_locked,
      taskLinkageRequired: project.enforce_task_linkage,
      allowWeekendLogging: project.allow_weekend_logging,
      defaultAssignedById: project.default_assigned_by_id,
      assignableBy: project.assignable_by.map(person => ({
        id: person.id,
        fullName: person.full_name,
        jobTitle: person.job_title,
      })),
      assignees: [...new Set(project.assignable_by.map(person => person.full_name))],
      tasks: project.tasks.map(task => ({
        id: task.id,
        name: task.title,
        code: task.code,
        billable: task.is_billable,
      })),
    };
  });
  const [dialog, setDialog] = useState<"log" | "weekly" | null>(null);
  const [copyRequest, setCopyRequest] = useState<{ type: "week" } | { type: "day"; date: string } | null>(null);
  const [reviewerNote, setReviewerNote] = useState("");
  const [noteAttached, setNoteAttached] = useState(false);
  const [selectedWeek, setSelectedWeek] = useState<Date>(
    () => getWeekStart(requestedDate ?? new Date())
  );
  const selectedWeekStart = getWeekStart(selectedWeek);
  const selectedWeekKey = getDateKey(selectedWeekStart);
  const activityKey = ["timesheet-activity", session?.user?.id, selectedWeekKey] as const;
  const activity = useQuery({
    queryKey: activityKey,
    queryFn: () => getTimesheetActivity(selectedWeekKey),
    enabled: Boolean(session?.user?.id),
    retry: false,
    refetchOnMount: "always",
    refetchOnWindowFocus: "always",
    refetchInterval: query =>
      query.state.data?.ownSubmissions.some(sheet => sheet.status === "Pending") ? 10_000 : false,
  });
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: saveTimesheetActivity,
    onSuccess: (_result, action) => {
      if ((action.action === "saveDraft" || action.action === "submit") && action.draft) {
        const saved = action.draft;
        queryClient.setQueryData<TimesheetActivity>(activityKey, data => data && ({
          ...data,
          drafts: [...data.drafts.filter(entry => entry.week !== saved.week), saved],
        }));
        setWeeklyEdits(previous => {
          const next = { ...previous };
          delete next[saved.week];
          return next;
        });
        setDailyEdits(previous => {
          const next = { ...previous };
          delete next[saved.week];
          return next;
        });
      }
      if (action.action === "submit") {
        setReviewerNote("");
        setNoteAttached(false);
      }
      if (action.action === "attachNote") setNoteAttached(true);
      // The backend wrote the copied rows / entries; drop local edits for that
      // week so the refetched data is shown instead of the stale copy.
      if (action.action === "copyLastWeek") {
        setWeeklyEdits(previous => {
          const next = { ...previous };
          delete next[action.week];
          return next;
        });
      }
      if (action.action === "copyDay") {
        // Daily and weekly edits mirror each other, so drop both for that week.
        const copiedWeek = getDateKey(getWeekStart(new Date(`${action.date}T00:00:00`)));
        const withoutCopiedWeek = <T,>(edits: Record<string, T>) => {
          const next = { ...edits };
          delete next[copiedWeek];
          return next;
        };
        setDailyEdits(withoutCopiedWeek);
        setWeeklyEdits(withoutCopiedWeek);
      }
      return queryClient.invalidateQueries({ queryKey: ["timesheet-activity"] });
    },
  });
  const deleteLogs = useMutation({
    // The backend deletes one entry per request. Keep going after a failure so one
    // rejected log does not block the rest.
    mutationFn: async (ids: string[]) => {
      const deleted = new Set<string>();
      let error = "";
      for (const id of ids) {
        try {
          await saveTimesheetActivity({ action: "delete", id });
          deleted.add(id);
        } catch (reason) {
          error = reason instanceof Error ? reason.message : "Could not delete the time log.";
        }
      }
      return { deleted, total: ids.length, error };
    },
    onSuccess: ({ deleted, total, error }) => {
      // Also drop the logs from unsaved daily edits so the next save cannot recreate them.
      setDailyEdits(previous => Object.fromEntries(
        Object.entries(previous).map(([week, entries]) => [week, entries.filter(entry => !deleted.has(entry.id))]),
      ));
      if (error) toast.error(total === 1 ? error : `Deleted ${deleted.size} of ${total} time logs.`, total === 1 ? undefined : { description: error });
      else toast.success(total === 1 ? "Time log deleted." : `${total} time logs deleted.`);
      return queryClient.invalidateQueries({ queryKey: ["timesheet-activity"] });
    },
  });
  const manageActivity = (action: ActivityAction, message: string) => mutation.mutate(action, {
    onSuccess: () => action.action === "saveDraft" ? toast.warning(message) : toast.success(message),
    onError: (error) => toast.error(error.message),
  });
  const revisionRequestCount = activity.data?.ownSubmissions.filter(sheet => sheet.status === "Changes Requested").length ?? 0;
  const pendingApprovals = activity.data?.approvalTotal ??
    activity.data?.approvals.filter(approval => approval.status === "Pending").length ?? 0;

  function openDialog(tab: "log" | "weekly") {
    if (!projects.length) {
      toast.error(projectError ? "Could not load projects." : loadingProjects ? "Projects are still loading." : "There are no projects available for time entry.");
      return;
    }
    setDialog(tab);
  }



const [dailyEdits, setDailyEdits] = useState<Record<string, DailyTaskEntry[]>>({});
  const [type,setType] = useState<"timesheet"|"revisions"|"teamapprovals"|"timelog">("timesheet")
  const [taskSheet, setTaskSheet] = useState<"weeklymatrix" | "daily">(requestedDate ? "daily" : "weeklymatrix");

const [weeklyEdits, setWeeklyEdits] = useState<WeeklyTimesheetData>({});

const [selectedDay, setSelectedDay] = useState(() => requestedDate ? (requestedDate.getDay() + 6) % 7 : 0);

const weekKey = selectedWeekKey;
const weekEnd = getDateKey(addDays(selectedWeekStart, 6));
const selectedEntryDate = getDateKey(addDays(selectedWeekStart, selectedDay));
const submissions = activity.data?.ownSubmissions ?? [];
const submission = submissions.find(sheet => sheet.week === weekKey);
const isRevisionRequested = submission?.status === "Changes Requested";
const reviewer = submission && formatTimesheetReviewer(submission);
const lockedWeeks = new Set(submissions.filter(sheet => isTimesheetLocked(sheet.status)).map(sheet => sheet.week));
const weekLocked = lockedWeeks.has(weekKey);
const editingDisabled = weekLocked || activity.isPending || activity.isError || mutation.isPending || deleteLogs.isPending;
const savedRows: WeeklyTimesheetData = {};
const savedEntries: Record<string, DailyTaskEntry[]> = {};
for (const draft of activity.data?.drafts ?? []) {
  savedRows[draft.week] = draft.rows;
  savedEntries[draft.week] = draft.entries;
}
const weeklyData = { ...savedRows, ...weeklyEdits };
const dailyByWeek = { ...savedEntries, ...dailyEdits };
for (const week of lockedWeeks) {
  weeklyData[week] = savedRows[week] ?? [];
  dailyByWeek[week] = savedEntries[week] ?? [];
}
const weekDailyEntries = dailyByWeek[weekKey] ?? [];
const currentRows = (weeklyData[weekKey] ?? []).filter(row => {
  const projectIsAvailable = Boolean(getTimesheetProject(projects, row.projectId));
  const rowProjectId = normalizeTimesheetProjectId(projects, row.projectId);
  const rowTaskId = normalizeTimesheetTaskId(projects, row.projectId, row.taskId);
  const hasMatchingDailyEntry = weekDailyEntries.some(entry =>
    normalizeTimesheetProjectId(projects, entry.projectId) === rowProjectId &&
    normalizeTimesheetTaskId(projects, entry.projectId, entry.taskId) === rowTaskId,
  );

  // Keep logged backend hours, but don't seed the matrix with stale empty rows
  // whose project no longer exists in the available project list.
  return projectIsAvailable || getRowTotal(row) > 0 || hasMatchingDailyEntry;
});
const dailyTasks = Object.values(dailyByWeek).flat();
const draft = { week: weekKey, rows: currentRows, entries: dailyByWeek[weekKey] ?? [] };

function updateWeeklyRows(update: (rows: TimesheetRow[]) => TimesheetRow[]) {
  if (editingDisabled) return;
  const previousRows = weeklyEdits[weekKey] ?? currentRows;
  const nextRows = update(previousRows);
  const previousWeekEntries = dailyByWeek[weekKey] ?? [];
  const nextEntries = syncWeeklyRowsToDailyEntries(
    previousWeekEntries,
    previousRows,
    nextRows,
    weekKey,
    projects,
  );

  setWeeklyEdits(previous => ({ ...previous, [weekKey]: nextRows }));
  setDailyEdits(previous => ({ ...previous, [weekKey]: nextEntries }));
}

function updateDailyTasks(update: SetStateAction<DailyTaskEntry[]>) {
  if (editingDisabled) return;
  const previousEntries = Object.values(dailyByWeek).flat();
  const entries = typeof update === "function" ? update(previousEntries) : update;
  const weekEntries = entries.filter(entry => entry.date >= weekKey && entry.date <= weekEnd);
  setDailyEdits(previous => ({ ...previous, [weekKey]: weekEntries }));
  setWeeklyEdits(previous => ({
    ...previous,
    [weekKey]: syncDailyTaskHoursToRows(
      previous[weekKey] ?? currentRows,
      previousEntries.filter(entry => entry.date >= weekKey && entry.date <= weekEnd),
      weekEntries,
      weekKey,
      projects,
    ),
  }));
}

function handleTimeEntrySaved(result: ActivitySaveResult) {
  const entry = result.dailyEntry;
  if (!entry) return;

  const entryDate = new Date(`${entry.date}T00:00:00`);
  const entryWeek = getDateKey(getWeekStart(entryDate));
  const entryDay = (entryDate.getDay() + 6) % 7;

  // The log dialog allows choosing a date outside the currently open week.
  // Switch to that week so the saved entry is visible immediately after the
  // activity query refreshes.
  if (entryWeek !== weekKey) {
    setSelectedWeek(getWeekStart(entryDate));
    setSelectedDay(entryDay);
    setTaskSheet("daily");
    setType("timesheet");
    return;
  }

  // The entry is already saved and the activity query refreshes right after this.
  // Only merge it when this week has unsaved edits, which would hide the refreshed data.
  if (!dailyEdits[entryWeek] && !weeklyEdits[entryWeek]) return;

  const previousEntries = dailyByWeek[entryWeek] ?? [];
  const nextEntries = [
    ...previousEntries.filter(previous => previous.id !== entry.id),
    entry,
  ];
  const previousRows = weeklyEdits[entryWeek] ?? currentRows;

  setDailyEdits(previous => ({ ...previous, [entryWeek]: nextEntries }));
  setWeeklyEdits(previous => ({
    ...previous,
    [entryWeek]: syncDailyTaskHoursToRows(
      previous[entryWeek] ?? previousRows,
      previousEntries,
      nextEntries,
      entryWeek,
      projects,
    ),
  }));
}

async function openNewWeek({ date, mode, note }: WeeklyInitialization) {
  const weekStart = getWeekStart(date);
  const key = getDateKey(weekStart);
  const alreadyExists = lockedWeeks.has(key) || Object.hasOwn(weeklyData, key) || Object.hasOwn(weeklyEdits, key);
  if (!alreadyExists) {
    const source = mode === "auto" ? "AUTO_POPULATE" : mode === "copy" ? "COPY_PREVIOUS" : "BLANK";
    await saveTimesheetActivity({
      action: "createWeek",
      week: key,
      source,
      ...(note.trim() ? { note: note.trim() } : {}),
    });
    await queryClient.invalidateQueries({ queryKey: ["timesheet-activity"] });
    setWeeklyEdits(previous => {
      const next = { ...previous };
      delete next[key];
      return next;
    });
    setDailyEdits(previous => {
      const next = { ...previous };
      delete next[key];
      return next;
    });
  }
  setSelectedWeek(weekStart);
  setTaskSheet("weeklymatrix");
  setType("timesheet");
  toast.success(alreadyExists
    ? `Opened the existing timesheet for the week of ${weekStart.toLocaleDateString("en-IN")}.`
    : `Created timesheet for the week of ${weekStart.toLocaleDateString("en-IN")}.`);
}

const statusCounts = [
  {
    label: "In Progress",
    color: "text-emerald-600",
    count: currentRows.filter(
      (row) => row.status === "In Progress"
    ).length,
  },
  {
    label: "In Review",
    color: "text-amber-600",
    count: currentRows.filter(
      (row) => row.status === "In Review"
    ).length,
  },
  {
    label: "Blocked",
    color: "text-red-600",
    count: currentRows.filter(
      (row) => row.status === "Blocked"
    ).length,
  },
  {
    label: "Completed",
    color: "text-green-700",
    count: currentRows.filter(
      (row) => row.status === "Completed"
    ).length,
  },
];

const hasUnsavedEdits = Boolean(weeklyEdits[weekKey] || dailyEdits[weekKey]);

function handleCopyLastWeek() {
  if (editingDisabled) return;
  if (hasUnsavedEdits || currentRows.length > 0) setCopyRequest({ type: "week" });
  else copyLastWeek();
}

function copyLastWeek() {
  // POST /timesheets/{id}/copy-last-week (or create the week from COPY_PREVIOUS).
  mutation.mutate({ action: "copyLastWeek", week: weekKey }, {
    onSuccess: result => result.warnings?.length
      ? toast.warning("Copied last week with some cells skipped.", { description: result.warnings.join(" ") })
      : toast.success("Copied last week's rows and hours."),
    onError: error => toast.error(error.message),
  });
}

function handleCopyPreviousDay(date: string) {
  if (!editingDisabled) setCopyRequest({ type: "day", date });
}

const formatCopyDay = (date: string) => new Date(`${date}T00:00:00`)
  .toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });

function describeCopyRequest() {
  const discard = hasUnsavedEdits ? " Unsaved changes to this week will be discarded." : "";
  if (copyRequest?.type !== "day") {
    return `Last week's rows and hours will be added to this week.${discard || " Rows this week already has are kept."}`;
  }
  const existing = weekDailyEntries.filter(entry => entry.date === copyRequest.date).length;
  const duplicates = existing
    ? ` This day already has ${existing} ${existing === 1 ? "entry" : "entries"}; the copies will be added to ${existing === 1 ? "it" : "them"}.`
    : "";
  return `Entries from the last logged day (up to 7 days back) will be added to ${formatCopyDay(copyRequest.date)}.${duplicates}${discard}`;
}

function copyPreviousDay(date: string) {
  // POST /time-entries/copy-day: repeats the latest earlier day (within 7 days) that has entries.
  mutation.mutate({ action: "copyDay", date }, {
    onSuccess: result => {
      const copied = result.copied ?? 0;
      const source = result.copiedFrom ? formatCopyDay(result.copiedFrom) : "the previous day";
      const message = copied > 0
        ? `Copied ${copied} ${copied === 1 ? "entry" : "entries"} from ${source}.`
        : `No entries were copied from ${source}.`;
      if (!copied || result.warnings?.length) toast.warning(message, { description: result.warnings?.join(" ") });
      else toast.success(message);
    },
    onError: error => toast.error(error.message),
  });
}

// const weeklyTarget = 40;

// const billableHours = 32;

// const internalHours = 8;

// const totalHours = billableHours + internalHours;

// const remainingHours = Math.max(
//   0,
//   weeklyTarget - totalHours
// );

// const weeklyProgress =
//   weeklyTarget > 0
//     ? (totalHours / weeklyTarget) * 100
//     : 0;

// const billablePercentage =
//   totalHours > 0
//     ? (billableHours / totalHours) * 100
//     : 0;

// const internalPercentage =
//   totalHours > 0
//     ? (internalHours / totalHours) * 100
//     : 0;


// Weekly KPI calculations

const weeklyTarget = 40;

// Total hours for the selected week
const matrixHours = getWeeklyTotal(currentRows);
const activityHours = (activity.data?.logs ?? []).filter(log => log.date >= weekKey && log.date <= weekEnd);
const entryHours = draft.entries.map(entry => ({ billable: entry.billable, hours: getEntryHours(entry) }));
const fallbackHours = entryHours.some(entry => entry.hours > 0) ? entryHours : activityHours;
const totalHours = weekLocked && submission
  ? submission.projects.reduce((total, project) => total + project.hours, 0)
  : matrixHours || fallbackHours.reduce((total, entry) => total + entry.hours, 0);

// Calculate billable hours
const billableHours = weekLocked && submission
  ? submission.projects.reduce((total, project) => total + project.billable, 0)
  : matrixHours > 0
    ? currentRows.reduce((total, row) => total + (row.billable ? getRowTotal(row) : 0), 0)
    : fallbackHours.reduce((total, entry) => total + (entry.billable ? entry.hours : 0), 0);

// Calculate internal hours
const internalHours = Math.max(0, totalHours - billableHours);

// Remaining weekly hours
const remainingHours = Math.max(
  0,
  weeklyTarget - totalHours
);

// Weekly completion percentage
const weeklyProgress =
  weeklyTarget > 0
    ? (totalHours / weeklyTarget) * 100
    : 0;

// Billable percentage
const billablePercentage =
  totalHours > 0
    ? (billableHours / totalHours) * 100
    : 0;

// Internal percentage
const internalPercentage =
  totalHours > 0
    ? (internalHours / totalHours) * 100
    : 0;

function handleUpdateRow(
  id: string,
  changes: Partial<TimesheetRow>
) {

  updateWeeklyRows(rows => rows.map(
      (row) =>
        row.id === id
          ? { ...row, ...changes }
          : row
    ));

}
function handleAddRow() {

  const defaultProject = projects.find(project => project.billable) ?? projects[0];
  if (!defaultProject) return;

  const newRow: TimesheetRow = {
    id: crypto.randomUUID(),
    projectId: defaultProject.id,
    taskId: defaultProject.tasks[0]?.id ?? "",
    description: "",
    status: "In Progress",
    mode: "Remote",
    billable: defaultProject.billable ?? false,
    hours: [0, 0, 0, 0, 0, 0, 0],
  };

  updateWeeklyRows(rows => [...rows, newRow]);

}
function handleDeleteRow(id: string) {

  updateWeeklyRows(rows => rows.filter(row => row.id !== id));

}

function handleSelectDay(dayIndex: number) {

  setSelectedDay(dayIndex);

  setTaskSheet("daily");

}
    const timesheetKpiData: KpiCard[] = [
  {
    id: 1,
    title: "Weekly Target",
    value: totalHours.toFixed(1),
    unit: `/ ${weeklyTarget.toFixed(1)}h`,
    icon: Clock,
    type: "progress",
    target: weeklyTarget,
    progress: weeklyProgress,
    footerLabel: "Weekly Hours Completed",
    footerValue: `${weeklyProgress.toFixed(0)}%`,
  },
  {
    id: 2,
    title: "Billable Focus",
    value: billableHours.toFixed(1),
    unit: "h",
    icon: BriefcaseBusiness,
    subtitle: `${billablePercentage.toFixed(0)}% of total`,
    type: "summary",
    footerLabel: "Client accounts & billable sprint deliverables",
  },
  {
    id: 3,
    title: "Internal & Ops",
    value: internalHours.toFixed(1),
    unit: "h",
    icon: UsersRound,
    subtitle: `${internalPercentage.toFixed(0)}% share`,
    type: "summary",
    footerLabel: "Staff mentoring, guilds & operational reviews",
  },
 {
  id: 4,
  title: "Cycle Remaining",
  value: remainingHours.toFixed(1),
  unit: "h",
  icon: CircleCheck,

  type: "circular",

  target: weeklyTarget,
  progress: weeklyProgress,

  footerLabel:
    remainingHours === 0
      ? `Full ${weeklyTarget}h allocation met`
      : `${remainingHours.toFixed(1)}h remaining this week`,

  footerValue: `${totalHours}/${weeklyTarget}`,
},
];

  const buttonClass = `
  flex shrink-0
  items-center justify-center
  gap-1
  border border-secondary
  min-h-11 px-3 py-2
  text-sm rounded-md
  whitespace-nowrap
  bg-white dark:bg-slate-900
  hover:bg-secondary/30
  cursor-pointer
  disabled:cursor-not-allowed disabled:opacity-50
  transition-colors
`;



  return (
    <div className="flex w-full min-w-0 flex-col gap-4 px-3 sm:gap-6 sm:px-4">
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 pt-4">
      <div role="group" aria-label="Timesheet views" className="flex min-w-0 flex-wrap items-center gap-1 rounded-xl border border-secondary/10 bg-white p-1.5 dark:border-white/10 dark:bg-slate-900">
        {([
          { value: "timesheet", label: "My Timesheet", icon: Clock8 },
          { value: "revisions", label: "Revision Requests", icon: CircleExclamationPoint },
          ...(reviewAllowed ? [{ value: "teamapprovals" as const, label: "Team Approvals", icon: ShieldCheck }] : []),
          { value: "timelog", label: "Time Logs", icon: ListChecks },
        ] as const).map(({ value, label, icon: Icon }) => (
          <button
            key={value}
            type="button"
            aria-pressed={type === value}
            onClick={() => {
              if (value === type) return;
              setType(value);
              if (value === "teamapprovals" || value === "revisions") void activity.refetch();
            }}
            className={`inline-flex min-h-11 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${type === value ? "bg-secondary/12 text-secondary dark:text-green-300" : "text-foreground hover:bg-secondary/8"}`}
          >
            <Icon size={16} className="shrink-0" aria-hidden />
            {label}
            {value === "revisions" && activity.data && <span className={`font-mono text-xs ${revisionRequestCount > 0 ? "rounded-full bg-red-600 px-1.5 text-white" : "text-gray-500 dark:text-gray-400"}`}>{revisionRequestCount}</span>}
            {value === "teamapprovals" && pendingApprovals > 0 && <span className="grid min-w-5 place-items-center rounded-full bg-secondary px-1.5 text-xs text-white">{pendingApprovals}</span>}
            {value === "timelog" && activity.data && <span className="font-mono text-xs text-gray-500 dark:text-gray-400">{activity.data.logTotal ?? activity.data.logs.length}</span>}
          </button>
        ))}
      </div>
      <div className="flex min-w-0 flex-wrap gap-2">
      <button type="button" onClick={() => openDialog("weekly")} className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-secondary/40 bg-white px-4 py-2 text-sm font-medium whitespace-nowrap text-secondary transition-colors hover:bg-secondary/8 dark:bg-slate-900 dark:text-green-300"><FilePlusCorner size={18} className="shrink-0" aria-hidden />Create Weekly Sheet</button>
      <button type="button" onClick={() => openDialog("log")} className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-secondary bg-secondary px-4 py-2 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-green-800"><Plus size={18} className="shrink-0" aria-hidden />Log Time Entry</button>
      </div>
      </div>

      {type === "timelog" && <>
        <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-white p-3 dark:bg-slate-900">
          <WeekSelector
            selectedWeek={selectedWeekStart}
            onWeekChange={date => setSelectedWeek(getWeekStart(date))}
          />
          <span className="text-sm text-gray-600 dark:text-gray-300">
            Time logs for {selectedWeekStart.toLocaleDateString("en-IN", { dateStyle: "medium" })}
            {" - "}
            {addDays(selectedWeekStart, 6).toLocaleDateString("en-IN", { dateStyle: "medium" })}
          </span>
        </div>
        <TimeLogsView logs={activity.data?.logs ?? []} projects={projects} onLog={() => openDialog("log")} onDelete={deleteLogs.mutate} busy={mutation.isPending || deleteLogs.isPending} lockedWeeks={lockedWeeks} />
      </>}
      {type === "revisions" && <RevisionRequestsView submissions={activity.data?.ownSubmissions ?? []} onOpenWeek={week => {
        setSelectedWeek(getWeekStart(new Date(`${week}T00:00:00`)));
        setTaskSheet("weeklymatrix");
        setType("timesheet");
      }} />}
      {type === "teamapprovals" && reviewAllowed && <TeamApprovalsView role={role} approvals={activity.data?.approvals ?? []} approvalEntries={activity.data?.approvalEntries ?? []} approvalEntryUnavailable={activity.data?.approvalEntryUnavailable ?? []} approvalMatrices={activity.data?.approvalMatrices ?? []} projects={portfolio} onAction={manageActivity} busy={mutation.isPending} />}
      {activity.isError && <p role="alert" className="rounded-lg border border-red-200 px-4 py-3 text-sm text-red-700">{activity.error.message} <button type="button" className="underline" onClick={() => void activity.refetch()}>Retry</button></p>}
      <ConfirmDialog
        open={copyRequest !== null}
        onOpenChange={open => { if (!open) setCopyRequest(null); }}
        title={copyRequest?.type === "day" ? "Copy previous day's entries?" : "Copy last week?"}
        description={describeCopyRequest()}
        confirmLabel={copyRequest?.type === "day" ? "Copy entries" : "Copy last week"}
        onConfirm={() => {
          if (copyRequest?.type === "day") copyPreviousDay(copyRequest.date);
          else if (copyRequest) copyLastWeek();
        }}
      />
      {dialog && <LogTimeDialog key={dialog} project={projects[0] ?? null} projects={projects} initialTab={dialog} initialDate={selectedEntryDate} memberName={session?.user?.name ?? "Me"} existingWeeks={[...new Set([...Object.keys(weeklyData), ...lockedWeeks])]} open onOpenChange={open => { if (!open) setDialog(null); }} onCreateWeek={openNewWeek} onEntrySaved={handleTimeEntrySaved} />}

      {type === "timesheet" && <>
      {/* <div className='flex bg-white w-full mt-2 rounded-2xl p-4'>
 <div className='flex w-full items-center justify-between'>
  
  <button className='flex shrink-0  justify-center gap-1 border px-3 py-2 text-sm rounded-md whitespace-nowrap border-secondary items-center  hover:bg-secondary/30  bg-white cursor-pointer
        
        transition-colors'>
   This Week
  </button>
  <p className='flex shrink-0  justify-center gap-1 border px-3 py-2 text-sm rounded-md whitespace-nowrap border-secondary items-center    bg-white transition-colors'>
Draft
  </p >
  </div>
  <div className='flex gap-4 '>
  <button className='flex shrink-0  justify-center gap-1 border px-3 py-2 text-sm rounded-md whitespace-nowrap border-secondary items-center  hover:bg-secondary/30  bg-white cursor-pointer
        
        transition-colors'>
   Copy Last Week
  </button>
  <button className='flex shrink-0  justify-center gap-1 border px-3 py-2 text-sm rounded-md whitespace-nowrap border-secondary items-center  hover:bg-secondary/30  bg-white cursor-pointer
        
        transition-colors'>
Save Draft
  </button >
  <button className='flex shrink-0  justify-center gap-1 border px-3 py-2 text-sm rounded-md whitespace-nowrap border-secondary items-center  hover:bg-secondary/30  bg-white cursor-pointer
        
        transition-colors'>
Submit for Approvel
  </button >
  </div>

 </div>
        

      </div> */}

      <div className="
  flex flex-wrap
  items-center justify-between
  w-full min-w-0
  gap-3 p-3 sm:p-4
  bg-white dark:bg-slate-900
  rounded-2xl
">

 

  <div className="flex min-w-0 flex-wrap items-center gap-2">
    {/* <WeekSelector /> */}
    <WeekSelector
  selectedWeek={selectedWeekStart}
  onWeekChange={(date) => setSelectedWeek(getWeekStart(date))}
/>

   

    <p
      role="status"
      className={submission?.status === "Approved"
        ? "rounded-md border border-secondary/20 bg-secondary/10 px-3 py-2 text-sm font-medium text-secondary dark:text-green-300"
        : isRevisionRequested
          ? "rounded-md border px-3 py-2 text-sm font-semibold"
          : submission?.status === "Pending"
            ? "rounded-md border border-amber-200 bg-amber-100 px-3 py-2 text-sm font-semibold text-amber-900 dark:border-amber-700 dark:bg-amber-900/30 dark:text-amber-100"
          : "rounded-md border border-secondary px-3 py-2 text-sm dark:border-white/20"}
      style={isRevisionRequested ? {
        backgroundColor: "var(--timesheet-revision-bg)",
        borderColor: "var(--timesheet-revision-border)",
        color: "var(--timesheet-revision-text)",
      } : undefined}
    >
      {submission?.status === "Pending" ? "Submitted" : submission?.status ?? (activity.isPending ? "Loading status…" : activity.isError ? "Status unavailable" : "Draft")}
    </p>

  </div>

 

  <div className="flex min-w-0 flex-wrap items-center gap-2">

    
     <button
  type="button"
  className={buttonClass}
  disabled={editingDisabled}
  onClick={handleCopyLastWeek}
>
  Copy Last Week
</button>
  <button type="button" disabled={editingDisabled} className={buttonClass}
      onClick={() => manageActivity({ action: "saveDraft", draft }, "Timesheet draft saved.")}>
    Save Draft
  </button>
  <button type="button"
      disabled={editingDisabled || totalHours <= 0}
      onClick={() => manageActivity({
        action: "submit",
        week: weekKey,
        draft,
        ...(reviewerNote.trim() ? { note: reviewerNote.trim() } : {}),
      }, "Timesheet submitted for review.")}
      className={buttonClass}>
{isRevisionRequested ? "Resubmit for Approval" : "Submit for Approval"}
  </button >

  </div>

</div>
{isRevisionRequested && (
  <p
    role="status"
    className="flex flex-col gap-1 rounded-xl border px-4 py-3 text-sm"
    style={{
      backgroundColor: "var(--timesheet-revision-bg)",
      borderColor: "var(--timesheet-revision-border)",
      color: "var(--timesheet-revision-text)",
    }}
  >
    <span><strong>Changes requested</strong>{reviewer ? ` by ${reviewer}` : " by the reviewer"}. Update this week and resubmit it for approval.</span>
    {submission?.revisionNote && <span><strong>Reviewer note:</strong> {submission.revisionNote}</span>}
  </p>
)}
{weekLocked && (
  <p role="status" className="flex items-start gap-2 rounded-xl border border-secondary/20 bg-secondary/5 px-4 py-3 text-sm dark:border-white/15">
    <ShieldCheck size={19} className="mt-0.5 shrink-0 text-secondary dark:text-green-300" aria-hidden />
    <span>
      {submission?.status === "Approved" ? <>
        <strong>Approved &amp; locked.</strong>{" "}
        {reviewer && <>Verified by {reviewer}.{" "}</>}
        Edits are disabled to protect payroll figures.
      </> : <>
        <strong>Stage 1 · Submitted for PM Review:</strong> Timesheet is locked while awaiting Project Lead sign-off.
      </>}
    </span>
  </p>
)}
<DashboardKpiCards cards={timesheetKpiData} />
{submission?.note && submission.note !== submission.revisionNote && <p className="rounded-lg border border-secondary/15 bg-white px-4 py-3 text-sm dark:bg-slate-900"><strong>Weekly note:</strong> {submission.note}</p>}


{/* <div className='flex flex-col xl:flex-row
  w-full min-w-0
  items-start xl:items-center
  gap-6 p-4 mt-5
  rounded-2xl
  bg-white dark:bg-slate-900'>
  <div className='flex flex-col '>
    <h1 className='text-xl font-semibold'>Weekly Allocation Matrix</h1>
    <p className='text-sm
  text-gray-500 dark:text-gray-400
  max-w-lg
  leading-relaxed'>Click any day header to open its daily task sheet, or update weekly project rows below.</p>
  </div>
  <div>
    <div className='flex flex-col gap-3'>
        <div className='flex flex-col
    xl:flex-row
    items-start xl:items-center
    justify-between
    gap-4 '>
      <div className='grid grid-cols-2
  w-full sm:w-auto
  gap-1 p-1
  rounded-lg
  bg-gray-100 dark:bg-slate-800'>
        <button type='button' aria-pressed={taskSheet === "weeklymatrix"} onClick={() => {
          setTaskSheet("weeklymatrix")
        }} className={`
  flex items-center justify-center
  gap-2 px-3 py-1.5
  border rounded-md
  text-sm font-medium
  cursor-pointer
  transition-colors duration-200

  ${
    taskSheet === "weeklymatrix"
      ? "bg-secondary/10 border-secondary text-secondary shadow-sm"
      : "border-transparent text-gray-600 dark:text-gray-300"
  }
`}>
       
     
     <Clock8 size={18} />
    
     Week Matrix

        </button>
        <button type='button' aria-pressed={taskSheet === "daily"} onClick={() => {
          setTaskSheet("daily")
        }} className={`flex-1 min-w-0 flex items-center rounded-md justify-center gap-2 text-nowrap px-2 py-1.5 text-sm font-medium cursor-pointer transition-colors duration-200 ${ taskSheet === "daily" ? "bg-secondary/20 border border-secondary  text-secondary shadow-sm"
            : "text-gray-600 dark:text-gray-300"
        }`}>
       
     
     <UserRoundCheck size={18} />
   
     Daily Task Sheet
        </button>
        

      </div>
  </div>
  <div className='flex flex-wrap
  items-center
  gap-x-4 gap-y-2'>
    <p className='text-sm'>In Progress</p>
    <p className='text-sm'>In Review</p>
    <p className='text-sm'>Blocked</p>
    <p className='text-sm'>Completed</p>
  </div>
  </div>
  </div>

</div> */}


<div className="
  flex flex-col xl:flex-row
  w-full min-w-0
  items-start xl:items-center
  gap-6 p-4 mt-5
  rounded-2xl
  bg-white dark:bg-slate-900
  border border-gray-200
  dark:border-white/15
">

  

  <div className="flex flex-col gap-1 min-w-0">

    <h1 className="text-xl font-semibold">
      Weekly Allocation Matrix
    </h1>

    <p className="
      text-sm leading-relaxed
      text-gray-500 dark:text-gray-400
      max-w-lg
    ">
      Click any day header to open its daily task sheet,
      or update weekly project rows below.
    </p>

  </div>


 

  <div className="
    flex flex-col
    items-start xl:items-end
    gap-3
    w-full xl:w-auto
    min-w-0
  ">

    

    <div className="
      grid grid-cols-2
      w-full sm:w-auto
      gap-1 p-1
      rounded-lg
      bg-gray-100 dark:bg-slate-800
    ">

     

      <button
        type="button"
        aria-pressed={taskSheet === "weeklymatrix"}
        onClick={() => setTaskSheet("weeklymatrix")}
        className={`
          flex items-center justify-center
          gap-2 px-3 py-1.5
          min-h-11 min-w-0
          border rounded-md
          text-sm font-medium
          cursor-pointer
          transition-colors duration-200
          ${
            taskSheet === "weeklymatrix"
              ? "bg-secondary/10 border-secondary text-secondary shadow-sm"
              : "border-transparent text-gray-600 dark:text-gray-300"
          }
        `}
      >

        <Clock8 size={18} className="shrink-0" />

        <span>Weekly Matrix</span>

      </button>


     

      <button
        type="button"
        aria-pressed={taskSheet === "daily"}
        onClick={() => setTaskSheet("daily")}
        className={`
          flex items-center justify-center
          gap-2 px-3 py-1.5
          min-h-11 min-w-0
          border rounded-md
          text-sm font-medium
          cursor-pointer
          transition-colors duration-200
          ${
            taskSheet === "daily"
              ? "bg-secondary/10 border-secondary text-secondary shadow-sm"
              : "border-transparent text-gray-600 dark:text-gray-300"
          }
        `}
      >

        <UserRoundCheck
          size={18}
          className="shrink-0"
        />

        <span>Daily Task Sheet</span>

      </button>

    </div>


   

    <div className="
  flex flex-wrap items-center
  gap-x-4 gap-y-2
">

  {statusCounts.map((status) => (

    <div
      key={status.label}
      className="flex items-center gap-1 text-sm"
    >

      <span className={`
        font-semibold ${status.color}
      `}>
        {status.count}
      </span>

      <span>{status.label}</span>

    </div>

  ))}

</div>

  </div>

</div>

{taskSheet === "weeklymatrix" && (

  <WeeklyAllocationMatrix
    rows={currentRows}
    projects={projects}
    selectedWeek={selectedWeekStart}
    readOnly={editingDisabled}
    onUpdateRow={handleUpdateRow}
    onDeleteRow={handleDeleteRow}
    onAddRow={handleAddRow}
    onSelectDay={handleSelectDay}
  />

)}

{taskSheet === "daily" && (
  <div id="daily-task-sheet" className="min-w-0 scroll-mt-4">
    <DailyTaskSheet
      rows={currentRows}
      projects={projects}
      entries={dailyTasks}
      setEntries={updateDailyTasks}
      onCopyPreviousDay={handleCopyPreviousDay}
      readOnly={editingDisabled}
      selectedWeek={selectedWeekStart}
      selectedDay={selectedDay}
      onDayChange={setSelectedDay}
    />
  </div>
)}

<div className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,360px)]">

  <div className="flex min-w-0 flex-col gap-3 rounded-2xl bg-white p-4 dark:bg-slate-900">
    <div className="flex flex-wrap items-baseline justify-between gap-2">
      <h2 className='text-md font-semibold'>Reviewer & Submission History</h2>
      <p className="text-sm text-gray-600 dark:text-gray-300">{submissions.length} {submissions.length === 1 ? "cycle" : "cycles"} tracked</p>
    </div>
    {!submissions.length && <p className="text-sm text-gray-600 dark:text-gray-300">No timesheets have been submitted yet.</p>}
    {[...submissions].sort((a, b) => b.week.localeCompare(a.week)).map(sheet => {
      const reviewerName = formatTimesheetReviewer(sheet);
      const weekStartDate = new Date(`${sheet.week}T00:00:00`);
      const weekEndDate = addDays(weekStartDate, 6);
      const dateLabel = (date: Date) => date.toLocaleDateString("en-IN", { weekday: "short", month: "short", day: "numeric" });
      const historyEvents = sheet.reviewHistory ?? [];
      const revisionNote = sheet.revisionNote;
      const statusLabel = sheet.status === "Pending" ? "Submitted" : sheet.status;
      return (
        <article key={sheet.id} className="flex min-w-0 flex-col gap-2 rounded-lg border border-secondary/20 bg-secondary/5 p-4 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-semibold">Week of {dateLabel(weekStartDate)} – {dateLabel(weekEndDate)}, {weekEndDate.getFullYear()}</h3>
            <span
              className="rounded-md px-2 py-1 text-xs font-semibold"
              style={sheet.status === "Changes Requested" ? {
                backgroundColor: "var(--timesheet-revision-bg)",
                border: "1px solid var(--timesheet-revision-border)",
                color: "var(--timesheet-revision-text)",
              } : sheet.status === "Approved" ? {
                backgroundColor: "var(--color-secondary)",
                color: "white",
              } : {
                backgroundColor: "var(--color-amber-100)",
                color: "var(--color-amber-800)",
              }}
              data-status={sheet.status}
            >
              {statusLabel}
            </span>
          </div>
          <p className="font-mono text-sm">{sheet.projects.reduce((hours, project) => hours + project.hours, 0).toFixed(1)}h{sheet.submittedAt && <> · Submitted {new Date(sheet.submittedAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" })}</>}</p>
          {reviewerName && <p>{sheet.status === "Approved" ? "Approved by" : "Reviewed by"} {reviewerName}</p>}
          {revisionNote && <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-red-800 dark:border-red-900 dark:bg-red-950/30 dark:text-red-200"><strong>Reviewer note:</strong> {revisionNote}</p>}
          {sheet.note && sheet.note !== revisionNote && <p className="text-gray-600 dark:text-gray-300"><strong>Weekly note:</strong> {sheet.note}</p>}
          {historyEvents.length > 0 && <ol aria-label={`Review history for week of ${sheet.week}`} className="space-y-2 border-t border-secondary/15 pt-3 text-xs">
            {historyEvents.map((event, index) => <li key={`${sheet.id}-${event.action}-${event.createdAt ?? index}`} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <span><strong>{event.action}</strong>{event.actorName && <> · {event.actorName}{event.actorRole ? ` (${event.actorRole})` : ""}</>}{event.comment && <> — “{event.comment}”</>}</span>
              {event.createdAt && <time className="font-mono text-gray-500 dark:text-gray-400" dateTime={event.createdAt}>{new Date(event.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" })}</time>}
            </li>)}
          </ol>}
          <button
            type="button"
            className="self-start rounded-md px-2 py-1 text-sm font-medium text-secondary hover:bg-secondary/10 focus-visible:outline-2 focus-visible:outline-secondary"
            onClick={() => {
              setSelectedWeek(getWeekStart(new Date(`${sheet.week}T00:00:00`)));
              setType("timesheet");
              setTaskSheet("daily");
            }}
          >
            View this week&apos;s entries
          </button>
        </article>
      );
    })}
     <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
      <h4>Weekly Timesheet Notes for Reviewer</h4>
      <p>Optional</p>
    </div>
  <textarea
  value={reviewerNote}
  onChange={event => {
    setReviewerNote(event.target.value);
    setNoteAttached(false);
  }}
  placeholder="Provide content regarding client deliverables, overtime justification, or PTO."
  rows={4}
  className="
    w-full rounded-md border border-secondary/20
    bg-secondary/5 px-3 py-2 text-sm
    text-gray-600 dark:text-gray-300
    focus:outline-none focus:ring-2
    focus:ring-gray-400 dark:focus:ring-green-300
    disabled:cursor-not-allowed disabled:opacity-50
    resize-vertical
  "
    disabled={editingDisabled}
/>

    <button
      type="button"
      disabled={editingDisabled || !reviewerNote.trim() || noteAttached}
      aria-pressed={noteAttached}
      onClick={() => manageActivity({
        action: "attachNote",
        week: weekKey,
        draft,
        note: reviewerNote.trim(),
      }, "Reviewer note attached to the timesheet.")}
      className={`${buttonClass} self-end`}
    >
     {noteAttached ? "Note Attached" : "Attach Notes"}
    </button>

  </div>
  <div className="flex min-w-0 flex-col rounded-2xl bg-white p-4 sm:px-6 dark:bg-slate-900">
    <h1 className='text-md font-semibold'>Timesheet Guidelines</h1>
      <div className="flex flex-col gap-4 pt-5">
      <div className="flex items-start gap-3"><CircleCheck size={18} className="mt-0.5 shrink-0 text-secondary dark:text-green-300" aria-hidden /> <h2 className='text-sm '>Standard workday target is 8.0 hours. Bind client hours to approved work packages.
</h2>

</div>
      <div className="flex items-start gap-3"><CircleCheck size={18} className="mt-0.5 shrink-0 text-secondary dark:text-green-300" aria-hidden /> <h2 className='text-sm '>Weekly submissions close Friday at 5:00 PM for payroll synchronization.
</h2>

</div>
      <div className="flex items-start gap-3"><CircleExclamationPoint size={18} className="mt-0.5 shrink-0 text-secondary dark:text-green-300" aria-hidden /> <h2 className='text-sm '>Overtime beyond 40.0 hours/week requires project lead pre-authorization.
</h2>

</div>
  </div>
  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-md bg-secondary/8 p-3">
  <div className='flex flex-col gap-2'>
    <h5 className='text-sm font-semibold'>Time Off Balance</h5>
    <p className="text-md text-secondary dark:text-green-300">14.5 PTO Days</p>
  </div>
   <div className='flex flex-col gap-2'>
    <button type="button" className="cursor-pointer text-secondary hover:underline dark:text-green-300">Manage Leave</button>
    <p className="text-md text-slate-700 dark:text-gray-300">Available</p>
  </div>

  </div>
  </div>

</div>

      </>}
    </div>
  )
}

type TaskTimesheetPageProps = {
  searchParams: Promise<{ date?: string | string[] }>;
};

function RequestedTimesheet({ searchParams }: TaskTimesheetPageProps) {
  const { data: session, status } = useSession();
  const { date } = use(searchParams);
  const parsedDate = typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date)
    ? new Date(`${date}T00:00:00`)
    : null;
  const requestedDate = parsedDate && getDateKey(parsedDate) === date ? parsedDate : null;

  if (status === "loading") return <p role="status" className="p-4 text-sm">Loading timesheet…</p>;
  return <TaskTimesheet key={`${session?.user?.id}:${requestedDate ? getDateKey(requestedDate) : "weekly"}`} requestedDate={requestedDate} />;
}

export default function TaskTimesheetPage(props: TaskTimesheetPageProps) {
  return (
    <Suspense fallback={<p role="status" className="p-4 text-sm">Loading timesheet…</p>}>
      <RequestedTimesheet {...props} />
    </Suspense>
  );
}
