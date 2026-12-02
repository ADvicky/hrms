"use client";

import { useState } from "react";

import type { MouseEvent } from "react";

import { Bell } from "lucide-react";

import {
  Badge,
  IconButton,
  Popover,
} from "@mui/material";

import { useNotifications } from
  "@/app/context/NotificationContext";

import NotificationDropdown from
  "./NotificationDropdown";


export default function NotificationBell() {


  // 1. Get shared unread count
  const { unreadCount } = useNotifications();


  // 2. Dropdown anchor state
  const [anchorEl, setAnchorEl] =
    useState<HTMLButtonElement | null>(null);


  // 3. Check dropdown status
  const open = Boolean(anchorEl);


  // 4. Open dropdown
  const handleOpen = (
    event: MouseEvent<HTMLButtonElement>
  ) => {

    setAnchorEl(event.currentTarget);

  };


  // 5. Close dropdown
  const handleClose = () => {

    setAnchorEl(null);

  };


  return (

    <>

      {/* Notification Bell */}
      <IconButton
        onClick={handleOpen}
        aria-label={`${unreadCount} unread notifications`}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={
          open ? "notification-popover" : undefined
        }
      >

        <Badge
          badgeContent={unreadCount}
          color="error"
          max={99}
        >

          <Bell size={22} />

        </Badge>

      </IconButton>


      {/* Notification Dropdown */}
      <Popover
        id="notification-popover"
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}

        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}

        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}

        slotProps={{
          paper: {
            role: "dialog",
            "aria-label": "Notifications",
            sx: {
              mt: 1,
              borderRadius: 2,
              width: 360,
              maxWidth: "calc(100vw - 32px)",
            },
          },
        }}
      >

        <NotificationDropdown
          onClose={handleClose}
        />

      </Popover>

    </>

  );

}