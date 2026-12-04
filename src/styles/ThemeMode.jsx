import { createContext, useCallback, useContext, useLayoutEffect, useMemo } from "react";
import { ThemeProvider } from "@mui/material/styles";
import { useLocation, useSearchParams } from "react-router";
import { createAppTheme } from "../theme";
import { defaultTheme, themes } from "./tokens";

const muiThemes = { dark: createAppTheme("dark"), light: createAppTheme("light") };
const ThemeModeContext = createContext({ mode: "dark", setMode: () => {} });

/**
 * Which theme is showing: "dark" or "light".
 * - Only the home page can be light. Legal pages and the signup prototype are always dark.
 * - On the home page the address decides: ?theme=light or ?theme=dark. Without it, `defaultTheme` (src/styles/tokens.js).
 * - Nothing is stored in the browser (see src/config/cookies.js), so the choice lives in the address only.
 * Wraps the MUI theme and sets <html data-theme="..."> so the CSS variables from the token file switch.
 */
export function ThemeModeProvider({ children }) {
  const { pathname } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get("theme");
  const mode = pathname === "/" ? (Object.hasOwn(themes, requested) ? requested : defaultTheme) : "dark";

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = mode;
  }, [mode]);

  const setMode = useCallback(
    (next) => {
      const params = new URLSearchParams(searchParams);
      params.set("theme", next);
      setSearchParams(params, { replace: true });
    },
    [searchParams, setSearchParams],
  );

  const value = useMemo(() => ({ mode, setMode }), [mode, setMode]);
  return (
    <ThemeModeContext.Provider value={value}>
      <ThemeProvider theme={muiThemes[mode]}>{children}</ThemeProvider>
    </ThemeModeContext.Provider>
  );
}

export function useThemeMode() {
  return useContext(ThemeModeContext);
}
