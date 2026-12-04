import { useEffect, useState } from "react";
import { isDev } from "../../lib/dev";
import { useThemeMode } from "../../styles/ThemeMode";

/**
 * Development only (never in the published site): a small bar at the bottom-left that counts the
 * PLACEHOLDER markers on the page, switches between the dark and the light theme and (prototype) between the two
 * heroes: "night" (the house scene) and "glow" (the Halden bowl-glow hero, ?hero=halden).
 */
export function DevBar({ heroStyle, onHeroStyle }) {
  const { mode, setMode } = useThemeMode();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isDev) return undefined;
    const update = () => setCount(document.querySelectorAll("[data-placeholder]").length);
    update();
    const timer = window.setInterval(update, 1500);
    return () => window.clearInterval(timer);
  }, []);

  if (!isDev) return null;
  const buttonStyle = (active) => ({
    font: "inherit",
    padding: "2px 10px",
    borderRadius: 99,
    border: "1px solid #fff",
    background: active ? "#fff" : "transparent",
    color: active ? "#111" : "#fff",
    cursor: "pointer",
  });
  return (
    <div
      role="region"
      aria-label="Development tools"
      style={{ position: "fixed", left: 8, bottom: 8, zIndex: 60, display: "flex", gap: 8, alignItems: "center", padding: "6px 10px", borderRadius: 10, background: "rgba(20, 20, 20, 0.88)", color: "#fff", font: "13px system-ui, sans-serif" }}
    >
      <span>DEV · {count} placeholders</span>
      <button type="button" style={buttonStyle(mode === "dark")} onClick={() => setMode("dark")}>
        dark
      </button>
      <button type="button" style={buttonStyle(mode === "light")} onClick={() => setMode("light")}>
        light
      </button>
      {onHeroStyle && (
        <>
          <span aria-hidden="true" style={{ opacity: 0.5 }}>
            |
          </span>
          <span id="dev-hero-label">hero</span>
          <button type="button" aria-describedby="dev-hero-label" aria-pressed={heroStyle === "night"} style={buttonStyle(heroStyle === "night")} onClick={() => onHeroStyle("night")}>
            night
          </button>
          <button type="button" aria-describedby="dev-hero-label" aria-pressed={heroStyle === "halden"} style={buttonStyle(heroStyle === "halden")} onClick={() => onHeroStyle("halden")}>
            glow
          </button>
        </>
      )}
    </div>
  );
}
