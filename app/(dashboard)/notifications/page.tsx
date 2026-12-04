// "use client";

// import { Bell } from "lucide-react";
// import { useState } from "react";
// import type { Notification, NotificationStatusFilter,
//   NotificationCategoryFilter, } from "../type/notification";
// import { notificationData } from "@/app/data/notificationData";
// import NotificationCard from "../components/notifications/NotificationCard";
// import NotificationStats from "../components/notifications/NotificationStats";
// import { CheckCheck } from "lucide-react";

// export default function NotificationPage() {
//     const [notifications,setNotifications] = useState<Notification[]>(notificationData)

//     // Search state
// const [search, setSearch] = useState("");


// // Read / Unread filter
// const [statusFilter, setStatusFilter] =
//   useState<NotificationStatusFilter>("all");


// // Category filter
// const [categoryFilter, setCategoryFilter] =
//   useState<NotificationCategoryFilter>("all");


//     const totalCount = notifications.length;
//  const unreadCount = notifications.filter(
//   (notification) => !notification.isRead
// ).length;
//  const readCount = notifications.filter(
//   (notification) => notification.isRead
// ).length;


// // const searchTerm = search.trim().toLowerCase();

// // const filteredNotifications = notifications.filter(
// //   (notification) => {

// //     const matchesSearch =
// //       notification.title
// //         .toLowerCase()
// //         .includes(searchTerm)

// //       ||

// //       notification.message
// //         .toLowerCase()
// //         .includes(searchTerm);

// //         const matchesStatus =
// //   statusFilter === "all"

// //   ||

// //   (statusFilter === "read" && notification.isRead)

// //   ||

// //   (statusFilter === "unread" && !notification.isRead);

// //     return matchesSearch;

// //   }
// // );

// const searchTerm = search.trim().toLowerCase();


// const filteredNotifications = notifications.filter(
//   (notification) => {

//     // 1. Search filter
//     const matchesSearch =
//       notification.title
//         .toLowerCase()
//         .includes(searchTerm)

//       ||

//       notification.message
//         .toLowerCase()
//         .includes(searchTerm);


//     // 2. Status filter
//     const matchesStatus =
//       statusFilter === "all"

//       ||

//       (statusFilter === "read" &&
//         notification.isRead)

//       ||

//       (statusFilter === "unread" &&
//         !notification.isRead);


//     // 3. Category filter
//     const matchesCategory =
//       categoryFilter === "all"

//       ||

//       notification.category === categoryFilter;


//     // 4. Combine all conditions
//     return (
//       matchesSearch &&
//       matchesStatus &&
//       matchesCategory
//     );

//   }
// );
// const markAsRead = (id:string) => {
//     setNotifications((prev) => 
//         prev.map((pre) => pre.id === id ? {...pre,isRead:true} : pre)
//     )

// }
// const markAsUnRead = (id:string) => {
//     setNotifications((prev) => 
//         prev.map((pre) => pre.id === id ? {...pre,isRead:false} : pre)
//     )

// }

// const markAllAsRead = () => {
//     setNotifications((prev) => 
//         prev.map((pre) => ({ ...pre ,isRead:true})))
// }
// // const markAllAsRead = () => {

// //   setNotifications((prev) =>
// //     prev.map((notification) => ({
// //       ...notification,
// //       isRead: true,
// //     }))
// //   );

// // };

//   return (
//     <div className="w-full min-w-0 p-4 md:p-6 lg:p-8">

      
//       <div className="mb-6">
//         <h1 className="text-2xl font-semibold">
//           Notifications
//         </h1>

//         <p className="text-sm text-gray-500 dark:text-gray-400">
//           Stay updated with your workplace activities.
//         </p>
//       </div>

      
//       <div className="
//         bg-white
//         dark:bg-slate-700/20
//         border
//         border-gray-200
//         dark:border-white/15
//         rounded-lg
//         divide-y
//         divide-gray-200
//         dark:divide-white/10
//         flex
//         justify-end
        
//       ">

//        <button
//           type="button"
//           onClick={markAllAsRead}
//           disabled={unreadCount === 0}
//           className="
//             flex
            
            
//             gap-2
//             px-4
//             py-2
//             rounded-md
//             border
//             border-gray-300
//             dark:border-white/15
//             text-sm
//             hover:bg-gray-100
//             dark:hover:bg-white/5
//             cursor-pointer
//             disabled:opacity-50
//             disabled:cursor-not-allowed
//           "
//         >
//           <CheckCheck size={18} />

