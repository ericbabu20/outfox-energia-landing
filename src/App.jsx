import { lazy, Suspense } from "react";
import { Navigate, Route, Routes, useSearchParams } from "react-router";
import { BrandHome } from "./features/brand/BrandHome";
import { EditorialHome } from "./features/brand/EditorialHome";
import { GlowHome } from "./features/brand/GlowHome";
import { VideoHome } from "./features/brand/VideoHome";
import { HomePage } from "./pages/HomePage";
import { LegalPage } from "./pages/LegalPage";

/** "/" is the Spanish home page. An older address ending in ?lang=en still opens the English one. */
function SpanishOrLegacyEnglishHome() {
  const [searchParams] = useSearchParams();
  return <BrandHome key="es" locale={searchParams.get("lang") === "en" ? "en" : "es"} />;
}

// The signup prototype is loaded on demand, so the home page bundle stays as it was.
const SignupPage = lazy(() => import("./features/signup/SignupPage").then((module) => ({ default: module.SignupPage })));

export function App() {
  return (
    <Routes>
      {/* The home page follows the brand spec (src/features/brand). */}
      <Route path="/" element={<SpanishOrLegacyEnglishHome />} />
      <Route path="/en" element={<BrandHome key="en" locale="en" />} />
      {/* The same page in the editorial layout (a style to compare; see src/features/brand/EditorialHome.jsx). */}
      <Route path="/editorial" element={<EditorialHome key="es" locale="es" />} />
      <Route path="/en/editorial" element={<EditorialHome key="en" locale="en" />} />
      {/* The same page with a full-screen video hero (see src/features/brand/VideoHome.jsx). */}
      <Route path="/video" element={<VideoHome key="es" locale="es" />} />
      <Route path="/en/video" element={<VideoHome key="en" locale="en" />} />
      {/* The same page with a glowing hero, a statement that appears as you scroll and a dark photo panel (see src/features/brand/GlowHome.jsx). */}
      <Route path="/glow" element={<GlowHome key="es" locale="es" />} />
      <Route path="/en/glow" element={<GlowHome key="en" locale="en" />} />
      {/* The previous home page (fog hero, Halden look) is kept here until the team decides to remove it. */}
      <Route path="/classic" element={<HomePage />} />
      {/* Prototype only. Reachable by URL; nothing on the live site links to it. */}
      <Route
        path="/contratar"
        element={
          <Suspense fallback={null}>
            <SignupPage />
          </Suspense>
        }
      />
      <Route path="/es/privacidad" element={<LegalPage page="privacy" locale="es" />} />
      <Route path="/en/privacy" element={<LegalPage page="privacy" locale="en" />} />
      <Route path="/es/aviso-legal" element={<LegalPage page="notice" locale="es" />} />
      <Route path="/en/legal-notice" element={<LegalPage page="notice" locale="en" />} />
      <Route path="/privacidad" element={<Navigate to="/es/privacidad" replace />} />
      <Route path="/aviso-legal" element={<Navigate to="/es/aviso-legal" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
