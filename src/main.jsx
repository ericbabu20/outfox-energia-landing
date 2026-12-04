import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import CssBaseline from "@mui/material/CssBaseline";
import { BrowserRouter } from "react-router";
import "@fontsource-variable/inter-tight";
import { App } from "./App";
import { ThemeModeProvider } from "./styles/ThemeMode";

const root = document.getElementById("root");
if (!root) throw new Error("Missing #root element in index.html");

createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeModeProvider>
        <CssBaseline />
        <App />
      </ThemeModeProvider>
    </BrowserRouter>
  </StrictMode>,
);