//           Mark all as read

//         </button>    

//       </div>

//  <input
//   type="text"
//   placeholder="Search notifications..."
//   value={search}
//   onChange={(e) => setSearch(e.target.value)}
//   className="w-full border rounded-md p-3 mb-4"
// />
// <select
//   value={categoryFilter}
//   onChange={(e) =>
//     setCategoryFilter(
//       e.target.value as NotificationCategoryFilter
//     )
//   }
//   className="border rounded-md p-2"
// >
//   <option value="all">All categories</option>
//   <option value="leave">Leave</option>
//   <option value="attendance">Attendance</option>
//   <option value="payroll">Payroll</option>
//   <option value="project">Project</option>
//   <option value="task">Task</option>
//   <option value="meeting">Meeting</option>
//   <option value="announcement">Announcement</option>
// </select>
     
//       <NotificationStats
//         totalCount={totalCount}
//         unreadCount={unreadCount}
//         readCount={readCount}
//       />
//       <div className="flex gap-3 mb-4">

//   <button onClick={() => setStatusFilter("all")}>
//     All
//   </button>

//   <button onClick={() => setStatusFilter("unread")}>
//     Unread
//   </button>

//   <button onClick={() => setStatusFilter("read")}>
//     Read
//   </button>

// </div>
// <div className="flex flex-col flex-1 overflow-y-auto min-h-0 ">
//         {filteredNotifications.map((notification) => (

//         //   <div
//         //     key={notification.id}
//         //     className="
//         //       flex
//         //       items-start
//         //       gap-3
//         //       p-4
//         //       hover:bg-gray-50
//         //       dark:hover:bg-white/5
//         //       transition-colors
//         //     "
//         //   >

       
//         //     <div className="
//         //       flex
//         //       items-center
//         //       justify-center
//         //       w-10
//         //       h-10
//         //       shrink-0
//         //       rounded-full
//         //       bg-blue-100
//         //       text-blue-600
//         //       dark:bg-blue-500/15
//         //       dark:text-blue-400
//         //     ">
//         //       <Bell size={20} />
//         //     </div>

           
//         //     <div className="flex-1 min-w-0">

//         //       <h2 className="font-medium break-words">
//         //         {notification.title}
//         //       </h2>

//         //       <p className="
//         //         text-sm
//         //         text-gray-500
//         //         dark:text-gray-400
//         //         break-words
//         //         mt-1
//         //       ">
//         //         {notification.message}
//         //       </p>

//         //       <p className="text-xs text-gray-400 mt-2">
//         //         {notification.category}
//         //       </p>

//         //     </div>

//         //     {!notification.isRead && (
//         //       <span className="
//         //         w-2
//         //         h-2
//         //         rounded-full
//         //         bg-blue-500
//         //         shrink-0
//         //         mt-2
//         //       " />
//         //     )}

//         //   </div>
//         <NotificationCard key = {notification.id} notification={notification}  onRead={markAsRead}
//   onUnread={markAsUnRead}/>

//         ))}
// </div>
//       </div>
    
//   );
// }



"use client";

import { useState } from "react";

import {
  CheckCheck,
  SearchX,
} from "lucide-react";

import NotificationCard from
  "@/app/components/notifications/NotificationCard";

import NotificationStats from
  "@/app/components/notifications/NotificationStats";

import NotificationFilters from
  "@/app/components/notifications/NotificationFilters";

import { notificationData } from
  "@/app/data/notificationData";

import type {
  Notification,
  NotificationStatusFilter,
  NotificationCategoryFilter,
} from "@/app/type/notification";
import { useNotifications } from "@/app/context/NotificationContext";


