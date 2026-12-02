import type { Notification } from "@/app/type/notification";

export const notificationData: Notification[] = [
  {
    id: "1",
    title: "Leave request approved",
    message: "Your leave request has been approved by HR.",
    category: "leave",
    isRead: false,
    createdAt: "2026-11-30T09:30:00",
  },
  {
    id: "2",
    title: "Attendance reminder",
    message: "You have missed your check-out yesterday.",
    category: "attendance",
    isRead: false,
    createdAt: "2026-11-30T09:00:00",
  },
  {
    id: "3",
    title: "New task assigned",
    message: "A new task has been assigned to you.",
    category: "task",
    isRead: false,
    createdAt: "2026-11-30T08:30:00",
  },
  {
    id: "4",
    title: "Payslip available",
    message: "Your November payslip is available.",
    category: "payroll",
    isRead: true,
    createdAt: "2026-11-29T10:00:00",
  },
  {
    id: "5",
    title: "Company announcement",
    message: "The updated holiday calendar is available.",
    category: "announcement",
    isRead: true,
    createdAt: "2026-11-29T09:00:00",
  },
  {
  id: "6",
  title: "Team meeting scheduled",
  message: "Your team meeting is scheduled for tomorrow.",
  category: "meeting",
  isRead: false,
  createdAt: "2026-11-30T11:00:00",
}
];