"use client";

import { Suspense, useEffect, useState, type CSSProperties, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, PanelLeftClose, PanelLeftOpen, X } from "lucide-react";
import NavBar from "@/app/components/layout/NavBar";
import Sidebar from "@/app/components/layout/Sidebar";
import BreadcrumbHeader from "@/app/components/layout/BreadcrumbHeader";

type DashboardShellProps = { children: ReactNode; role: string; email: string; name: string };

const navButton = "grid size-11 shrink-0 place-items-center rounded-lg text-foreground transition-colors hover:bg-secondary/10 focus-visible:outline-2 focus-visible:outline-secondary";

export default function DashboardShell({ children, role, email, name }: DashboardShellProps) {
  const [sidebarHide, setSidebarHide] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [mobileOpen]);

  const CollapseIcon = sidebarHide ? PanelLeftOpen : PanelLeftClose;

  return (
    <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
      <div className="relative flex h-dvh min-h-0 min-w-0 w-full overflow-hidden bg-background text-slate-900 dark:bg-black dark:text-gray-300"
        style={{ "--dashboard-sidebar-width": sidebarHide ? "72px" : "256px" } as CSSProperties}>
        <div id="desktop-sidebar" className={`hidden min-h-0 shrink-0 overflow-hidden p-2 transition-[width] motion-reduce:transition-none lg:block ${sidebarHide ? "w-[72px]" : "w-64"}`}>
          <Sidebar role={role} email={email} sidebarHide={sidebarHide} />
        </div>
        <main className="sidebar-scroll relative min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto pb-4 lg:pt-4">
          <div className="flex w-full p-1 min-w-0 flex-col">
            <NavBar role={role} name={name} email={email} navigation={
              <>
                <Dialog.Trigger asChild>
                  <button type="button" aria-label="Open navigation" className={`${navButton} lg:hidden`}>
                    <Menu size={23} aria-hidden />
                  </button>
                </Dialog.Trigger>
                <button type="button" aria-label={sidebarHide ? "Show sidebar" : "Hide sidebar"} aria-expanded={!sidebarHide} aria-controls="desktop-sidebar" onClick={() => setSidebarHide(value => !value)} className={`${navButton} hidden lg:grid`}>
                  <CollapseIcon size={22} aria-hidden />
                </button>
              </>
            } />
            <Suspense fallback={
              <div aria-hidden="true">
                <div className="h-14 border-b border-emerald-100 bg-white dark:border-white/10 dark:bg-slate-900" />
                <div className="h-12 bg-[#f4f8f5] dark:bg-slate-950/60" />
              </div>
            }>
              <BreadcrumbHeader />
            </Suspense>
            {children}
          </div>
        </main>
      </div>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/45" />
        <Dialog.Content aria-describedby={undefined} className="fixed inset-y-0 left-0 z-[60] flex w-72 max-w-[90vw] flex-col overflow-hidden bg-primary shadow-xl outline-none dark:bg-gray-900">
          <Dialog.Title className="sr-only">Main navigation</Dialog.Title>
          <Dialog.Close asChild>
            <button type="button" aria-label="Close navigation" className="absolute top-2 right-2 z-10 grid size-11 place-items-center rounded-lg text-white hover:bg-white/15 focus-visible:outline-2">
              <X size={22} aria-hidden />
            </button>
          </Dialog.Close>
          <Sidebar role={role} email={email} sidebarHide={false} onNavigate={() => setMobileOpen(false)} />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
