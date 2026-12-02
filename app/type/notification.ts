export type NotificationCategory =
  | "leave"
  | "attendance"
  | "payroll"
  | "project"
  | "task"
  | "meeting"
  | "announcement"
//   | "system";

export interface Notification {
  id: string;
//   userId: string;
  title: string;
  message: string;
  category: NotificationCategory;
  isRead: boolean;
  createdAt: string;
  link?: string;
}

export type NotificationStatusFilter =
  | "all"
  | "read"
  | "unread";

export type NotificationCategoryFilter =
  | "all"
  | NotificationCategory;
