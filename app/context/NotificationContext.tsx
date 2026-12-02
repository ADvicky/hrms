"use client"

import { createContext,useContext,useState } from "react"
import type { ReactNode } from "react"
import type { Notification } from "@/app/type/notification";
import { notificationData } from "@/app/data/notificationData";


interface NotificationContextType {

  notifications: Notification[];

  totalCount: number;

  unreadCount: number;

  readCount: number;

  markAsRead: (id: string) => void;

  markAsUnread: (id: string) => void;

  markAllAsRead: () => void;

  deleteNotification: (id: string) => void;

}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)


export function NotificationProvider({
    children
}:{children:ReactNode}){

    const [notifications,setNotifications] = useState<Notification[]>(notificationData)
     const totalCount = notifications.length;


  const unreadCount = notifications.filter(
    (notification) => !notification.isRead
  ).length;


  const readCount = totalCount - unreadCount;


  const markAsRead = (id: string) => {

  setNotifications((prev) =>
    prev.map((notification) =>
      notification.id === id
        ? { ...notification, isRead: true }
        : notification
    )
  );

};


const markAsUnread = (id: string) => {

  setNotifications((prev) =>
    prev.map((notification) =>
      notification.id === id
        ? { ...notification, isRead: false }
        : notification
    )
  );

};


const markAllAsRead = () => {

  setNotifications((prev) =>
    prev.map((notification) => ({
      ...notification,
      isRead: true,
    }))
  );

};


const deleteNotification = (id: string) => {

  setNotifications((prev) =>
    prev.filter(
      (notification) => notification.id !== id
    )
  );

};

  return(
    <NotificationContext.Provider
    value={{
         notifications,
      totalCount,
      unreadCount,
      readCount,
      markAsRead,
      markAsUnread,
      markAllAsRead,
      deleteNotification,
    }}
    
    >
        {children}
    </NotificationContext.Provider>
  )

}

export function useNotifications() {

  const context = useContext(NotificationContext);

  if (context === undefined) {

    throw new Error(
      "useNotifications must be used within NotificationProvider"
    );

  }

  return context;

}