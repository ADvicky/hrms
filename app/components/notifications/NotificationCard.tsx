import {
  CalendarCheck,
  Clock,
  Wallet,
  FolderKanban,
  ClipboardList,
  CalendarDays,
  Megaphone,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import type {
  Notification,
  NotificationCategory,
} from "@/app/type/notification";
import { useState } from "react";
import type { MouseEvent } from "react";

import {
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Divider,
    Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from "@mui/material";

import {
  MoreVertical,
  Mail,
  MailOpen,
  Trash2,
} from "lucide-react";


// interface NotificationCardProps {
//   notification: Notification;
//   onRead:(id:string) => void
//   onUnread:(id:string) => void
//   onDelete:(id:string) => void
// }


const categoryConfig: Record<
  NotificationCategory,
  {
    icon: LucideIcon;
    color: string;
    background: string;
  }
> = {
  leave: {
    icon: CalendarCheck,
    color: "text-green-600 dark:text-green-400",
    background: "bg-green-100 dark:bg-green-500/15",
  },

  attendance: {
    icon: Clock,
    color: "text-orange-600 dark:text-orange-400",
    background: "bg-orange-100 dark:bg-orange-500/15",
  },

  payroll: {
    icon: Wallet,
    color: "text-purple-600 dark:text-purple-400",
    background: "bg-purple-100 dark:bg-purple-500/15",
  },

  project: {
    icon: FolderKanban,
    color: "text-indigo-600 dark:text-indigo-400",
    background: "bg-indigo-100 dark:bg-indigo-500/15",
  },

  task: {
    icon: ClipboardList,
    color: "text-blue-600 dark:text-blue-400",
    background: "bg-blue-100 dark:bg-blue-500/15",
  },

  meeting: {
    icon: CalendarDays,
    color: "text-pink-600 dark:text-pink-400",
    background: "bg-pink-100 dark:bg-pink-500/15",
  },

  announcement: {
    icon: Megaphone,
    color: "text-cyan-600 dark:text-cyan-400",
    background: "bg-cyan-100 dark:bg-cyan-500/15",
  },
};


// export default function NotificationCard({
//   notification,onRead,onUnread,onDelete
// }: NotificationCardProps) {
//     const [anchorEl, setAnchorEl] =
//   useState<HTMLElement | null>(null);

//   const [opens,setOpens] = useState<boolean>(false)

// const open = Boolean(anchorEl);



// const handleMenuOpen = (
//   event: MouseEvent<HTMLButtonElement>
// ) => {

//   setAnchorEl(event.currentTarget);

// };


// const handleMenuClose = () => {

//   setAnchorEl(null);

// };

// const handleDeleteDialogOpen = () => {
//   handleMenuClose();
//   setOpens(true);
// };

// const handleDeleteDialogClose = () => {
//   setOpens(false);
// };

// const handleConfirmDelete = () => {
//   setOpens(false);
//   onDelete(notification.id);
// };

//   const config = categoryConfig[notification.category];

//   const Icon = config.icon;

//   return (
//     <div
//       className={`
//         flex
//         items-start
//         gap-3
//         p-4
//         rounded-lg
//         border
//         border-gray-200
//         dark:border-white/15
//         bg-white
//         dark:bg-slate-700/20
//         hover:bg-gray-50
//         dark:hover:bg-white/5
//         transition-colors
//       `}
//     >


//       <div
//         className={`
//           w-11
//           h-11
//           shrink-0
//           flex
//           items-center
//           justify-center
//           rounded-lg
//           ${config.background}
//           ${config.color}
//         `}
//       >
//         <Icon size={22} />
//       </div>


      
//       <div className="flex-1 min-w-0">

//         {/* <h2
//           className={`
//             break-words
//             ${notification.isRead
//               ? "font-medium"
//               : "font-semibold"}
//           `}
//         >
//           {notification.title}
//         </h2>

//         <p className="
//           text-sm
//           text-gray-500
//           dark:text-gray-400
//           break-words
//           mt-1
//         ">
//           {notification.message}
//         </p>

//         <p className="
//           text-xs
//           text-gray-400
//           capitalize
//           mt-2
//         ">
//           {notification.category}
//         </p> */}
//         <button
//   type="button"
//   onClick={() => onRead(notification.id)}
//   className="flex-1 min-w-0 text-left cursor-pointer"
// >
//   <h2 className="font-medium">
//     {notification.title}
//   </h2>

//   <p className="text-sm text-gray-500 dark:text-gray-400">
//     {notification.message}
//   </p>

//   <p className="text-xs text-gray-400 capitalize mt-2">
//     {notification.category}
//   </p>
// </button>
// <div className="flex justify-between">
//    <button
//   type="button"
//   onClick={() =>
//     notification.isRead
//       ? onUnread(notification.id)
//       : onRead(notification.id)
//   }
//   className="
//     text-xs
//     flex
//     place-items-start
//     text-blue-600
//     dark:text-blue-400
//     hover:underline
//     shrink-0
//     cursor-pointer
//   "
// >
//   {notification.isRead
//     ? "Mark as unread"
//     : "Mark as read"}
// </button>
// <button
//   type="button"
//     className="
//     text-xs
//     flex
//     place-items-start
//     text-red-600
//     dark:text-red-400
//     hover:underline
//     shrink-0
//     cursor-pointer
//   "
//   onClick={() => onDelete(notification.id)}
// >
//   Delete
// </button>
// </div>
//       </div>


     
//       {!notification.isRead && (
//         <span className="
//           w-2
//           h-2
//           rounded-full
//           bg-blue-500
//           shrink-0
//           mt-2
//         " />
//       )}
   
// <IconButton
//   size="small"
//   aria-label="Notification actions"
//   onClick={handleMenuOpen}
// >
//   <MoreVertical size={20} />
// </IconButton>


// <Menu
//   anchorEl={anchorEl}
//   open={open}
//   onClose={handleMenuClose}
//   anchorOrigin={{
//     vertical: "bottom",
//     horizontal: "right",
//   }}
//   transformOrigin={{
//     vertical: "top",
//     horizontal: "right",
//   }}
// >

//   <MenuItem
//     onClick={() => {

//       if (notification.isRead) {

//         onUnread(notification.id);

//       } else {

//         onRead(notification.id);

//       }

//       handleMenuClose();

//     }}
//   >

//     <ListItemIcon>
//       {notification.isRead
//         ? <Mail size={18} />
//         : <MailOpen size={18} />
//       }
//     </ListItemIcon>

//     <ListItemText>
//       {notification.isRead
//         ? "Mark as unread"
//         : "Mark as read"}
//     </ListItemText>

//   </MenuItem>


//   <Divider />


//   <MenuItem
//     onClick={handleDeleteDialogOpen}
//     sx={{ color: "error.main" }}
//   >

//     <ListItemIcon sx={{ color: "inherit" }}>
//       <Trash2 size={18} />
//     </ListItemIcon>

//     <ListItemText>
//       Delete notification
//     </ListItemText>

//   </MenuItem>

// </Menu>

// <Dialog
//   open={opens}
//   onClose={handleDeleteDialogClose}
//   maxWidth="xs"
//   fullWidth
// >
//   <DialogTitle>
//     Delete notification?
//   </DialogTitle>

//   <DialogContent>
//     <DialogContentText>
//       Are you sure you want to delete this notification?
//       This action cannot be undone.
//     </DialogContentText>
//   </DialogContent>

//   <DialogActions>

//     <Button
//       onClick={handleDeleteDialogClose}
//       variant="outlined"
//       color="inherit"
//     >
//       Cancel
//     </Button>

//     <Button
//       onClick={handleConfirmDelete}
//       variant="contained"
//       color="error"
//     >
//       Delete
//     </Button>

//   </DialogActions>
// </Dialog>
//     </div>
//   );
// }



interface NotificationCardProps {
  notification: Notification;
  onRead: (id: string) => void;
  onUnread: (id: string) => void;
  onDelete: (id: string) => void;
}


export default function NotificationCard({
  notification,
  onRead,
  onUnread,
  onDelete,
}: NotificationCardProps) {



  const [anchorEl, setAnchorEl] =
    useState<HTMLElement | null>(null);

  const open = Boolean(anchorEl);


  
  const [deleteDialogOpen, setDeleteDialogOpen] =
    useState(false);


  
  const config = categoryConfig[notification.category];

  const Icon = config.icon;



  const handleMenuOpen = (
    event: MouseEvent<HTMLButtonElement>
  ) => {

    setAnchorEl(event.currentTarget);

  };


  
  const handleMenuClose = () => {

    setAnchorEl(null);

  };


  
  const handleReadStatus = () => {

    if (notification.isRead) {

      onUnread(notification.id);

    } else {

      onRead(notification.id);

    }

    handleMenuClose();

  };



  const handleDeleteClick = () => {

    handleMenuClose();

    setDeleteDialogOpen(true);

  };


 
  const handleDeleteCancel = () => {

    setDeleteDialogOpen(false);

  };


 
  const handleDeleteConfirm = () => {

    setDeleteDialogOpen(false);

    onDelete(notification.id);

  };


  return (
    <div
      className={`
        flex
        items-start
        gap-3
        p-4
        rounded-lg
        border
        border-gray-200
        dark:border-white/15
        transition-colors

        ${notification.isRead
          ? "bg-white dark:bg-slate-700/20"
          : "bg-blue-50/50 dark:bg-blue-500/5"
        }
      `}
    >



      <div
        className={`
          w-11
          h-11
          shrink-0
          flex
          items-center
          justify-center
          rounded-lg
          ${config.background}
          ${config.color}
        `}
      >

        <Icon size={22} />

      </div>


     
      <button
        type="button"
        onClick={() => onRead(notification.id)}
        className="
          flex-1
          min-w-0
          text-left
          cursor-pointer
        "
      >

        <span
          className={`
            block
            break-words
            ${notification.isRead
              ? "font-medium"
              : "font-semibold"
            }
          `}
        >
          {notification.title}
        </span>


        <span className="
          block
          text-sm
          text-gray-500
          dark:text-gray-400
          break-words
          mt-1
        ">
          {notification.message}
        </span>


        <span className="
          block
          text-xs
          text-gray-400
          capitalize
          mt-2
        ">
          {notification.category}
        </span>

      </button>



      {!notification.isRead && (

        <span
          aria-label="Unread notification"
          className="
            w-2
            h-2
            rounded-full
            bg-blue-500
            shrink-0
            mt-3
          "
        />

      )}


      
      <IconButton
        size="small"
        aria-label="Notification actions"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={handleMenuOpen}
      >
        <MoreVertical size={20} />
      </IconButton>


      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleMenuClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >

        <MenuItem onClick={handleReadStatus}>

          <ListItemIcon>

            {notification.isRead
              ? <Mail size={18} />
              : <MailOpen size={18} />
            }

          </ListItemIcon>

          <ListItemText>

            {notification.isRead
              ? "Mark as unread"
              : "Mark as read"
            }

          </ListItemText>

        </MenuItem>


        <Divider />


        <MenuItem
          onClick={handleDeleteClick}
          sx={{ color: "error.main" }}
        >

          <ListItemIcon sx={{ color: "inherit" }}>
            <Trash2 size={18} />
          </ListItemIcon>

          <ListItemText>
            Delete notification
          </ListItemText>

        </MenuItem>

      </Menu>


      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={handleDeleteCancel}
        fullWidth
        maxWidth="xs"
      >

        <DialogTitle>
          Delete notification?
        </DialogTitle>


        <DialogContent>

          <DialogContentText>
            Are you sure you want to delete
            this notification?
          </DialogContentText>

          <p className="mt-3 font-medium">
            {notification.title}
          </p>

        </DialogContent>


        <DialogActions>

          <Button onClick={handleDeleteCancel}>
            Cancel
          </Button>

          <Button
            color="error"
            variant="contained"
            onClick={handleDeleteConfirm}
          >
            Delete
          </Button>

        </DialogActions>

      </Dialog>

    </div>
  );
}