import { Search, X } from "lucide-react";

import type {
  NotificationStatusFilter,
  NotificationCategoryFilter,
} from "@/app/type/notification";


interface NotificationFiltersProps {

  search: string;

  statusFilter: NotificationStatusFilter;

  categoryFilter: NotificationCategoryFilter;

  totalCount: number;

  unreadCount: number;

  readCount: number;

  onSearchChange: (value: string) => void;

  onStatusChange: (
    value: NotificationStatusFilter
  ) => void;

  onCategoryChange: (
    value: NotificationCategoryFilter
  ) => void;

  onClearFilters: () => void;


}


export default function NotificationFilters({
  search,
  statusFilter,
  categoryFilter,
  totalCount,
  unreadCount,
  readCount,
  onSearchChange,
  onStatusChange,
  onCategoryChange,
  onClearFilters,

}: NotificationFiltersProps) {


  const tabs: {
    label: string;
    value: NotificationStatusFilter;
    count: number;
  }[] = [
    {
      label: "All",
      value: "all",
      count: totalCount,
    },
    {
      label: "Unread",
      value: "unread",
      count: unreadCount,
    },
    {
      label: "Read",
      value: "read",
      count: readCount,
    },
  ];


  return (
    <div className="
      flex
      flex-col
      gap-4
      mb-6
    ">

  
      <div className="
        flex
        flex-wrap
        items-center
        gap-2
      ">

        {tabs.map((tab) => (

          <button
            key={tab.value}
            type="button"
            aria-pressed={statusFilter === tab.value}
            onClick={() => onStatusChange(tab.value)}
            className={`
              px-4
              py-2
              rounded-md
              text-sm
              font-medium
              cursor-pointer
              transition-colors

              ${statusFilter === tab.value
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-600 dark:bg-white/5 dark:text-gray-300"
              }
            `}
          >

            {tab.label} ({tab.count})

          </button>

        ))}

      </div>


     
      <div className="
        flex
        flex-col
        md:flex-row
        gap-3
      ">

        <div className="relative flex-1 min-w-0">

          <Search
            size={18}
            className="
              absolute
              left-3
              top-1/2
              -translate-y-1/2
              text-gray-400
              pointer-events-none
            "
          />

          <input
            type="text"
            aria-label="Search notifications"
            placeholder="Search notifications..."
            value={search}
            onChange={(e) =>
              onSearchChange(e.target.value)
            }
            className="
              w-full
              pl-10
              pr-10
              py-2.5
              rounded-md
              border
              border-gray-200
              dark:border-white/15
              bg-white
              dark:bg-slate-700/20
              outline-none
              focus:border-blue-500
              text-sm
            "
          />

          {search && (

            <button
              type="button"
              aria-label="Clear search"
              onClick={() => onSearchChange("")}
              className="
                absolute
                right-3
                top-1/2
                -translate-y-1/2
                text-gray-400
                cursor-pointer
              "
            >
              <X size={16} />
            </button>

          )}

        </div>


        {/* Category Dropdown */}
        <select
          aria-label="Notification category"
          value={categoryFilter}
          onChange={(e) =>
            onCategoryChange(
              e.target.value as NotificationCategoryFilter
            )
          }
          className="
            w-full
            md:w-48
            px-3
            py-2.5
            rounded-md
            border
            border-gray-200
            dark:border-white/15
            bg-white
            dark:bg-slate-800
            text-sm
            outline-none
            cursor-pointer
          "
        >

          <option value="all">All categories</option>
          <option value="leave">Leave</option>
          <option value="attendance">Attendance</option>
          <option value="payroll">Payroll</option>
          <option value="project">Project</option>
          <option value="task">Task</option>
          <option value="meeting">Meeting</option>
          <option value="announcement">Announcement</option>

        </select>


        {/* Clear Filters */}
        <button
          type="button"
          onClick={onClearFilters}
          className="
            px-4
            py-2
            rounded-md
            border
            border-gray-200
            dark:border-white/15
            text-sm
            whitespace-nowrap
            cursor-pointer
            hover:bg-gray-100
            dark:hover:bg-white/5
          "
        >
          Clear filters
        </button>

      </div>

    </div>
  );
}