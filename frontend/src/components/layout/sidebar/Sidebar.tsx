import { navigation } from "../../../config/navigation";
import SidebarItem from "./SidebarItem";
import { useSidebar } from "../../../contexts/SidebarContext";
import { Store } from "lucide-react";

function Sidebar() {
  const { collapsed, mobileOpen, closeMobile } = useSidebar();

  return (
    <aside
      className={`
        leftbar fixed inset-y-0 left-0 z-40 flex flex-col border-r
        transition-all duration-300 ease-in-out
        ${collapsed ? "w-[60px] lg:w-[60px]" : "w-64 lg:w-64"}
        ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}
      style={{
        backgroundColor: "var(--pos-sidebar)",
        borderColor: "var(--theme-border-color, #D7DCE5)",
        color: "var(--theme-text-primary, #141d46)",
      }}
    >
      {/* BRAND */}
      <div
        className={`border-b transition-all duration-300 flex items-center ${
          collapsed ? "justify-center px-2" : "px-5"
        }`}
        style={{
          height: "var(--posnic-header-height, 70px)",
          borderColor: "var(--theme-border-color, #D7DCE5)",
        }}
      >
        {collapsed ? (
          <div
            className="h-9 w-9 rounded-[3px] flex items-center justify-center text-white"
            style={{ backgroundColor: "var(--theme-primary-color, #506fe4)" }}
          >
            <Store size={18} />
          </div>
        ) : (
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="h-9 w-9 rounded-[3px] flex items-center justify-center text-white shrink-0"
              style={{ backgroundColor: "var(--theme-primary-color, #506fe4)" }}
            >
              <Store size={18} />
            </div>
            <div className="min-w-0">
              <h1 className="text-[27px] font-medium leading-tight truncate">
                KapdaGhar
              </h1>
              <p
                className="text-[16.5px] uppercase tracking-wider truncate"
                style={{ color: "var(--theme-text-muted, #8A98AC)" }}
              >
                Garment POS
              </p>
            </div>
          </div>
        )}
      </div>

      {/* NAVIGATION */}
      <nav className="flex-1 overflow-y-auto px-2.5 py-4">
        {!collapsed && (
          <p
            className="px-3 mb-2 text-[16.5px] font-medium uppercase tracking-wider"
            style={{ color: "var(--theme-text-muted, #8A98AC)" }}
          >
            Main Menu
          </p>
        )}
        <div className="space-y-1">
          {navigation.map((item) => (
            <div key={item.path} onClick={closeMobile}>
              <SidebarItem item={item} collapsed={collapsed} />
            </div>
          ))}
        </div>
      </nav>
    </aside>
  );
}

export default Sidebar;
