"use client";

import { useNotifications } from "@/app/context/NotificationContext";

export function useNotification() {
  return useNotifications();
}