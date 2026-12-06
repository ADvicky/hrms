"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";

interface ModalDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
  headerContent?: ReactNode;
  footer?: ReactNode;
  width?: string;
  widthClassName?: string;
}

export default function ModalDialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  headerContent,
  footer,
  width = "520px",
  widthClassName = "w-[calc(50%-1rem)]",
}: ModalDialogProps) {

  return (

    <Dialog.Root
      open={open}
      onOpenChange={onOpenChange}
    >

      <Dialog.Portal>

        <Dialog.Overlay className="
          fixed inset-0 z-[70]
          bg-black/40 backdrop-blur-[2px]
        " />

        <Dialog.Content
          style={{ maxWidth: width }}
          className={`
            fixed top-1/2 left-1/2
            -translate-x-1/2 -translate-y-1/2
            z-[80]
            ${widthClassName}
            max-h-[95dvh]
            flex flex-col min-h-0
            rounded-2xl
            bg-white dark:bg-slate-900
            text-gray-900 dark:text-gray-200
            shadow-2xl
            outline-none overflow-hidden
          `}
        >

          {/* FIXED HEADER */}

          <header className="
            shrink-0 p-5 sm:p-6
            border-b border-gray-200
            dark:border-white/15
          ">

            <div className="
              flex items-start justify-between gap-4
            ">

              <div className="space-y-1">

                <Dialog.Title className="
                  text-2xl font-semibold
                ">
                  {title}
                </Dialog.Title>

                <Dialog.Description className="
                  text-sm text-gray-500
                ">
                  {description || title}
                </Dialog.Description>

              </div>

              <Dialog.Close asChild>

                <button
                  type="button"
                  aria-label="Close dialog"
                  className="
                    size-9 shrink-0
                    flex items-center justify-center
                    rounded-lg cursor-pointer
                    hover:bg-gray-100
                    dark:hover:bg-white/10
                  "
                >
                  <X size={22} />
                </button>

              </Dialog.Close>

            </div>

            {headerContent && (
              <div className="mt-5">
                {headerContent}
              </div>
            )}

          </header>


          {/* SCROLLABLE CONTENT */}

          <div className="
            flex-1 min-h-0 min-w-0
            overflow-y-auto overflow-x-hidden
            p-5 sm:p-6
          ">

            {children}

          </div>


          {/* FIXED FOOTER */}

          {footer && (

            <footer className="
              shrink-0 p-5 sm:p-6
              bg-gray-50 dark:bg-slate-900
              border-t border-gray-200
              dark:border-white/15
            ">

              {footer}

            </footer>

          )}

        </Dialog.Content>

      </Dialog.Portal>

    </Dialog.Root>

  );
}
