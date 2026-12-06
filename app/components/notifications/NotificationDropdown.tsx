"use client";

import Link from "next/link";

import {
  Bell,
  BellOff,
  CheckCheck,
  ArrowRight,
  X,
} from "lucide-react";

import { useNotifications } from
  "@/app/context/NotificationContext";


interface NotificationDropdownProps {

  onClose: () => void;

}


export default function NotificationDropdown({
  onClose,
}: NotificationDropdownProps) {


  const {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
  } = useNotifications();


  const recentNotifications = [...notifications]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    )
    .slice(0, 5);


  return (

    <div className="w-[360px] max-w-full">


      {/* Dropdown Header */}
      <div className="
        flex flex-wrap
        items-center
        justify-between
        gap-2
        p-4
        border-b
        border-gray-200
        dark:border-white/10
      ">

        <div>

          <h2 className="font-semibold">
            Notifications
          </h2>

          <p className="text-xs text-gray-500 dark:text-gray-400">

            {unreadCount} unread notifications

          </p>

        </div>


        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
            className="flex min-h-11 cursor-pointer items-center gap-1 text-xs text-blue-600 disabled:cursor-not-allowed disabled:opacity-50 dark:text-blue-400"
          >
            <CheckCheck size={16} aria-hidden />
            Mark all as read
          </button>
          <button
            type="button"
            aria-label="Close notifications"
            onClick={onClose}
            className="grid size-11 shrink-0 place-items-center rounded-lg hover:bg-secondary/10 focus-visible:outline-2 focus-visible:outline-secondary"
          >
            <X size={18} aria-hidden />
          </button>
        </div>

      </div>


      {/* Notification List */}
      <div className="
        max-h-[350px]
        overflow-y-auto
        divide-y
        divide-gray-200
        dark:divide-white/10
      ">


        {recentNotifications.length === 0 ? (

          <div className="
            flex
            flex-col
            items-center
            gap-2
            p-8
          ">

            <BellOff
              size={32}
              className="text-gray-400"
            />

            <p className="text-sm text-gray-500">

              No notifications available

            </p>

          </div>

        ) : (

          recentNotifications.map((notification) => (

            <button
              type="button"
              key={notification.id}
              onClick={() =>
                markAsRead(notification.id)
              }
              className={`
                flex
                items-start
                gap-3
                p-3
                w-full
                text-left
                cursor-pointer
                transition-colors
                hover:bg-gray-100
                dark:hover:bg-white/10

                ${notification.isRead
                  ? ""
                  : "bg-blue-50/60 dark:bg-blue-500/5"
                }
              `}
            >

              {/* Notification Icon */}
              <span className="
                w-9
                h-9
                shrink-0
                rounded-full
                flex
                items-center
                justify-center
                bg-blue-100
                text-blue-600
                dark:bg-blue-500/15
                dark:text-blue-400
              ">

                <Bell size={18} />

              </span>


              {/* Notification Content */}
              <span className="flex-1 min-w-0">

                <span className="
                  block
                  text-sm
                  font-medium
                  break-words
                ">

                  {notification.title}

                </span>


                <span className="
                  block
                  text-xs
                  text-gray-500
                  dark:text-gray-400
                  mt-1
                  line-clamp-2
                ">

                  {notification.message}

                </span>


                <span className="
                  block
                  text-xs
                  text-gray-400
                  mt-2
                  capitalize
                ">

                  {notification.category}

                </span>

              </span>


              {!notification.isRead && (

                <span className="
                  w-2
                  h-2
                  rounded-full
                  bg-blue-500
                  shrink-0
                  mt-2
                " />

              )}

            </button>

          ))

        )}

      </div>


      {/* Dropdown Footer */}
      <div className="
        p-3
        border-t
        border-gray-200
        dark:border-white/10
      ">

        <Link
          href="/notifications"
          onClick={onClose}
          className="
            flex
            items-center
            justify-center
            gap-2
            text-sm
            font-medium
            text-blue-600
            dark:text-blue-400
          "
        >

          View all notifications

          <ArrowRight size={16} />

        </Link>

      </div>

    </div>

  );

}
