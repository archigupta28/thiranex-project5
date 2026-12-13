import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  CalendarDays,
  Plus,
  Search,
  Keyboard,
  Palette,
  Maximize2,
  Minimize2,
  LogOut,
  ShoppingCart,
  Package,
  Truck,
  Users,
  Handshake,
  ChevronDown,
} from "lucide-react";

import { useSidebar } from "../../../contexts/SidebarContext";
import { useAuth } from "../../../contexts/AuthContext";
import { useTheme } from "../../../contexts/ThemeContext";

type HeaderProps = {
  onOpenCommandPalette: () => void;
  onOpenShortcuts: () => void;
  onOpenThemes: () => void;
};

function Header({
  onOpenCommandPalette,
  onOpenShortcuts,
  onOpenThemes,
}: HeaderProps) {
  const navigate = useNavigate();
  const { collapsed, toggleCollapse, openMobile } = useSidebar();
  const { user, signOut } = useAuth();
  const { theme } = useTheme();

  const [addOpen, setAddOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const addRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (addRef.current && !addRef.current.contains(e.target as Node)) {
        setAddOpen(false);
      }
      if (userRef.current && !userRef.current.contains(e.target as Node)) {
        setUserOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  }

  const today = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const quickAdds = [
    { label: "New Sale (POS)", path: "/sales", icon: ShoppingCart },
    { label: "Inventory Item", path: "/inventory", icon: Package },
    { label: "New Purchase", path: "/purchases", icon: Truck },
    { label: "Customers", path: "/customers", icon: Users },
    { label: "Suppliers", path: "/suppliers", icon: Handshake },
  ];

  return (
    <header
      className="topbar shrink-0 border-b px-4 lg:px-[30px] flex items-center justify-between gap-3 transition-colors"
      style={{
        height: "var(--posnic-header-height, 70px)",
        backgroundColor: "var(--pos-header)",
        borderColor: "var(--theme-border-color, #D7DCE5)",
        color: "var(--theme-text-primary, #141d46)",
      }}
    >
      {/* LEFT: Sidebar toggles + Global Add (+) + Command Palette */}
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          onClick={openMobile}
          className="lg:hidden flex items-center justify-center h-12 w-12 rounded-xl border shadow-xs transition cursor-pointer"
          style={{
            backgroundColor: "var(--pos-surface-2)",
            borderColor: "var(--pos-border)",
          }}
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>

        <button
          onClick={toggleCollapse}
          className="hidden lg:flex items-center justify-center h-12 w-12 rounded-xl border shadow-xs transition cursor-pointer"
          style={{
            backgroundColor: "var(--pos-surface-2)",
            borderColor: "var(--pos-border)",
          }}
          title="Toggle Sidebar"
        >
          {collapsed ? <PanelLeftOpen size={22} /> : <PanelLeftClose size={22} />}
        </button>

        {/* Posnic Global (+) Quick Add Menu */}
        <div className="relative" ref={addRef}>
          <button
            type="button"
            onClick={() => setAddOpen((v) => !v)}
            className="flex items-center gap-2 h-12 px-4 rounded-xl text-xs font-semibold text-white shadow-xs transition cursor-pointer"
            style={{ backgroundColor: "var(--pos-primary)" }}
            title="Quick Create"
          >
            <Plus size={19} />
            <span className="hidden sm:inline">Quick Add</span>
            <ChevronDown size={15} className="opacity-80" />
          </button>

          {addOpen && (
            <div
              className="absolute left-0 mt-2 w-52 rounded-xl border shadow-xl p-1.5 z-40"
              style={{
                backgroundColor: "var(--pos-surface)",
                borderColor: "var(--pos-border)",
              }}
            >
              {quickAdds.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.path}
                    type="button"
                    onClick={() => {
                      setAddOpen(false);
                      navigate(item.path);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition hover:opacity-80 text-left cursor-pointer"
                    style={{ color: "var(--pos-text)" }}
                  >
                    <Icon size={15} style={{ color: "var(--pos-primary)" }} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Posnic Command Palette Trigger (Ctrl + K) */}
        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="hidden md:flex items-center justify-between gap-6 h-12 px-4 rounded-xl border text-xs transition min-w-[260px] cursor-pointer"
          style={{
            backgroundColor: "var(--pos-surface-2)",
            borderColor: "var(--pos-border)",
            color: "var(--pos-muted)",
          }}
        >
          <span className="flex items-center gap-2">
            <Search size={17} />
            <span>Search pages & actions...</span>
          </span>
          <kbd
            className="px-2 py-0.5 text-[15px] font-mono rounded border"
            style={{
              backgroundColor: "var(--pos-surface)",
              borderColor: "var(--pos-border)",
            }}
          >
            Ctrl K
          </kbd>
        </button>
      </div>

      {/* RIGHT: Shortcuts + Themes + Fullscreen + Date + User */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenShortcuts}
          className="flex items-center justify-center h-12 w-12 rounded-xl border transition hover:opacity-80 cursor-pointer"
          style={{
            backgroundColor: "var(--pos-surface-2)",
            borderColor: "var(--pos-border)",
          }}
          title="Keyboard Shortcuts (?)"
        >
          <Keyboard size={20} />
        </button>

        <button
          type="button"
          onClick={onOpenThemes}
          className="flex items-center gap-2 h-12 px-4 rounded-xl border text-xs font-medium transition hover:opacity-80 cursor-pointer"
          style={{
            backgroundColor: "var(--pos-surface-2)",
            borderColor: "var(--pos-border)",
          }}
          title="Themes & Appearance"
        >
          <Palette size={19} style={{ color: "var(--pos-primary)" }} />
          <span className="hidden xl:inline">{theme.name}</span>
        </button>

        <button
          type="button"
          onClick={toggleFullscreen}
          className="hidden sm:flex items-center justify-center h-12 w-12 rounded-xl border transition hover:opacity-80 cursor-pointer"
          style={{
            backgroundColor: "var(--pos-surface-2)",
            borderColor: "var(--pos-border)",
          }}
          title="Toggle Fullscreen"
        >
          {isFullscreen ? <Minimize2 size={19} /> : <Maximize2 size={19} />}
        </button>

        <div
          className="hidden xl:flex items-center gap-2 h-12 px-4 rounded-xl border text-xs font-medium"
          style={{
            backgroundColor: "var(--pos-surface-2)",
            borderColor: "var(--pos-border)",
            color: "var(--pos-muted)",
          }}
        >
          <CalendarDays size={17} />
          <span>{today}</span>
        </div>

        {/* User Menu */}
        <div className="relative" ref={userRef}>
          <button
            type="button"
            onClick={() => setUserOpen((v) => !v)}
            className="flex items-center gap-2.5 h-12 pl-2.5 pr-4 rounded-xl border text-xs font-medium transition cursor-pointer"
            style={{
              backgroundColor: "var(--pos-surface-2)",
              borderColor: "var(--pos-border)",
            }}
          >
            <div
              className="h-8 w-8 rounded-lg flex items-center justify-center text-[16.5px] font-bold text-white"
              style={{ backgroundColor: "var(--pos-primary)" }}
            >
              {(user?.email?.[0] || "A").toUpperCase()}
            </div>
            <span className="hidden md:inline max-w-[120px] truncate">
              {user?.user_metadata?.full_name || user?.email || "Operator"}
            </span>
          </button>

          {userOpen && (
            <div
              className="absolute right-0 mt-2 w-56 rounded-xl border shadow-xl p-2 z-40"
              style={{
                backgroundColor: "var(--pos-surface)",
                borderColor: "var(--pos-border)",
              }}
            >
              <div
                className="px-2.5 py-2 border-b mb-1"
                style={{ borderColor: "var(--pos-border)" }}
              >
                <p className="text-xs font-semibold truncate">
                  {user?.user_metadata?.full_name || "Store Operator"}
                </p>
                <p
                  className="text-[11px] truncate"
                  style={{ color: "var(--pos-muted)" }}
                >
                  {user?.email || "Signed in"}
                </p>
              </div>
              <button
                type="button"
                onClick={async () => {
                  setUserOpen(false);
                  await signOut();
                  navigate("/login");
                }}
                className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-medium text-red-600 hover:bg-red-50 transition cursor-pointer"
              >
                <LogOut size={14} />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
