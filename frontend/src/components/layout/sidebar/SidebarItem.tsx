import { NavLink } from "react-router-dom";
import type { LucideIcon } from "lucide-react";
import Tooltip from "../../ui/tooltip/Tooltip";

type NavigationItem = {
  title: string;
  subtitle?: string;
  path: string;
  icon: LucideIcon;
};

type SidebarItemProps = {
  item: NavigationItem;
  collapsed: boolean;
};

function SidebarItem({ item, collapsed }: SidebarItemProps) {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.path}
      end={item.path === "/"}
      className={`group flex items-center rounded-xl transition-all duration-200 ${
        collapsed ? "justify-center p-2.5" : "gap-3.5 px-3.5 py-2.5"
      }`}
      style={({ isActive }) => ({
        backgroundColor: isActive ? "var(--pos-primary-soft)" : "transparent",
        color: isActive ? "var(--pos-primary)" : "var(--pos-text)",
      })}
    >
      {({ isActive }) => (
        <>
          {collapsed ? (
            <Tooltip title={item.title} subtitle={item.subtitle}>
              <div
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition"
                style={{
                  backgroundColor: isActive
                    ? "var(--pos-primary)"
                    : "var(--pos-surface-2)",
                  color: isActive ? "#ffffff" : "var(--pos-muted)",
                }}
              >
                <Icon size={18} />
              </div>
            </Tooltip>
          ) : (
            <div
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition"
              style={{
                backgroundColor: isActive
                  ? "var(--pos-primary)"
                  : "var(--pos-surface-2)",
                color: isActive ? "#ffffff" : "var(--pos-muted)",
              }}
            >
              <Icon size={18} />
            </div>
          )}

          {!collapsed && (
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-semibold leading-tight truncate">
                {item.title}
              </span>
              {item.subtitle && (
                <span
                  className="text-[16.5px] truncate"
                  style={{ color: "var(--pos-muted)" }}
                >
                  {item.subtitle}
                </span>
              )}
            </div>
          )}
        </>
      )}
    </NavLink>
  );
}

export default SidebarItem;
