import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BarChart3,
  BookOpen,
  Command,
  Handshake,
  History,
  Keyboard,
  LayoutDashboard,
  Package,
  Palette,
  RotateCcw,
  Search,
  ShoppingCart,
  Truck,
  Users,
  X,
} from "lucide-react";

type CommandItem = {
  id: string;
  label: string;
  category: string;
  shortcut?: string;
  icon: any;
  action: () => void;
};

type Props = {
  open: boolean;
  onClose: () => void;
  onOpenThemes: () => void;
  onOpenShortcuts: () => void;
};

export default function CommandPaletteModal({
  open,
  onClose,
  onOpenThemes,
  onOpenShortcuts,
}: Props) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items: CommandItem[] = useMemo(
    () => [
      {
        id: "dashboard",
        label: "Go to Dashboard",
        category: "Navigation",
        shortcut: "Alt + D",
        icon: LayoutDashboard,
        action: () => navigate("/"),
      },
      {
        id: "new-sale",
        label: "New Sale (POS)",
        category: "Quick Action",
        shortcut: "Alt + S",
        icon: ShoppingCart,
        action: () => navigate("/sales"),
      },
      {
        id: "sales-history",
        label: "Sales History",
        category: "Navigation",
        icon: History,
        action: () => navigate("/sales/history"),
      },
      {
        id: "inventory",
        label: "Inventory (Maal)",
        category: "Navigation",
        shortcut: "Alt + I",
        icon: Package,
        action: () => navigate("/inventory"),
      },
      {
        id: "purchases",
        label: "New Purchase (Khareed)",
        category: "Quick Action",
        shortcut: "Alt + P",
        icon: Truck,
        action: () => navigate("/purchases"),
      },
      {
        id: "purchase-history",
        label: "Purchase History",
        category: "Navigation",
        icon: History,
        action: () => navigate("/purchases/history"),
      },
      {
        id: "customers",
        label: "Customers (Grahak)",
        category: "Navigation",
        shortcut: "Alt + C",
        icon: Users,
        action: () => navigate("/customers"),
      },
      {
        id: "suppliers",
        label: "Suppliers",
        category: "Navigation",
        icon: Handshake,
        action: () => navigate("/suppliers"),
      },
      {
        id: "returns",
        label: "Returns Hub (Wapsi)",
        category: "Navigation",
        shortcut: "Alt + R",
        icon: RotateCcw,
        action: () => navigate("/returns"),
      },
      {
        id: "customer-return",
        label: "New Customer Return / Exchange",
        category: "Quick Action",
        icon: RotateCcw,
        action: () => navigate("/returns/customer"),
      },
      {
        id: "supplier-return",
        label: "New Supplier Return",
        category: "Quick Action",
        icon: RotateCcw,
        action: () => navigate("/returns/supplier"),
      },
      {
        id: "cashbook",
        label: "Cash Book (Hisaab)",
        category: "Navigation",
        shortcut: "Alt + B",
        icon: BookOpen,
        action: () => navigate("/cashbook"),
      },
      {
        id: "reports",
        label: "Business Reports",
        category: "Navigation",
        shortcut: "Alt + G",
        icon: BarChart3,
        action: () => navigate("/reports"),
      },
      {
        id: "themes",
        label: "Switch Theme / Appearance",
        category: "Preferences",
        icon: Palette,
        action: () => onOpenThemes(),
      },
      {
        id: "shortcuts",
        label: "View Keyboard Shortcuts",
        category: "Preferences",
        shortcut: "?",
        icon: Keyboard,
        action: () => onOpenShortcuts(),
      },
    ],
    [navigate, onOpenThemes, onOpenShortcuts]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!open) return null;

  function runItem(item: CommandItem) {
    onClose();
    item.action();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border shadow-2xl overflow-hidden"
        style={{
          backgroundColor: "var(--pos-surface)",
          borderColor: "var(--pos-border)",
          color: "var(--pos-text)",
        }}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            onClose();
          } else if (e.key === "ArrowDown") {
            e.preventDefault();
            setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActiveIndex((i) =>
              filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
            );
          } else if (e.key === "Enter" && filtered[activeIndex]) {
            e.preventDefault();
            runItem(filtered[activeIndex]);
          }
        }}
      >
        {/* Search Input */}
        <div
          className="flex items-center gap-3 px-4 py-3.5 border-b"
          style={{ borderColor: "var(--pos-border)" }}
        >
          <Search size={18} style={{ color: "var(--pos-muted)" }} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages, actions, themes..."
            className="flex-1 bg-transparent text-sm outline-none border-none!"
            style={{ color: "var(--pos-text)" }}
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg hover:opacity-75"
            style={{ color: "var(--pos-muted)" }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-0.5">
          {filtered.length === 0 ? (
            <div
              className="py-10 text-center text-xs"
              style={{ color: "var(--pos-muted)" }}
            >
              No matching commands found.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => runItem(item)}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-sm transition cursor-pointer"
                  style={{
                    backgroundColor: isActive
                      ? "var(--pos-primary-soft)"
                      : "transparent",
                    color: isActive ? "var(--pos-primary)" : "var(--pos-text)",
                  }}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon size={16} className="shrink-0" />
                    <span className="font-medium truncate">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className="text-[16.5px]"
                      style={{ color: "var(--pos-muted)" }}
                    >
                      {item.category}
                    </span>
                    {item.shortcut && (
                      <kbd
                        className="px-1.5 py-0.5 text-[15px] font-mono rounded border"
                        style={{
                          backgroundColor: "var(--pos-surface-2)",
                          borderColor: "var(--pos-border)",
                          color: "var(--pos-muted)",
                        }}
                      >
                        {item.shortcut}
                      </kbd>
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div
          className="px-4 py-2 border-t flex items-center justify-between text-[16.5px]"
          style={{
            borderColor: "var(--pos-border)",
            backgroundColor: "var(--pos-surface-2)",
            color: "var(--pos-muted)",
          }}
        >
          <span className="flex items-center gap-1.5">
            <Command size={12} /> Command Palette
          </span>
          <span>↑↓ Navigate · ↵ Open · Esc Close</span>
        </div>
      </div>
    </div>
  );
}
