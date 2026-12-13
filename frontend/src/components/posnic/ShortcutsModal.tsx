import { Keyboard, X } from "lucide-react";

type Props = {
  open: boolean;
  onClose: () => void;
};

const SHORTCUT_GROUPS = [
  {
    title: "Navigation",
    items: [
      { keys: ["Alt", "D"], label: "Dashboard" },
      { keys: ["Alt", "S"], label: "Sales / POS Terminal" },
      { keys: ["Alt", "I"], label: "Inventory (Maal)" },
      { keys: ["Alt", "P"], label: "Purchases (Khareed)" },
      { keys: ["Alt", "C"], label: "Customers (Grahak)" },
      { keys: ["Alt", "R"], label: "Returns (Wapsi)" },
      { keys: ["Alt", "B"], label: "Cash Book (Hisaab)" },
      { keys: ["Alt", "G"], label: "Business Reports" },
    ],
  },
  {
    title: "Workspace & Tools",
    items: [
      { keys: ["Ctrl", "K"], label: "Open Command Palette" },
      { keys: ["?"], label: "Show Keyboard Shortcuts" },
      { keys: ["Esc"], label: "Close Active Modal / Palette" },
    ],
  },
];

export default function ShortcutsModal({ open, onClose }: Props) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border shadow-2xl overflow-hidden"
        style={{
          backgroundColor: "var(--pos-surface)",
          borderColor: "var(--pos-border)",
          color: "var(--pos-text)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="px-6 py-4 border-b flex items-center justify-between"
          style={{
            borderColor: "var(--pos-border)",
            backgroundColor: "var(--pos-surface-2)",
          }}
        >
          <div className="flex items-center gap-2.5">
            <Keyboard size={19} style={{ color: "var(--pos-primary)" }} />
            <div>
              <h2 className="text-base font-bold">Keyboard Shortcuts</h2>
              <p className="text-xs" style={{ color: "var(--pos-muted)" }}>
                Fast mouse-free POS navigation
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:opacity-75 cursor-pointer"
            style={{ color: "var(--pos-muted)" }}
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          {SHORTCUT_GROUPS.map((group) => (
            <div key={group.title}>
              <h3
                className="text-xs font-semibold uppercase tracking-wider mb-3"
                style={{ color: "var(--pos-muted)" }}
              >
                {group.title}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {group.items.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between px-3 py-2 rounded-xl border text-xs"
                    style={{
                      backgroundColor: "var(--pos-surface-2)",
                      borderColor: "var(--pos-border)",
                    }}
                  >
                    <span className="font-medium">{item.label}</span>
                    <div className="flex items-center gap-1">
                      {item.keys.map((k) => (
                        <kbd
                          key={k}
                          className="px-1.5 py-0.5 rounded border font-mono text-[16.5px]"
                          style={{
                            backgroundColor: "var(--pos-surface)",
                            borderColor: "var(--pos-border)",
                          }}
                        >
                          {k}
                        </kbd>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
