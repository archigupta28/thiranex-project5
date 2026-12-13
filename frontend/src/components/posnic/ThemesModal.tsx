import { Check, Moon, Palette, Sun, X } from "lucide-react";
import { useTheme, type ThemeDefinition } from "../../contexts/ThemeContext";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function ThemesModal({ open, onClose }: Props) {
  const { themeId, setThemeId, themes } = useTheme();

  const lightThemes = themes.filter((t) => t.mode === "light");
  const darkThemes = themes.filter((t) => t.mode === "dark");

  function renderGrid(list: ThemeDefinition[]) {
    return (
      <div className="grid grid-cols-1 gap-2.5">
        {list.map((t) => {
          const active = t.id === themeId;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setThemeId(t.id)}
              className="flex items-center justify-between p-3 rounded-[3px] border text-left transition cursor-pointer"
              style={{
                backgroundColor: active
                  ? "var(--pos-primary-soft)"
                  : "var(--pos-surface-2)",
                borderColor: active
                  ? "var(--theme-primary-color, #506fe4)"
                  : "var(--theme-border-color, #D7DCE5)",
              }}
            >
              <div className="min-w-0 pr-3">
                <div className="flex items-center gap-2">
                  <span className="text-[21px] font-medium">{t.name}</span>
                  {active && (
                    <span
                      className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-[3px] text-[15px] font-semibold text-white"
                      style={{
                        backgroundColor: "var(--theme-primary-color, #506fe4)",
                      }}
                    >
                      <Check size={12} /> Active
                    </span>
                  )}
                </div>
                <p
                  className="text-[18px] mt-0.5 truncate"
                  style={{ color: "var(--theme-text-muted, #8A98AC)" }}
                >
                  {t.description}
                </p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <span
                  className="h-5 w-5 rounded-full border"
                  style={{
                    backgroundColor: t.colors.bg,
                    borderColor: t.colors.border,
                  }}
                />
                <span
                  className="h-5 w-5 rounded-full border"
                  style={{
                    backgroundColor: t.colors.primary,
                    borderColor: t.colors.border,
                  }}
                />
              </div>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Posnic Slide-Over Drawer (.infobar-settings-sidebar) */}
      <aside
        className={`infobar-settings-sidebar fixed inset-y-0 right-0 z-50 border-l shadow-2xl flex flex-col ${
          open ? "translate-x-0" : "translate-x-full pointer-events-none"
        }`}
        style={{
          backgroundColor: "var(--theme-card-bg, #ffffff)",
          borderColor: "var(--theme-border-color, #D7DCE5)",
          color: "var(--theme-text-primary, #141d46)",
        }}
        aria-hidden={!open}
      >
        <div
          className="px-5 py-4 border-b flex items-center justify-between shrink-0"
          style={{
            borderColor: "var(--theme-border-color, #D7DCE5)",
            backgroundColor: "var(--pos-surface-2)",
          }}
        >
          <div className="flex items-center gap-2.5">
            <Palette
              size={18}
              style={{ color: "var(--theme-primary-color, #506fe4)" }}
            />
            <div>
              <h2 className="text-[24px] font-medium">Themes & Appearance</h2>
              <p
                className="text-[18px]"
                style={{ color: "var(--theme-text-muted, #8A98AC)" }}
              >
                Posnic counter color presets
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="btn-round flex items-center justify-center hover:opacity-75 cursor-pointer"
            style={{ color: "var(--theme-text-muted, #8A98AC)" }}
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5 space-y-6 flex-1 overflow-y-auto">
          <div>
            <div
              className="flex items-center gap-1.5 text-[16.5px] font-medium uppercase tracking-wider mb-3"
              style={{ color: "var(--theme-text-muted, #8A98AC)" }}
            >
              <Sun size={16} /> Light Themes
            </div>
            {renderGrid(lightThemes)}
          </div>

          <div>
            <div
              className="flex items-center gap-1.5 text-[16.5px] font-medium uppercase tracking-wider mb-3"
              style={{ color: "var(--theme-text-muted, #8A98AC)" }}
            >
              <Moon size={16} /> Dark Themes
            </div>
            {renderGrid(darkThemes)}
          </div>
        </div>
      </aside>
    </>
  );
}
