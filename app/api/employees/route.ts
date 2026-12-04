// import { NextResponse } from "next/server";

// import { withAuthApi } from "@/lib/middleware/withAuthApi";


// export const GET = withAuthApi(
//   async (request, session) => {

//     const employees = [
//       {
//         id: 1,
//         name: "Arun",
//         department: "HR",
//       },
//       {
//         id: 2,
//         name: "Priya",
//         department: "IT",
//       },
//     ];

//     return NextResponse.json({
//       message: "Employees fetched successfully",
//       requestedBy: session.user.name,
//       data: employees,
//     });

//   }
// );


import { NextResponse } from "next/server";

import { withAuthApi } from "@/lib/middleware/withAuthApi";

import {
  getPyApi,
  postPyApi,
} from "@/app/lib/api/pythonApi";


// GET EMPLOYEES
export const GET = withAuthApi(

  async (request, context) => {

    const data = await getPyApi(

      "employees",

      context.accessToken

    );

    return NextResponse.json(data);

  },

  {
    roles: ["admin", "hr"],
    permissions: ["employees"],
  }

);


// CREATE EMPLOYEE
export const POST = withAuthApi(

  async (request, context) => {

    const body = await request.json();

    const data = await postPyApi(

      "employees",

      body,

      context.accessToken

    );

    return NextResponse.json(data, {
      status: 201,
    });

  },

  {
    roles: ["admin", "hr"],
    permissions: ["employees"],
  }

);