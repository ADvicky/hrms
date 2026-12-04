"use client";

import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import type { LucideIcon } from "lucide-react";

type Tab = {
  name: string;
  icon?: LucideIcon;
};

interface ManagementTabsProps {
  tabs: Tab[];
  value: number;
  onChange: (value: number) => void;
  
}


function ManagementTabs({
  tabs,
  value,
  onChange,
}: ManagementTabsProps) {

  return (
    <Tabs
      value={value}
      onChange={(_, newValue: number) => onChange(newValue)}
      variant="scrollable"
      scrollButtons="auto"
      aria-label="Management tabs"
       sx={{
          minHeight: 42,

          "& .MuiTabs-indicator": {
            display: "none",
          },

          "& .MuiTabs-flexContainer": {
            gap: "8px",
          },

          "& .MuiTab-root": {
            textTransform: "none",
            minHeight: 4,
            fontSize: "14px",
            fontWeight: 600,
            // borderRadius: "10px",
            color: "var(--color-slate-muted)",
            padding: "5px 20px",
            
          },

          "& .MuiTab-root.Mui-selected": {
  // backgroundColor: "#d1fae5",
  color: "var(--color-action-green)",
  position: "relative",

  "&::after": {
    content: '""',
    position: "absolute",
    bottom: 0,

    width: "80%",
    height: "3px",
    backgroundColor: "var(--color-action-green)",
    borderRadius: "4px",
  },
},
        }}
    >
           {tabs.map((tab, index) => {
        const Icon = tab.icon;

        return (
          <Tab
            key={tab.name}
            value={index}
            label={tab.name}
            icon={Icon ? <Icon size={18} /> : undefined}
            iconPosition="start"
          />
        );
      })}
    </Tabs>
  );
}

export default ManagementTabs;