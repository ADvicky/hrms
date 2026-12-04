"use client";

import { useTheme } from "next-themes";
import { Toaster, type ToasterProps } from "sonner";

export default function AppToaster({ className, ...props }: ToasterProps) {
  const { resolvedTheme } = useTheme();

  return (
    <Toaster
      position="bottom-right"
      theme={resolvedTheme === "dark" ? "dark" : "light"}
      richColors
      closeButton
      offset={24}
      mobileOffset={16}
      className={className ? `app-toaster ${className}` : "app-toaster"}
      style={{ fontFamily: "inherit" }}
      toastOptions={{ style: { borderRadius: 12 } }}
      {...props}
    />
  );
}
