"use client";

import { useEffect, useMemo, useState } from "react";
import { useTheme } from "next-themes";
import {
  ThemeProvider,
  createTheme,
} from "@mui/material/styles";

export default function MuiThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { resolvedTheme } = useTheme();

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = resolvedTheme === "dark";

  const muiTheme = useMemo(
    () =>
      createTheme({
        cssVariables: { nativeColor: true, disableCssColorScheme: true },
        palette: {
          mode: isDark ? "dark" : "light",
          common: {
            black: "var(--color-black)",
            white: "var(--color-white)",
          },

          // Global background colors
          background: {
            default: "var(--mui-background)",
            paper: "var(--mui-paper)",
          },

          // Global text colors
          text: {
            primary: "var(--mui-text)",
            secondary: "var(--mui-muted-text)",
            disabled: "var(--mui-disabled-text)",
          },

          divider: "var(--mui-table-border)",

          primary: {
            main: "var(--color-accent)",
            light: "var(--mui-primary-light)",
            dark: "var(--mui-primary-dark)",
            contrastText: "var(--mui-primary-contrast)",
          },
          error: {
            main: "var(--mui-error-main)",
            light: "var(--mui-error-light)",
            dark: "var(--mui-error-dark)",
            contrastText: "var(--color-white)",
          },
          action: {
            active: "var(--mui-action-active)",
            hover: "var(--mui-action-hover)",
            selected: "var(--mui-action-selected)",
            disabled: "var(--mui-action-disabled)",
            disabledBackground: "var(--mui-action-disabled-bg)",
            focus: "var(--mui-action-focus)",
          },
        },

        components: {
          // Dashboard Paper and cards
          MuiPaper: {
            styleOverrides: {
              root: {
                backgroundImage: "none",

                ...(isDark && {
                  backgroundColor: "var(--mui-paper-overlay)",

                  border: "1px solid var(--mui-table-border)",

                  transition: "box-shadow 0.2s ease-in-out",

                  "&:hover": {
                    boxShadow: "0 0 8px var(--shadow-accent)",
                  },
                }),
              },
            },
          },

          // Dialog background
          MuiDialog: {
            styleOverrides: {
              paper: {
                backgroundColor: "var(--mui-paper)",

                backgroundImage: "none",
                borderRadius: "12px",

                "&:hover": {
                  boxShadow: "0 8px 24px var(--shadow-neutral-strong)",
                },
              },
            },
          },

          // Dialog content borders
          MuiDialogContent: {
            styleOverrides: {
              root: {
                borderColor: "var(--mui-table-border)",
              },
            },
          },

          // Popover background
          MuiPopover: {
            styleOverrides: {
              paper: {
                backgroundColor: "var(--mui-paper)",

                backgroundImage: "none",

                "&:hover": {
                  boxShadow: "0 4px 12px var(--shadow-neutral-strong)",
                },
              },
            },
          },

          // Select dropdown and pagination menu
          MuiMenu: {
            styleOverrides: {
              paper: {
                backgroundColor: "var(--mui-paper)",

                backgroundImage: "none",
                borderRadius: "8px",

                border: "1px solid var(--mui-table-border)",
              },
            },
          },

          // Dropdown menu items
          MuiMenuItem: {
            styleOverrides: {
              root: {
                fontSize: "13px",

                color: "var(--mui-text)",

                "&:hover": {
                  backgroundColor: "var(--mui-menu-hover)",
                },

                "&.Mui-selected": {
                  backgroundColor: "var(--mui-menu-selected)",
                },

                "&.Mui-selected:hover": {
                  backgroundColor: "var(--mui-menu-selected-hover)",
                },
              },
            },
          },

          // Tabs indicator
          MuiTabs: {
            styleOverrides: {
              indicator: {
                backgroundColor: "var(--color-accent)",
              },
            },
          },

          // Individual tab
          MuiTab: {
            styleOverrides: {
              root: {
                textTransform: "none",

                color: "var(--mui-tab-text)",

                "&.Mui-selected": {
                  color: "var(--color-accent)",
                },
              },
            },
          },

          // Table cells and header
          MuiTableCell: {
            styleOverrides: {
              root: {
                borderColor: "var(--mui-table-border)",
              },

              head: {
                backgroundColor: "var(--mui-column-heading)",

                color: "var(--color-white)",
                fontWeight: 600,
                fontSize: "13px",
              },
            },
          },

          // Table pagination
          MuiTablePagination: {
            styleOverrides: {
              root: {
                color: "var(--mui-text)",
              },
            },
          },
        },
      }),
    [isDark]
  );

  if (!mounted) {
    return null;
  }

  return (
    <ThemeProvider theme={muiTheme} storageManager={null}>
      {children}
    </ThemeProvider>
  );
}
