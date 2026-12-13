import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";

import Sidebar from "../components/layout/sidebar/Sidebar";
import Header from "../components/layout/header/Header";
import Footer from "../components/layout/footer/Footer";
import CommandPaletteModal from "../components/posnic/CommandPaletteModal";
import ShortcutsModal from "../components/posnic/ShortcutsModal";
import ThemesModal from "../components/posnic/ThemesModal";

import { useSidebar } from "../contexts/SidebarContext";

function AppLayout() {
  const navigate = useNavigate();
  const { collapsed, mobileOpen, closeMobile } = useSidebar();

  const [cmdOpen, setCmdOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [themesOpen, setThemesOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable;

      // Ctrl + K / Cmd + K -> Command Palette
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
        return;
      }

      // ? -> Keyboard Shortcuts Modal (when not typing)
      if (!isTyping && e.key === "?") {
        e.preventDefault();
        setShortcutsOpen((v) => !v);
        return;
      }

      // Alt + Key quick navigation
      if (e.altKey && !e.ctrlKey && !e.metaKey) {
        const key = e.key.toLowerCase();
        const routes: Record<string, string> = {
          d: "/",
          s: "/sales",
          i: "/inventory",
          p: "/purchases",
          c: "/customers",
          r: "/returns",
          b: "/cashbook",
          g: "/reports",
        };
        if (routes[key]) {
          e.preventDefault();
          navigate(routes[key]);
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [navigate]);

  return (
    <div
      className="flex h-screen overflow-hidden transition-colors"
      style={{ backgroundColor: "var(--pos-bg)", color: "var(--pos-text)" }}
    >
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          onClick={closeMobile}
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
        />
      )}

      {/* Desktop Sidebar Space (256px default, 60px collapsed) */}
      <div
        className={`hidden lg:block shrink-0 transition-all duration-300 ${
          collapsed ? "w-[60px]" : "w-64"
        }`}
      />

      {/* Sidebar */}
      <Sidebar />

      {/* Main */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header
          onOpenCommandPalette={() => setCmdOpen(true)}
          onOpenShortcuts={() => setShortcutsOpen(true)}
          onOpenThemes={() => setThemesOpen(true)}
        />

        <main
          className="contentbar flex-1 overflow-y-auto p-[30px] transition-colors"
          style={{ backgroundColor: "var(--pos-bg)" }}
        >
          <Outlet />
        </main>

        <Footer />
      </div>

      {/* Posnic Modals */}
      <CommandPaletteModal
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onOpenThemes={() => setThemesOpen(true)}
        onOpenShortcuts={() => setShortcutsOpen(true)}
      />
      <ShortcutsModal
        open={shortcutsOpen}
        onClose={() => setShortcutsOpen(false)}
      />
      <ThemesModal
        open={themesOpen}
        onClose={() => setThemesOpen(false)}
      />
    </div>
  );
}

export default AppLayout;