export default function NotificationPage() {



  // const [notifications, setNotifications] =
  //   useState<Notification[]>(notificationData);



  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] =
    useState<NotificationStatusFilter>("all");

  const [categoryFilter, setCategoryFilter] =
    useState<NotificationCategoryFilter>("all");

    const {
  notifications,
  totalCount,
  unreadCount,
  readCount,
  markAsRead,
  markAsUnread,
  markAllAsRead,
  deleteNotification,
} = useNotifications();



  // const totalCount = notifications.length;

  // const unreadCount = notifications.filter(
  //   (notification) => !notification.isRead
  // ).length;

  // const readCount = totalCount - unreadCount;



  // const markAsRead = (id: string) => {

  //   setNotifications((prev) =>
  //     prev.map((notification) =>
  //       notification.id === id
  //         ? { ...notification, isRead: true }
  //         : notification
  //     )
  //   );

  // };


  
  // const markAsUnread = (id: string) => {

  //   setNotifications((prev) =>
  //     prev.map((notification) =>
  //       notification.id === id
  //         ? { ...notification, isRead: false }
  //         : notification
  //     )
  //   );

  // };


  
  // const markAllAsRead = () => {

  //   setNotifications((prev) =>
  //     prev.map((notification) => ({
  //       ...notification,
  //       isRead: true,
  //     }))
  //   );

  // };



  const clearFilters = () => {

    setSearch("");
    setStatusFilter("all");
    setCategoryFilter("all");

  };


 
  const searchTerm = search.trim().toLowerCase();



  const filteredNotifications = notifications.filter(
    (notification) => {

      const matchesSearch =
        notification.title
          .toLowerCase()
          .includes(searchTerm)

        ||

        notification.message
          .toLowerCase()
          .includes(searchTerm);


      const matchesStatus =
        statusFilter === "all"

        ||

        (statusFilter === "read" &&
          notification.isRead)

        ||

        (statusFilter === "unread" &&
          !notification.isRead);


      const matchesCategory =
        categoryFilter === "all"

        ||

        notification.category === categoryFilter;


      return (
        matchesSearch &&
        matchesStatus &&
        matchesCategory
      );

    }
  );

  // const deleteNotification = (id:string) =>{
  //   setNotifications((prev) => prev.filter((notefication) => notefication.id !== id)
  // )}


  return (
    <div className="w-full min-w-0 p-4 md:p-6">


     
      <div className="
        flex
        flex-col
        sm:flex-row
        sm:items-center
        sm:justify-between
        gap-4
        mb-6
      ">

        <div>

          <h1 className="text-2xl font-semibold">
            Notifications
          </h1>

          <p className="
            text-sm
            text-gray-500
            dark:text-gray-400
          ">
            Stay updated with your workplace activities.
          </p>

        </div>


        <button
          type="button"
          onClick={markAllAsRead}
          disabled={unreadCount === 0}
          className="
            flex
            items-center
            justify-center
            gap-2
            px-4
            py-2
            rounded-md
            border
            border-gray-300
            dark:border-white/15
            text-sm
            cursor-pointer
            hover:bg-gray-100
            dark:hover:bg-white/5
            disabled:opacity-50
            disabled:cursor-not-allowed
          "
        >
          <CheckCheck size={18} />

          Mark all as read

        </button>

      </div>


     
      <NotificationStats
        totalCount={totalCount}
        unreadCount={unreadCount}
        readCount={readCount}
      />


     
      <NotificationFilters
        search={search}
        statusFilter={statusFilter}
        categoryFilter={categoryFilter}
        totalCount={totalCount}
        unreadCount={unreadCount}
        readCount={readCount}
        
        onSearchChange={setSearch}
        onStatusChange={setStatusFilter}
        onCategoryChange={setCategoryFilter}
        onClearFilters={clearFilters}
      />


  
      <p
        aria-live="polite"
        className="
          text-sm
          text-gray-500
          dark:text-gray-400
          mb-3
        "
      >
        Showing {filteredNotifications.length} of{" "}
        {totalCount} notifications
      </p>


     
      <div className="flex flex-col gap-3">

        {filteredNotifications.length === 0 ? (

          <div className="
            flex
            flex-col
            items-center
            justify-center
            gap-3
            p-10
            text-center
            rounded-lg
            border
            border-gray-200
            dark:border-white/15
            bg-white
            dark:bg-slate-700/20
          ">

            <SearchX
              size={40}
              className="text-gray-400"
            />

            <h2 className="font-semibold">
              No notifications found
            </h2>

            <p className="
              text-sm
              text-gray-500
              dark:text-gray-400
            ">
              Try changing your search or filters.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="
                px-4
                py-2
                rounded-md
                bg-blue-600
                text-white
                text-sm
                cursor-pointer
              "
            >
              Clear filters
            </button>

          </div>

        ) : (

          filteredNotifications.map((notification) => (

            <NotificationCard
              key={notification.id}
              notification={notification}
              onRead={markAsRead}
              onDelete={deleteNotification}
              onUnread={markAsUnread}
            />

          ))

        )}

      </div>

    </div>
  );
}
