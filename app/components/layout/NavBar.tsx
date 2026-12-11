"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronDown, CircleQuestionMark, Search } from "lucide-react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { logoutSession } from "@/app/services/sessionLogout";
import ThemeToggle from "@/app/components/ThemeToggle";
import { getTimesheetRole, timesheetRoles } from "@/lib/auth/timesheetRoles";
import NotificationBell from "../notifications/NotificationBell";

type NavBarProps = { role: string; name: string; email: string; navigation?: ReactNode };

const profileAction = "w-full rounded-md px-3 py-2.5 text-left text-sm hover:bg-secondary/10 focus-visible:outline-2 focus-visible:outline-secondary";

export default function NavBar({ role: fallbackRole, name: fallbackName, email: fallbackEmail, navigation }: NavBarProps) {
  const { data: session } = useSession();
  const role = session?.demo ? timesheetRoles[getTimesheetRole(session.user.role)] : session?.user?.role ?? fallbackRole;
  const name = session?.user?.name || fallbackName || (session?.user?.email ?? fallbackEmail).split("@")[0] || "User";
  const router = useRouter();
  const [profileOpen, setProfileOpen] = useState(false);
  const profile = useRef<HTMLDivElement>(null);
  const profileButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!profileOpen) return;
    function closeOutside(event: PointerEvent) {
      if (!profile.current?.contains(event.target as Node)) setProfileOpen(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [profileOpen]);

  return (
    <header className="relative z-30  flex min-w-0 flex-wrap items-center justify-between gap-x-2  gap-y-2 bg-background px-3 py-2 text-foreground shadow-[0_0_10px_var(--shadow-neutral-strong)] sm:flex-nowrap sm:px-4 dark:bg-slate-900">
      {navigation && <div className="flex shrink-0 items-center">{navigation}</div>}
      <div className="relative order-last min-w-0 basis-full sm:order-none sm:grow sm:shrink sm:basis-0">
        <Search size={19} aria-hidden className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-gray-500 dark:text-gray-400" />
        <input
          type="search"
          aria-label="Search employees and projects"
          placeholder="Search employees, projects, or anything..."
          className="min-h-11 w-full min-w-0 max-w-[500px] rounded-xl border border-gray-300 bg-white py-2 pr-3 pl-10 text-sm focus-visible:outline-2 focus-visible:outline-secondary dark:border-white/15 dark:bg-slate-800"
        />
      </div>
      <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-3 xl:gap-5">
        <ThemeToggle />
        <NotificationBell />
        <CircleQuestionMark size={23} aria-hidden className="hidden text-foreground lg:block" />
        <div ref={profile} className="relative" onKeyDown={event => {
          if (event.key === "Escape" && profileOpen) {
            setProfileOpen(false);
            profileButton.current?.focus();
          }
        }}>
          <button
            ref={profileButton}
            type="button"
            aria-label={`Profile options for ${name}`}
            aria-expanded={profileOpen}
            onClick={() => setProfileOpen(value => !value)}
            className="flex min-h-11 items-center gap-2 rounded-full bg-gray-200 px-1.5 py-1 text-left focus-visible:outline-2 focus-visible:outline-secondary dark:bg-slate-800 xl:px-2"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-secondary font-medium text-white">{name.charAt(0).toUpperCase()}</span>
            <span className="hidden min-w-0 max-w-28 flex-col xl:flex">
              <span className="truncate text-sm font-medium">{`${name.charAt(0).toUpperCase()}${name.slice(1)}`}</span>
              <span className="truncate text-xs capitalize text-gray-600 dark:text-gray-300">{role}</span>
            </span>
            <ChevronDown size={15} aria-hidden className="hidden shrink-0 xl:block" />
          </button>
          {profileOpen && (
            <div className="absolute top-full right-0 z-50 mt-2 w-52 max-w-[calc(100vw-1.5rem)] rounded-xl border border-gray-200 bg-white p-1 shadow-lg dark:border-white/15 dark:bg-slate-800">
              <div className="mb-1 border-b border-gray-200 px-3 py-2 xl:hidden dark:border-white/15">
                <p className="break-words text-sm font-medium">{name}</p>
                <p className="break-words text-xs capitalize text-gray-600 dark:text-gray-300">{role}</p>
              </div>
              <button type="button" className={profileAction} onClick={() => { setProfileOpen(false); router.replace("/employee-profile"); }}>My profile</button>
              <button type="button" className={profileAction} onClick={() => setProfileOpen(false)}>My preference</button>
              <button type="button" className={profileAction} onClick={() => { setProfileOpen(false); void logoutSession(); }}>Logout</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
