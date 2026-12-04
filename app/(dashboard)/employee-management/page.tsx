
"use client";

import * as React from "react";
import { Suspense } from "react";
import { Plus, Search, X } from "lucide-react";

import {
  DataGrid,
  type GridColDef,
} from "@mui/x-data-grid";

import {
  FormControl,
  MenuItem,
  Select,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
} from "@mui/material";
import {
  Package,
  UserCheck,
  Boxes,
  Wrench,
} from "lucide-react";
import { useRouter } from "next/navigation";
import DashboardKpiCards from "@/app/components/DashboardKpiCards";
// import EmployeeDataPage from "../employee-data/page";
import {
  MoreVertical,
  Pencil,
  Eye,
  Trash2,
} from "lucide-react";
import {
  IconButton,
  Menu,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import {
  UsersRound,
  // UserCheck,
  UserX,
  ChartNoAxesCombined,
} from "lucide-react";
import Image from "next/image";

type Employee = {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
  email:string,
  location:string,
  mobile:string,
  status: "active" | "inactive";
};

// const cards = [
//     {
//       title: "Employee",
//       value: 60,
//       icon: Package,
//     },
//     {
//       title: "Present",
//       value: 55,
//       icon: UserCheck,
//       // color: "text-blue-600",
//     },
//     {
//       title: "Absent",
//       value: 5,
//       icon: Boxes,
//     },
//     {
//       title: "Late",
//       value:10,
//       icon: Wrench,
//       // color: "text-yellow-600",
//     },
//   ];

const initialRows: Employee[] = [
  {
    id: 1,
    firstName: "Jon",
    lastName: "Snow",
    age: 35,
    email: "jonsnow@gmail.com",
    location: "Coimbatore",
    mobile: "+91 98989 98949",
    status: "active",
  },
  {
    id: 2,
    firstName: "Cersei",
    lastName: "Lannister",
    age: 42,
    email: "cerseilannister@gmail.com",
    location: "Erode",
    mobile: "+91 98989 94489",
    status: "active",
  },
  {
    id: 3,
    firstName: "Jaime",
    lastName: "Lannister",
    age: 45,
    email: "jaimelannister@gmail.com",
    location: "Salem",
    mobile: "+91 98989 98889",
    status: "inactive",
  },
  {
    id: 4,
    firstName: "Arya",
    lastName: "Stark",
    age: 16,
    email: "sryastark@gmail.com",
    location: "Namakal",
    mobile: "+91 98989 98994",
    status: "active",
  },
];
// interface KpiCard {
//   title: string;
//   value: string | number;
//   icon: LucideIcon;
//   color?: string;
// }

// interface DashboardKpiCardsProps {
//   cards: KpiCard[];
// }
export default function EmployeeManagement() {
  const router = useRouter()

  const [anchorEl, setAnchorEl] =
  React.useState<HTMLElement | null>(null);

const [selectedEmployee, setSelectedEmployee] =
  React.useState<Employee | null>(null);

const [editingId, setEditingId] =
  React.useState<number | null>(null);

const [deleteOpen, setDeleteOpen] =
  React.useState(false);
  const [employees, setEmployees] =
    React.useState<Employee[]>(initialRows);


    // Total employees
const totalEmployees = employees.length;

// Active employees
const activeEmployees = employees.filter(
  (employee) => employee.status === "active"
).length;

// Inactive employees
const inactiveEmployees = employees.filter(
  (employee) => employee.status === "inactive"
).length;

// Active employee percentage
const activeRate =
  totalEmployees > 0
    ? Math.round((activeEmployees / totalEmployees) * 100)
    : 0;

// Dynamic KPI cards
const cards = [
  {
    title: "Total Employees",
    value: totalEmployees,
    icon: UsersRound,
  },
  {
    title: "Active Employees",
    value: activeEmployees,
    icon: UserCheck,
  },
  {
    title: "Inactive Employees",
    value: inactiveEmployees,
    icon: UserX,
  },
  {
    title: "Active Rate",
    value: `${activeRate}%`,
    icon: ChartNoAxesCombined,
  },
];

    const handleMenuOpen = (
  event: React.MouseEvent<HTMLElement>,
  employee: Employee
) => {
  event.stopPropagation();

  setAnchorEl(event.currentTarget);
  setSelectedEmployee(employee);
};

const handleMenuClose = () => {
  setAnchorEl(null);
};

  const [search, setSearch] = React.useState("");
  const [age, setAge] = React.useState("");
  const [status, setStatus] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [location, setLocation] = React.useState("");
  const [mobile, setMobile] = React.useState("");

  const [open, setOpen] = React.useState(false);
  const [openView, setOpenView] = React.useState(false);

  const [form, setForm] = React.useState({
    firstName: "",
    lastName: "",
    age: "",
    email:"",
    location:"",
    mobile:"",
    status: "active" as Employee["status"],
  });

  const columns: GridColDef<Employee>[] = [
    {
      field: "id",
      headerName: "Employee ID",
      width: 150,
    },
    {
      field: "firstName",
      headerName: "First Name",
      flex: 1,
      minWidth: 180,
    },
    {
      field: "lastName",
      headerName: "Last Name",
      flex: 1,
      minWidth: 180,
    },
    {
      field: "age",
      headerName: "Age",
      width: 120,
      type: "number",
      headerAlign: "left",
      align: "left",
    },
    {
      field: "fullName",
      headerName: "Full Name",
      flex: 1,
      minWidth: 200,
      align: "left",
      valueGetter: (_value, row) =>
        `${row.firstName} ${row.lastName}`,
    },
    {
      field: "email",
      headerName: "Email",
      flex: 1,
      align: "left",
      minWidth: 200,
    
    },
    {
      field: "location",
      headerName: "Location",
      flex: 1,
      align: "left",
      minWidth: 200,
      
    },
    {
      field: "mobile",
      headerName: "Mobile Number",
      flex: 1,
      align: "left",
      minWidth: 200,
      
    },
    {
      field: "status",
      headerName: "Status",
      width: 160,
      renderCell: (params) => (
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            params.value === "active"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {params.value === "active"
            ? "Active"
            : "Inactive"}
        </span>
      ),
    },
    {
  field: "actions",
  headerName: "Actions",
  width: 100,
  sortable: false,
  filterable: false,
  disableColumnMenu: true,
  headerAlign: "center",
  align: "center",

  renderCell: (params) => (
    <IconButton
      size="small"
      aria-label="Employee actions"
      onClick={(event) =>
        handleMenuOpen(event, params.row)
      }
      className="!text-gray-600 dark:!text-gray-300"
    >
      <MoreVertical size={20} />
    </IconButton>
  ),
},
  ];

  const handleEmployeeProfile = (
  id: number|string,
  fullName: string
) => {
  console.log("fullname",fullName);
  
  // return <EmployeeData id={id} fullname={fullname} />;
   router.push(
    `/employee-data?id=${encodeURIComponent(id)}&fullName=${encodeURIComponent(fullName)}`
  );
};

const handleEditEmployee = () => {
  if (!selectedEmployee) return;

  setEditingId(selectedEmployee.id);

  setForm({
    firstName: selectedEmployee.firstName,
    lastName: selectedEmployee.lastName,
    age: String(selectedEmployee.age),
    email: selectedEmployee.email,
    location: selectedEmployee.location,
    mobile: selectedEmployee.mobile,
    status: selectedEmployee.status,
  });

  handleMenuClose();
  setOpen(true);
};

const handleViewEmployee = () => {
  if (!selectedEmployee) return;

  // const fullName =
  //   `${selectedEmployee.firstName} ${selectedEmployee.lastName}`;

  // handleEmployeeProfile(
  //   selectedEmployee.id,
  //   fullName
  // );

  setOpenView(true)

  handleMenuClose();
};

const handleDeleteEmployee = () => {
  handleMenuClose();
  setDeleteOpen(true);
};

const confirmDeleteEmployee = () => {
  if (!selectedEmployee) return;

  setEmployees((prev) =>
    prev.filter(
      (employee) =>
        employee.id !== selectedEmployee.id
    )
  );

  setDeleteOpen(false);
  setSelectedEmployee(null);
};

  const filteredRows = employees.filter((employee) => {
    const fullName =
      `${employee.firstName} ${employee.lastName}`.toLowerCase();

    const matchesSearch =
      fullName.includes(search.toLowerCase()) ||
      String(employee.id).includes(search);

    const matchesAge =
      age === "" || employee.age === Number(age);

    const matchesStatus =
      status === "" || employee.status === status;
    const matchesEmail =
      email === "" || employee.email === email;
    const matchesLocation =
      location === "" || employee.location === location;
    const matchesMobile =
      mobile === "" || employee.mobile === mobile;

    return matchesSearch && matchesAge && matchesStatus && matchesEmail && matchesLocation && matchesMobile;
  });

  // const handleAddEmployee = (
  //   event: React.FormEvent<HTMLFormElement>
  // ) => {
  //   event.preventDefault();

  //   const firstName = form.firstName.trim();
  //   const lastName = form.lastName.trim();
  //   const email = form.email.trim();
  //   const location = form.location.trim();
  //   const mobile = form.mobile.trim();
  //   const employeeAge = Number(form.age);

  //   if (
  //     !firstName ||
  //     !lastName ||
  //     !email ||
  //     !location ||
  //     !mobile ||
  //     !Number.isInteger(employeeAge) ||
  //     employeeAge < 1
  //   ) {
  //     return;
  //   }

  //   const newEmployee: Employee = {
  //     id:
  //       employees.length > 0
  //         ? Math.max(...employees.map((emp) => emp.id)) + 1
  //         : 1,
  //     firstName,
  //     lastName,
  //     email,
  //     location,
  //     mobile,
  //     age: employeeAge,
  //     status: form.status,
  //   };

  //   setEmployees((prev) => [...prev, newEmployee]);

  //   setForm({
  //     firstName: "",
  //     lastName: "",
  //     age: "",
  //     email,
  //     location,
  //     mobile,
  //     status: "active",
  //   });

  //   setOpen(false);
  // };

  const handleAddEmployee = (
  event: React.FormEvent<HTMLFormElement>
) => {
  event.preventDefault();

  const firstName = form.firstName.trim();
  const lastName = form.lastName.trim();
  const email = form.email.trim();
  const location = form.location.trim();
  const mobile = form.mobile.trim();
  const employeeAge = Number(form.age);

  // Validate form
  if (
    !firstName ||
    !lastName ||
    !email ||
    !location ||
    !mobile ||
    !Number.isInteger(employeeAge) ||
    employeeAge < 1 ||
    employeeAge > 120
  ) {
    return;
  }

  const employeeData = {
    firstName,
    lastName,
    email,
    location,
    mobile,
    age: employeeAge,
    status: form.status,
  };

  if (editingId !== null) {

    // Update existing employee
    setEmployees((prev) =>
      prev.map((employee) =>
        employee.id === editingId
          ? { ...employee, ...employeeData }
          : employee
      )
    );

  } else {

    // Add new employee
    setEmployees((prev) => [
      ...prev,
      {
        id:
          prev.length > 0
            ? Math.max(...prev.map((emp) => emp.id)) + 1
            : 1,

        ...employeeData,
      },
    ]);
  }

  // Reset form
  setForm({
    firstName: "",
    lastName: "",
    age: "",
    email: "",
    location: "",
    mobile: "",
    status: "active",
  });

  setEditingId(null);
  setOpen(false);
};

const handleCloseDialog = () => {
  setOpen(false);
  setEditingId(null);

  setForm({
    firstName: "",
    lastName: "",
    age: "",
    email: "",
    location: "",
    mobile: "",
    status: "active",
  });
};

  return (
    <div className="w-full p-6">
 
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 ">
        <div>
          <h1 className="text-2xl font-bold  dark:!text-white ">
            Employee Management
          </h1>
          {/* <p className="mt-2 text-sm text-gray-500">
            Manage and view your employees
          </p> */}
        </div>

        {/* <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-1 rounded-lg bg-secondary px-2 py-1.5 text-sm  font-medium text-white"
        >
          <Plus size={20} />
          Add Employee
        </button> */}

        <button
  onClick={() => {
    handleCloseDialog();
    setOpen(true);
  }}
  className="flex items-center gap-1 rounded-lg bg-secondary px-2 py-1.5 text-sm font-medium text-white"
>
  <Plus size={20} />
  <span>
  {editingId !== null
    ? "Edit Employee"
    : "Add Employee"}
</span>
</button>
      </div>

      <DashboardKpiCards cards={cards} />


      <div className="mb-6 flex flex-wrap items-center gap-4 pt-5">
        <div className="relative w-full max-w-md">
          <Search
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
          />

          <input
            type="text"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            placeholder="Search employees..."
            className="h-10 w-full rounded-lg border border-gray-300 bg-white pl-12 pr-4 text-black  outline-none focus:border-blue-500"
          />
        </div>

        {/* <FormControl sx={{ minWidth: 150 }}>
          <Select
            value={age}
            onChange={(event) =>
              setAge(event.target.value)
            }
            displayEmpty
            size="small"
          >
            <MenuItem value="">All Ages</MenuItem>
            {[...new Set(employees.map((emp) => emp.age))]
              .sort((a, b) => a - b)
              .map((value) => (
                <MenuItem key={value} value={String(value)}>
                  {value}
                </MenuItem>
              ))}
          </Select>
        </FormControl>

        <FormControl sx={{ minWidth: 150 }}>
          <Select
            value={status}
            onChange={(event) =>
              setStatus(event.target.value)
            }
            displayEmpty
            size="small"
          >
            <MenuItem value="">All Status</MenuItem>
            <MenuItem value="active">Active</MenuItem>
            <MenuItem value="inactive">Inactive</MenuItem>
          </Select>
        </FormControl> */}
        <FormControl sx={{ minWidth: 150 }}>
  <Select
    value={age}
    onChange={(event) =>
      setAge(event.target.value)
    }
    displayEmpty
    size="small"
    sx={{
      color: "text.primary",
      backgroundColor: "background.paper",

      "& .MuiOutlinedInput-notchedOutline": {
        borderColor: "divider",
      },

      "& .MuiSelect-icon": {
        color: "text.secondary",
      },
    }}
  >
    <MenuItem value="">All Ages</MenuItem>

    {[...new Set(employees.map((emp) => emp.age))]
      .sort((a, b) => a - b)
      .map((value) => (
        <MenuItem key={value} value={String(value)}>
          {value}
        </MenuItem>
      ))}
  </Select>
</FormControl>

<FormControl sx={{ minWidth: 150 }}>
  <Select
    value={status}
    onChange={(event) =>
      setStatus(event.target.value)
    }
    displayEmpty
    size="small"
    sx={{
      color: "text.primary",
      backgroundColor: "background.paper",

      "& .MuiOutlinedInput-notchedOutline": {
        borderColor: "divider",
      },

      "& .MuiSelect-icon": {
        color: "text.secondary",
      },
    }}
  >
    <MenuItem value="">All Status</MenuItem>
    <MenuItem value="active">Active</MenuItem>
    <MenuItem value="inactive">Inactive</MenuItem>
  </Select>
</FormControl>
      </div>

      
      {/* <Paper
        elevation={0}
        sx={{
          width: "100%",
          borderRadius: 3,
          overflow: "hidden",
          border: "1px solid",
          borderColor: "divider",
        }}
      >
        <DataGrid
          rows={filteredRows}
          columns={columns}
          autoHeight
          initialState={{
            pagination: {
              paginationModel: {
                page: 0,
                pageSize: 5,
              },
            },
          }}
          onRowClick={handleEmployeeProfile}
          pageSizeOptions={[5, 10, 25]}
          rowHeight={65}
          columnHeaderHeight={65}
          sx={{
            border: 0,

            "& .MuiDataGrid-columnHeaders": {
              backgroundColor: "#f1f5f9",
            },

            "& .MuiDataGrid-columnHeader": {
              backgroundColor: "#f1f5f9",
            },

            "& .MuiDataGrid-columnHeaderTitle": {
              fontWeight: 700,
              fontSize: "14px",
            },

            "& .MuiDataGrid-cell": {
              fontSize: "14px",
              paddingLeft: "20px",
              paddingRight: "20px",
            },

            // "& .MuiDataGrid-columnHeader": {
            //   paddingLeft: "20px",
            //   paddingRight: "20px",
            // },

            "& .MuiDataGrid-row:hover": {
              backgroundColor: "#f8fafc",
            },
          }}
        />
      </Paper> */}
      {/* <Paper
  elevation={0}
  sx={{
    width: "100%",
    borderRadius: 3,
    overflow: "hidden",
    border: "1px solid",
    borderColor: "divider",
  }}
>
  <Suspense
    fallback={
      <div className="flex items-center justify-center h-[400px]">
        Loading employees...
      </div>
    }
  >
    <DataGrid
      rows={filteredRows}
      columns={columns}
      autoHeight
      initialState={{
        pagination: {
          paginationModel: {
            page: 0,
            pageSize: 5,
          },
        },
      }}
      onRowClick={(params) =>{
        const fullName= `${params.row.firstName} ${params.row.lastName}`
  handleEmployeeProfile(
    params.row.id,
    fullName
    
  )}
}
      pageSizeOptions={[5, 10, 25]}
      rowHeight={65}
      columnHeaderHeight={65}
      sx={{
        border: 0,

        "& .MuiDataGrid-columnHeaders": {
          backgroundColor: "#f1f5f9",
        },

        "& .MuiDataGrid-columnHeader": {
          backgroundColor: "#f1f5f9",
        },

        "& .MuiDataGrid-columnHeaderTitle": {
          fontWeight: 700,
          fontSize: "14px",
        },

        "& .MuiDataGrid-cell": {
          fontSize: "14px",
          paddingLeft: "20px",
          paddingRight: "20px",
        },

        "& .MuiDataGrid-row:hover": {
          backgroundColor: "#f8fafc",
          cursor: "pointer",
        },
      }}
    />
  </Suspense>
</Paper> */}

{/* <Paper
  elevation={0}
  sx={{
    width: "100%",
    borderRadius: 3,
    overflow: "hidden",
    border: "1px solid",
    borderColor: "divider",
    backgroundColor: "background.paper",
    color: "text.primary",
  }}
>
  <Suspense
    fallback={
      <div className="flex items-center justify-center h-[400px] dark:text-gray-300">
        Loading employees...
      </div>
    }
  >
    <DataGrid
      rows={filteredRows}
      columns={columns}
      autoHeight
      initialState={{
        pagination: {
          paginationModel: {
            page: 0,
            pageSize: 5,
          },
        },
      }}
      onRowClick={(params) => {
        const fullName =
          `${params.row.firstName} ${params.row.lastName}`;

        handleEmployeeProfile(
          params.row.id,
          fullName
        );
      }}
      pageSizeOptions={[5, 10, 25]}
      rowHeight={65}
      columnHeaderHeight={65}
      sx={(theme) => ({
        border: 0,

        backgroundColor: theme.palette.background.paper,
        color: theme.palette.text.primary,

        
        "& .MuiDataGrid-columnHeaders": {
          backgroundColor:
            theme.palette.mode === "dark"
              ? "#334155"
              : "#f1f5f9",
        },

      
        "& .MuiDataGrid-columnHeader": {
          backgroundColor:
            theme.palette.mode === "dark"
              ? "#334155"
              : "#f1f5f9",

          color: theme.palette.text.primary,
        },

     
        "& .MuiDataGrid-columnHeaderTitle": {
          fontWeight: 700,
          fontSize: "14px",
        },

        
        "& .MuiDataGrid-cell": {
          fontSize: "14px",
          paddingLeft: "20px",
          paddingRight: "20px",
          color: theme.palette.text.primary,
          borderColor: theme.palette.divider,
        },

       
        "& .MuiDataGrid-row:hover": {
          backgroundColor:
            theme.palette.mode === "dark"
              ? "#334155"
              : "#f8fafc",

          cursor: "pointer",
        },

      
        "& .MuiDataGrid-footerContainer": {
          backgroundColor:
            theme.palette.background.paper,

          borderColor: theme.palette.divider,
        },

        // Pagination text
        "& .MuiTablePagination-root": {
          color: theme.palette.text.primary,
        },

        // Icons
        "& .MuiSvgIcon-root": {
          color: theme.palette.text.secondary,
        },

        // Column separators
        "& .MuiDataGrid-columnSeparator": {
          color: theme.palette.divider,
        },
      })}
    />
  </Suspense>
</Paper> */}

{/* <Paper
  elevation={0}
  className="
    w-full !rounded-md overflow-hidden
    border border-gray-200 
    !bg-white !text-gray-900
    dark:!bg-black
    dark:!text-gray-100
    dark:!border-slate-600
  "
>
  <Suspense
    fallback={
      <div
        className="
          flex items-center justify-center
          h-[400px]
          dark:text-gray-300
        "
      >
        Loading employees...
      </div>
    }
  >
    <DataGrid
      rows={filteredRows}
      columns={columns}
      autoHeight
      initialState={{
        pagination: {
          paginationModel: {
            page: 0,
            pageSize: 5,
          },
        },
      }}
      onRowClick={(params) => {
        const fullName =
          `${params.row.firstName} ${params.row.lastName}`;

        handleEmployeeProfile(
          params.row.id,
          fullName
        );
      }}
      pageSizeOptions={[5, 10, 25]}
      rowHeight={75}
      columnHeaderHeight={75}
      // className="
      //   !border-0
      //   !bg-white
      //   !text-gray-900
      //   dark:!bg-black
      //   dark:!text-gray-100
        

      //   [&_.MuiDataGrid-columnHeaders]:!bg-slate-100
      //   dark:[&_.MuiDataGrid-columnHeaders]:!bg-black

      //   [&_.MuiDataGrid-columnHeader]:!bg-slate-100
      //   [&_.MuiDataGrid-columnHeader]:!text-gray-900
      //   dark:[&_.MuiDataGrid-columnHeader]:!bg-black
      //   dark:[&_.MuiDataGrid-columnHeader]:!text-white

      //   [&_.MuiDataGrid-columnHeaderTitle]:!font-bold
      //   [&_.MuiDataGrid-columnHeaderTitle]:!text-sm

      //   [&_.MuiDataGrid-cell]:!text-sm
      //   [&_.MuiDataGrid-cell]:!px-5
      //   [&_.MuiDataGrid-cell]:!text-gray-900
      //   [&_.MuiDataGrid-cell]:!border-gray-200
      //   dark:[&_.MuiDataGrid-cell]:!text-gray-100
      //   dark:[&_.MuiDataGrid-cell]:!border-slate-600

      //   [&_.MuiDataGrid-row:hover]:!bg-slate-50
      //   [&_.MuiDataGrid-row:hover]:cursor-pointer
      //   dark:[&_.MuiDataGrid-row:hover]:!bg-slate-700

      //   [&_.MuiDataGrid-footerContainer]:!bg-white
      //   [&_.MuiDataGrid-footerContainer]:!border-gray-200
      //   dark:[&_.MuiDataGrid-footerContainer]:!bg-slate-800
      //   dark:[&_.MuiDataGrid-footerContainer]:!border-slate-600

      //   [&_.MuiTablePagination-root]:!text-gray-900
      //   dark:[&_.MuiTablePagination-root]:!text-gray-100

      //   [&_.MuiSvgIcon-root]:!text-gray-500
      //   dark:[&_.MuiSvgIcon-root]:!text-gray-300

      //   [&_.MuiDataGrid-columnSeparator]:!text-gray-300
      //   dark:[&_.MuiDataGrid-columnSeparator]:!text-slate-500

      //   [&_.MuiDataGrid-filler]:!bg-slate-100
      //   dark:[&_.MuiDataGrid-filler]:!bg-slate-700
      // "
      className="
  !border-0
  !bg-white
  !text-gray-900
  dark:!bg-black
  dark:!text-gray-100
  overflow-x-auto
  sidebar-scroll
  

  [&_.MuiDataGrid-columnHeaders]:!bg-slate-100
  dark:[&_.MuiDataGrid-columnHeaders]:!bg-black

   [&_.MuiDataGrid-scrollbarFiller]:!bg-green-100
        dark:[&_.MuiDataGrid-scrollbarFiller]:!bg-slate-900

  [&_.MuiDataGrid-columnHeader]:!bg-slate-100
  [&_.MuiDataGrid-filler]:!bg-slate-100
  [&_.MuiDataGrid-columnHeader]:!text-gray-900
  [&_.MuiDataGrid-columnHeader]:!px-5
  dark:[&_.MuiDataGrid-columnHeader]:!bg-slate-900
  dark:[&_.MuiDataGrid-columnHeader]:!text-white

[&_.MuiDataGrid-columnSeparator]:!text-gray-300
dark:[&_.MuiDataGrid-columnSeparator]:!text-slate-500
[&_.MuiDataGrid-columnSeparator]:!hidden

  [&_.MuiDataGrid-columnHeaderTitleContainer]:!justify-left
  [&_.MuiDataGrid-columnHeaderTitleContainer]:!items-center

  [&_.MuiDataGrid-columnHeaderTitle]:!font-bold
  [&_.MuiDataGrid-columnHeaderTitle]:!text-sm

  [&_.MuiDataGrid-cell]:!text-sm
  [&_.MuiDataGrid-cell]:!px-5
  [&_.MuiDataGrid-cell]:!flex
  [&_.MuiDataGrid-cell]:!items-center
  [&_.MuiDataGrid-cell]:!justify-left
  [&_.MuiDataGrid-cell]:!text-gray-900
  [&_.MuiDataGrid-cell]:!border-gray-200
  dark:[&_.MuiDataGrid-cell]:!text-gray-100
  dark:[&_.MuiDataGrid-cell]:!border-slate-600

  [&_.MuiDataGrid-row:hover]:!bg-slate-50
  [&_.MuiDataGrid-row:hover]:cursor-pointer
  dark:[&_.MuiDataGrid-row:hover]:!bg-gray-700
  

  [&_.MuiDataGrid-footerContainer]:!bg-white
  [&_.MuiDataGrid-footerContainer]:!border-gray-200
  dark:[&_.MuiDataGrid-footerContainer]:!bg-black
  dark:[&_.MuiDataGrid-footerContainer]:!border-slate-600

  [&_.MuiTablePagination-root]:!text-gray-900
  dark:[&_.MuiTablePagination-root]:!text-white

  dark:[&_.MuiTablePagination-toolbar]:!bg-black
  dark:[&_.MuiTablePagination-selectLabel]:!text-white
  dark:[&_.MuiTablePagination-displayedRows]:!text-white
  dark:[&_.MuiTablePagination-select]:!text-white
  dark:[&_.MuiTablePagination-selectIcon]:!text-white

  [&_.MuiSvgIcon-root]:!text-gray-500
  dark:[&_.MuiSvgIcon-root]:!text-gray-300

  dark:[&_.MuiTablePagination-actions_.MuiIconButton-root]:!text-white
  dark:[&_.MuiTablePagination-actions_.Mui-disabled]:!opacity-30

  [&_.MuiDataGrid-columnSeparator]:!text-gray-300
  dark:[&_.MuiDataGrid-columnSeparator]:!text-slate-500

  [&_.MuiDataGrid-filler]:!bg-slate-100
  dark:[&_.MuiDataGrid-filler]:!bg-black

  dark:[&_.MuiDataGrid-scrollbarFiller]:!bg-black
  dark:[&_.MuiDataGrid-overlay]:!bg-black
"
    />
  </Suspense>
</Paper> */}
<Paper
  elevation={0}
  className="
    w-full
    min-w-0
    max-w-full
    !rounded-md
    overflow-hidden
    border
    border-gray-200
    !bg-white
    !text-gray-900
    dark:!bg-black
    dark:!text-gray-100
    dark:!border-slate-600
  "
>
  <Suspense
    fallback={
      <div
        className="
          flex items-center justify-center
          h-[400px]
          dark:text-gray-300
        "
      >
        Loading employees...
      </div>
    }
  >
    <DataGrid
      rows={filteredRows}
      columns={columns}
      autoHeight

      scrollbarSize={6}

      initialState={{
        pagination: {
          paginationModel: {
            page: 0,
            pageSize: 5,
          },
        },
      }}

      onRowClick={(params) => {
        const fullName =
          `${params.row.firstName} ${params.row.lastName}`;

        handleEmployeeProfile(
          params.row.id,
          fullName
        );
      }}

      pageSizeOptions={[5, 10, 25]}
      rowHeight={75}
      columnHeaderHeight={75}

      className="
        datagrid-scroll
        w-full
        min-w-0
        !border-0
        !bg-white
        !text-gray-900
        dark:!bg-black
        dark:!text-gray-100

        [&_.MuiDataGrid-columnHeaders]:!bg-slate-100
        dark:[&_.MuiDataGrid-columnHeaders]:!bg-slate-900

        [&_.MuiDataGrid-columnHeader]:!bg-slate-100
        [&_.MuiDataGrid-columnHeader]:!text-gray-900
        [&_.MuiDataGrid-columnHeader]:!px-5

        dark:[&_.MuiDataGrid-columnHeader]:!bg-slate-900
        dark:[&_.MuiDataGrid-columnHeader]:!text-white

        [&_.MuiDataGrid-filler]:!bg-green-100
        dark:[&_.MuiDataGrid-filler]:!bg-slate-900

        [&_.MuiDataGrid-scrollbarFiller]:!bg-green-900
        dark:[&_.MuiDataGrid-scrollbarFiller]:!bg-slate-900

        [&_.MuiDataGrid-columnSeparator]:!hidden

        [&_.MuiDataGrid-columnHeaderTitleContainer]:!items-center

        [&_.MuiDataGrid-columnHeaderTitle]:!font-bold
        [&_.MuiDataGrid-columnHeaderTitle]:!text-sm

        [&_.MuiDataGrid-cell]:!text-sm
        [&_.MuiDataGrid-cell]:!px-5
        [&_.MuiDataGrid-cell]:!flex
        [&_.MuiDataGrid-cell]:!items-center
        [&_.MuiDataGrid-cell]:!text-gray-900
        [&_.MuiDataGrid-cell]:!border-gray-200

        dark:[&_.MuiDataGrid-cell]:!text-gray-100
        dark:[&_.MuiDataGrid-cell]:!border-slate-600

        [&_.MuiDataGrid-row:hover]:!bg-slate-50
        [&_.MuiDataGrid-row:hover]:cursor-pointer
        dark:[&_.MuiDataGrid-row:hover]:!bg-gray-700

        [&_.MuiDataGrid-footerContainer]:!bg-white
        [&_.MuiDataGrid-footerContainer]:!border-gray-200

        dark:[&_.MuiDataGrid-footerContainer]:!bg-black
        dark:[&_.MuiDataGrid-footerContainer]:!border-slate-600

        [&_.MuiTablePagination-root]:!text-gray-900
        dark:[&_.MuiTablePagination-root]:!text-white

        dark:[&_.MuiTablePagination-toolbar]:!bg-black
        dark:[&_.MuiTablePagination-selectLabel]:!text-white
        dark:[&_.MuiTablePagination-displayedRows]:!text-white
        dark:[&_.MuiTablePagination-select]:!text-white
        dark:[&_.MuiTablePagination-selectIcon]:!text-white

        [&_.MuiSvgIcon-root]:!text-gray-500
        dark:[&_.MuiSvgIcon-root]:!text-gray-300

        dark:[&_.MuiTablePagination-actions_.MuiIconButton-root]:!text-white
        dark:[&_.MuiTablePagination-actions_.Mui-disabled]:!opacity-30

        dark:[&_.MuiDataGrid-overlay]:!bg-black
      "
    />
  </Suspense>
</Paper>

<Menu
  anchorEl={anchorEl}
  open={Boolean(anchorEl)}
  onClose={handleMenuClose}
  onClick={(event) => event.stopPropagation()}
  anchorOrigin={{
    vertical: "bottom",
    horizontal: "right",
  }}
  transformOrigin={{
    vertical: "top",
    horizontal: "right",
  }}
  slotProps={{
    paper: {
      sx: {
        minWidth: 150,
        borderRadius: 2,
        backgroundColor: "background.paper",
        color: "text.primary",
      },
    },
  }}
>
  <MenuItem onClick={handleEditEmployee}>
    <ListItemIcon>
      <Pencil size={16} />
    </ListItemIcon>
    <ListItemText>Edit</ListItemText>
  </MenuItem>

  <MenuItem onClick={handleViewEmployee}>
    <ListItemIcon>
      <Eye size={16} />
    </ListItemIcon>
    <ListItemText>View</ListItemText>
  </MenuItem>

  <MenuItem
    onClick={handleDeleteEmployee}
    sx={{ color: "error.main" }}
  >
    <ListItemIcon sx={{ color: "error.main" }}>
      <Trash2 size={16} />
    </ListItemIcon>
    <ListItemText>Delete</ListItemText>
  </MenuItem>
</Menu>

      {/* <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
        
      > */}
      <Dialog
  open={open}
  onClose={handleCloseDialog}
  fullWidth
  maxWidth="sm"
>
        <form onSubmit={handleAddEmployee}>
          <DialogTitle>
            <div className="flex items-center justify-between ">
              <span>Add Employee</span>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close dialog"
              >
                <X size={20} />
              </button>
            </div>
          </DialogTitle>

          <DialogContent>
            <div className="mt-3 flex flex-col gap-6">
              <TextField
                label="First Name"
                fullWidth
                required
                value={form.firstName}
                onChange={(event) =>
                  setForm({
                    ...form,
                    firstName: event.target.value,
                  })
                }
                sx={{
    // Adjust inner input padding to control height
    '& .MuiInputBase-input': {
      paddingTop: '10px',
      paddingBottom: '10px',
      fontSize: '0.875rem',
    },
    // Re-center the resting label vertically
    '& .MuiInputLabel-root': {
      transform: 'translate(14px, 6px) scale(1)',
    },
    // Keep the shrunk (floating) label aligned properly
    '& .MuiInputLabel-shrink': {
      transform: 'translate(14px, -9px) scale(0.75)',
    },
  }}
              />

              <TextField
                label="Last Name"
                fullWidth
                required
                value={form.lastName}
                onChange={(event) =>
                  setForm({
                    ...form,
                    lastName: event.target.value,
                  })
                }
                             sx={{
    // Adjust inner input padding to control height
    '& .MuiInputBase-input': {
      paddingTop: '10px',
      paddingBottom: '10px',
      fontSize: '0.875rem',
    },
    // Re-center the resting label vertically
    '& .MuiInputLabel-root': {
      transform: 'translate(14px, 6px) scale(1)',
    },
    // Keep the shrunk (floating) label aligned properly
    '& .MuiInputLabel-shrink': {
      transform: 'translate(14px, -9px) scale(0.75)',
    },
  }}
              />

              <TextField
                label="Age"
                type="number"
                fullWidth
                required
                slotProps={{
                  htmlInput: { min: 1, max: 120 },
                }}
                value={form.age}
                onChange={(event) =>
                  setForm({
                    ...form,
                    age: event.target.value,
                  })
                }
                             sx={{
    // Adjust inner input padding to control height
    '& .MuiInputBase-input': {
      paddingTop: '10px',
      paddingBottom: '10px',
      fontSize: '0.875rem',
    },
    // Re-center the resting label vertically
    '& .MuiInputLabel-root': {
      transform: 'translate(14px, 6px) scale(1)',
    },
    // Keep the shrunk (floating) label aligned properly
    '& .MuiInputLabel-shrink': {
      transform: 'translate(14px, -9px) scale(0.75)',
    },
  }}
              />

                 <TextField
                label="Email"
                fullWidth
                required
                value={form.email}
                onChange={(event) =>
                  setForm({
                    ...form,
                    email: event.target.value,
                  })
                }
                             sx={{
    // Adjust inner input padding to control height
    '& .MuiInputBase-input': {
      paddingTop: '10px',
      paddingBottom: '10px',
      fontSize: '0.875rem',
    },
    // Re-center the resting label vertically
    '& .MuiInputLabel-root': {
      transform: 'translate(14px, 6px) scale(1)',
    },
    // Keep the shrunk (floating) label aligned properly
    '& .MuiInputLabel-shrink': {
      transform: 'translate(14px, -9px) scale(0.75)',
    },
  }}
              />
                 <TextField
                label="Location"
                fullWidth
                required
                value={form.location}
                onChange={(event) =>
                  setForm({
                    ...form,
                    location: event.target.value,
                  })
                }
                             sx={{
    // Adjust inner input padding to control height
    '& .MuiInputBase-input': {
      paddingTop: '10px',
      paddingBottom: '10px',
      fontSize: '0.875rem',
    },
    // Re-center the resting label vertically
    '& .MuiInputLabel-root': {
      transform: 'translate(14px, 6px) scale(1)',
    },
    // Keep the shrunk (floating) label aligned properly
    '& .MuiInputLabel-shrink': {
      transform: 'translate(14px, -9px) scale(0.75)',
    },
  }}
              />
                 <TextField
                label="Mobile Number"
                fullWidth
                required
                value={form.mobile}
                onChange={(event) =>
                  setForm({
                    ...form,
                    mobile: event.target.value,
                  })
                }
                             sx={{
    // Adjust inner input padding to control height
    '& .MuiInputBase-input': {
      paddingTop: '10px',
      paddingBottom: '10px',
      fontSize: '0.875rem',
    },
    // Re-center the resting label vertically
    '& .MuiInputLabel-root': {
      transform: 'translate(14px, 6px) scale(1)',
    },
    // Keep the shrunk (floating) label aligned properly
    '& .MuiInputLabel-shrink': {
      transform: 'translate(14px, -9px) scale(0.75)',
    },
  }}
              />

              <FormControl fullWidth>
                <Select
                  value={form.status}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      status: event.target
                        .value as Employee["status"],
                    })
                  }
                               sx={{
    // Adjust inner input padding to control height
    '& .MuiInputBase-input': {
      paddingTop: '10px',
      paddingBottom: '10px',
      fontSize: '0.875rem',
    },
    // Re-center the resting label vertically
    '& .MuiInputLabel-root': {
      transform: 'translate(14px, 6px) scale(1)',
    },
    // Keep the shrunk (floating) label aligned properly
    '& .MuiInputLabel-shrink': {
      transform: 'translate(14px, -9px) scale(0.75)',
    },
  }}
                >
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="inactive">Inactive</MenuItem>
                </Select>
              </FormControl>
            </div>
          </DialogContent>

          <DialogActions sx={{ padding: 3 }}>
            <Button
              onClick={() => setOpen(false)}
              color="inherit"
              size="small"
            >
              Cancel
            </Button>

            {/* <Button
              type="submit"
              variant="contained"
              size="small"
            >
              Save Employee
            </Button> */}
            <Button
  type="submit"
  variant="contained"
  size="small"
