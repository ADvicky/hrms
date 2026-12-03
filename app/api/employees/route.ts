import { NextResponse } from "next/server";

import { withAuthApi } from "@/lib/middleware/withAuthApi";


export const GET = withAuthApi(
  async (request, session) => {

    const employees = [
      {
        id: 1,
        name: "Arun",
        department: "HR",
      },
      {
        id: 2,
        name: "Priya",
        department: "IT",
      },
    ];

    return NextResponse.json({
      message: "Employees fetched successfully",
      requestedBy: session.user.name,
      data: employees,
    });

  }
);