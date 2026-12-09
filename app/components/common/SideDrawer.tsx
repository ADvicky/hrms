"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";

interface SideDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  width?: string;
}

export default function SideDrawer({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  width = "500px",
}: SideDrawerProps) {

  return (

    <Dialog.Root
      open={open}
      onOpenChange={onOpenChange}
    >

      <Dialog.Portal>

        <Dialog.Overlay
          className="
            fixed inset-0 z-50
            bg-black/40
            backdrop-blur-[2px]
            drawer-overlay
          "
        />

        <Dialog.Content
          style={{ width, maxWidth: "40vw" }}
          className="
            fixed top-0 right-0 z-[60]
            h-dvh w-[500px] max-w-full
            flex flex-col
            min-h-0 min-w-0
            bg-white dark:bg-slate-900
            text-gray-900 dark:text-gray-200
            border-l border-gray-200
            dark:border-white/15
            shadow-2xl
            outline-none
            overflow-hidden
            drawer-content
          "
        >

          {/* FIXED HEADER */}

          <header className="
            flex items-center justify-between
            gap-4 px-6 py-5
            shrink-0
            border-b border-gray-200
            dark:border-white/15
          ">

            <div className="flex flex-col gap-2 min-w-0">

              <Dialog.Description
                className={
                  description
                    ? "text-sm text-gray-500 dark:text-gray-400"
                    : "sr-only"
                }
              >
                {description || title}
              </Dialog.Description>

              <Dialog.Title className="
                text-xl md:text-2xl
                font-semibold break-words
              ">
                {title}
              </Dialog.Title>

            </div>

            <Dialog.Close asChild>

              <button
                type="button"
                aria-label="Close drawer"
                className="
                  flex items-center justify-center
                  size-9 shrink-0 rounded-lg
                  hover:bg-gray-100
                  dark:hover:bg-white/10
                  cursor-pointer
                "
              >
                <X size={22} />
              </button>

            </Dialog.Close>

          </header>


          {/* SCROLLABLE BODY */}

          <div className="
            flex-1 min-h-0 min-w-0
            overflow-y-auto overflow-x-hidden
            p-6
          ">

            {children}

          </div>


      

          {footer && (

            <footer className="
              shrink-0
              px-6 py-5
              border-t flex items-center border-gray-200
              dark:border-white/15
              bg-gray-50 dark:bg-slate-900
            ">

              {footer}

            </footer>

          )}

        </Dialog.Content>

      </Dialog.Portal>

    </Dialog.Root>

  );
}
