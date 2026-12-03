"use client"

import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import ManagementTabs from '../../components/ManagementTabs';
import {
  LayoutDashboard,
  BriefcaseBusiness,
  UsersRound,
  CalendarDays,
  FileCheck,
  UserRoundPlus,
  Settings,
  UserRoundCheck,
  ArrowDown,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

import DashboardKpiCards from '../../components/DashboardKpiCards';
const tabs = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Job Openings", icon: BriefcaseBusiness },
  { name: "Candidates", icon: UsersRound },
  { name: "Interviews", icon: CalendarDays },
  { name: "Offers", icon: FileCheck },
  { name: "Onboarding", icon: UserRoundPlus },
  { name: "Settings", icon: Settings },
];

const cards = [
  {
    title: "Open Positions",
    value: 12,
    icon: BriefcaseBusiness,
  },
  {
    title: "Total Candidates",
    value: 85,
    icon: UsersRound,
  },
  {
    title: "Interviews Scheduled",
    value: 18,
    icon: CalendarDays,
  },
  {
    title: "Offers Released",
    value: 8,
    icon: FileCheck,
  },

];

function Recruitment() {
      const [value, setValue] = useState(0);
      const [isOpen, setIsOpen] = useState(false);

  return (
    <div className='w-full'>
        <div className='p-2 py-10 gap-2 flex flex-col'>
         <ManagementTabs
          tabs={tabs}
        value={value}
        onChange={setValue}
         />
         <DashboardKpiCards cards={cards} />
         <div className='flex gap-4 '>
            <div className='w-full min-w-0 bg-white dark:bg-black'>
                <div className="flex items-center justify-between">
  <h1 className="font-semibold">Hiring Funnel</h1>

  <div className="relative w-fit">
    <select
      onClick={() => setIsOpen((prev) => !prev)}
      onBlur={() => setIsOpen(false)}
      onChange={() => setIsOpen(false)}
      className="
        appearance-none
        border border-gray-300
        text-sm
        py-1.5 pl-3 pr-9
        rounded-md
        cursor-pointer
        outline-none
        dark:bg-gray-800
        dark:border-white/15
      "
    >
      <option>Last 7 days</option>
      <option>Last 30 days</option>
      <option>Last 60 days</option>
      <option>Last 90 days</option>
    </select>

    <ChevronDown
      size={18}
      className={`
        absolute
        right-2
        top-1/2
        -translate-y-1/2
        pointer-events-none
        transition-transform
        duration-300
        ${isOpen ? "rotate-180" : "rotate-0"}
      `}
    />
  </div>
</div>

            </div>
            <div className='w-full min-w-0 bg-white dark:bg-black'>
                <div>
                    <h1>Hirring Funnel</h1>
                </div>

            </div>
            <div className='w-full min-w-0 bg-white dark:bg-black'>
                <div>
                    <h1>Hirring Funnel</h1>
                </div>

            </div>

         </div>
        </div>
        </div>
  )
}

export default Recruitment