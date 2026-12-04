import { useState, useCallback } from "react";

export function useShowPassword(initial = false) {
  const [showPassword, setShowPassword] = useState(initial);

  const toggle = useCallback(() => setShowPassword((prev) => !prev), []);

  return {
    showPassword,
    toggle,
    inputType: showPassword ? "text" : "password",
  };
}