>
  {editingId !== null
    ? "Update Employee"
    : "Save Employee"}
</Button>
          </DialogActions>
        </form>
      </Dialog>
      <Dialog
  open={deleteOpen}
  onClose={() => setDeleteOpen(false)}
  fullWidth
  maxWidth="xs"
>
  <DialogTitle>
    Delete Employee
  </DialogTitle>

  <DialogContent>
    Are you sure you want to delete{" "}
    <strong>
      {selectedEmployee?.firstName}{" "}
      {selectedEmployee?.lastName}
    </strong>
    ?
  </DialogContent>

  <DialogActions>
    <Button
      onClick={() => setDeleteOpen(false)}
      color="inherit"
    >
      Cancel
    </Button>

    <Button
      onClick={confirmDeleteEmployee}
      color="error"
      variant="contained"
    >
      Delete
    </Button>
  </DialogActions>
</Dialog>
    <Dialog
  open={openView}
  onClose={() => setOpenView(false)}
  fullWidth
  maxWidth="sm"
>
  <DialogTitle>
    <div className="flex items-center justify-between">
      <span className="text-lg font-semibold">
        Employee Details
      </span>

      <button
        onClick={() => setOpenView(false)}
        aria-label="Close dialog"
        className="rounded-full p-1 hover:bg-gray-100
                   dark:hover:bg-slate-700"
      >
        <X size={20} />
      </button>
    </div>
  </DialogTitle>

  <DialogContent dividers>

    
    <div className="flex items-center gap-4 pb-5">

      
      {/* <div
        className="flex h-16 w-16 shrink-0 items-center
                   justify-center rounded-full
                   bg-blue-100 text-xl font-semibold
                   text-blue-700 dark:bg-blue-900
                   dark:text-blue-200"
      >
        {selectedEmployee?.firstName.charAt(0)}
        {selectedEmployee?.lastName.charAt(0)}
      </div> */}
      
        <div className="group relative bg-gray-300 rounded-full mb-10 w-[120px] h-[120px] shrink-0">
      
      
            <Image
              src="/profile_pic_0.png"
              alt="Profile picture"
              width={200}
              height={200}
              className="
                absolute
                -top-[18px]
                left-1/2
                -translate-x-1/2
                w-[200px]
                
                lg:w-[230px]
                h-[200px]
                max-w-none
                object-contain
              "
            />
        
      
      
      
         
      
        </div>

     
      <div>
        <h2 className="text-xl font-semibold">
          {selectedEmployee?.firstName}{" "}
          {selectedEmployee?.lastName}
        </h2>

        <p className="text-sm text-gray-500 dark:text-gray-400">
          Employee ID: {selectedEmployee?.id}
        </p>

        {selectedEmployee && (
          <span
            className={`mt-2 inline-flex rounded-full
                        px-3 py-1 text-xs font-semibold ${
              selectedEmployee.status === "active"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {selectedEmployee.status === "active"
              ? "Active"
              : "Inactive"}
          </span>
        )}
      </div>
    </div>

    
    <div className="flex flex-col">

      {[
        {
          label: "First Name",
          value: selectedEmployee?.firstName,
        },
        {
          label: "Last Name",
          value: selectedEmployee?.lastName,
        },
        {
          label: "Age",
          value: selectedEmployee
            ? `${selectedEmployee.age} Years`
            : undefined,
        },
        {
          label: "Email",
          value: selectedEmployee?.email,
        },
        {
          label: "Location",
          value: selectedEmployee?.location,
        },
        {
          label: "Mobile",
          value: selectedEmployee?.mobile,
        },
      ].map((item) => (
        <div
          key={item.label}
          className="grid grid-cols-[110px_minmax(0,1fr)]
                     sm:grid-cols-[150px_minmax(0,1fr)]
                     items-center gap-3 border-t
                     border-gray-200 py-3
                     dark:border-slate-700"
        >
          <span className="text-sm text-gray-500
                           dark:text-gray-400">
            {item.label}
          </span>

          <span className="break-words text-sm font-medium
                           text-gray-900 dark:text-gray-100">
            {item.value ?? "—"}
          </span>
        </div>
      ))}

    </div>
  </DialogContent>

  {/* <DialogActions sx={{ padding: 2 }}>
    <Button
      onClick={() => setOpenView(false)}
      variant="contained"
      size="small"
    >
      Close
    </Button>
  </DialogActions> */}
</Dialog>
    </div>
  );
}


