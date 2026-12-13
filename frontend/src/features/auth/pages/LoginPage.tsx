import { useState, type FormEvent } from "react";
import { Navigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  Palette,
  ShieldCheck,
  Store,
  UserCheck,
  UserCog,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { useAuth } from "../../../contexts/AuthContext";
import { useTheme } from "../../../contexts/ThemeContext";
import { useToast } from "../../../contexts/ToastContext";

export default function LoginPage() {
  const { user, loading, isConfigured, signIn, signUp } = useAuth();
  const { theme, themes, setThemeId } = useTheme();
  const toast = useToast();

  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showThemes, setShowThemes] = useState(false);

  if (!loading && user) {
    return <Navigate to="/" replace />;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      if (mode === "signin") {
        await signIn(email.trim(), password);
        toast.success({ title: "Welcome back to KapdaGhar POS" });
      } else {
        await signUp(email.trim(), password, fullName.trim());
        toast.success({
          title: "Account created",
          description: "Check your email or sign in.",
        });
        setMode("signin");
      }
    } catch (err: any) {
      setErrorMsg(err?.message || "Authentication failed");
    } finally {
      setSubmitting(false);
    }
  }

  function quickFillRole(role: "admin" | "manager" | "cashier") {
    const presets = {
      admin: { email: "admin@kapdaghar.com", pass: "admin123" },
      manager: { email: "manager@kapdaghar.com", pass: "manager123" },
      cashier: { email: "cashier@kapdaghar.com", pass: "cashier123" },
    };
    setMode("signin");
    setEmail(presets[role].email);
    setPassword(presets[role].pass);
    setErrorMsg(null);
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 relative transition-colors"
      style={{ backgroundColor: "var(--pos-bg)", color: "var(--pos-text)" }}
    >
      {/* Top-right Theme Picker Pill (Posnic style) */}
      <div className="fixed top-4 right-4 z-20">
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowThemes((v) => !v)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium shadow-sm transition hover:opacity-90"
            style={{
              backgroundColor: "var(--pos-surface)",
              borderColor: "var(--pos-border)",
              color: "var(--pos-text)",
            }}
          >
            <Palette size={15} style={{ color: "var(--pos-primary)" }} />
            <span>{theme.name}</span>
          </button>

          {showThemes && (
            <div
              className="absolute right-0 mt-2 w-56 rounded-xl border shadow-xl p-2 grid grid-cols-1 gap-1 z-30"
              style={{
                backgroundColor: "var(--pos-surface)",
                borderColor: "var(--pos-border)",
              }}
            >
              {themes.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setThemeId(t.id);
                    setShowThemes(false);
                  }}
                  className="flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition text-left"
                  style={{
                    backgroundColor:
                      t.id === theme.id ? "var(--pos-primary-soft)" : "transparent",
                    color:
                      t.id === theme.id ? "var(--pos-primary)" : "var(--pos-text)",
                  }}
                >
                  <span className="font-medium">{t.name}</span>
                  <span
                    className="h-3.5 w-3.5 rounded-full border"
                    style={{
                      backgroundColor: t.colors.primary,
                      borderColor: t.colors.border,
                    }}
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Centered Posnic Login Card */}
      <div
        className="w-full max-w-md rounded-[6px] border shadow-sm overflow-hidden"
        style={{
          backgroundColor: "var(--theme-card-bg, #ffffff)",
          borderColor: "var(--theme-border-color, #D7DCE5)",
        }}
      >
        {/* Card Header */}
        <div
          className="px-7 pt-7 pb-5 border-b text-center"
          style={{
            borderColor: "var(--theme-border-color, #D7DCE5)",
            backgroundColor: "var(--pos-surface-2, #f9faff)",
          }}
        >
          <div
            className="mx-auto mb-3 h-12 w-12 rounded-[6px] flex items-center justify-center text-white"
            style={{ backgroundColor: "var(--theme-primary-color, #506fe4)" }}
          >
            <Store size={24} />
          </div>
          <h1 className="text-[33px] font-medium tracking-tight">KapdaGhar POS</h1>
          <p
            className="text-[19.5px] mt-1"
            style={{ color: "var(--theme-text-muted, #8A98AC)" }}
          >
            {mode === "signin"
              ? "Sign in to your garment store workspace"
              : "Create your store operator account"}
          </p>
        </div>

        {/* Form Body */}
        <div className="p-7 space-y-5">
          {!isConfigured && (
            <div className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50/90 p-3 text-xs text-amber-900">
              <AlertCircle size={16} className="shrink-0 mt-0.5 text-amber-600" />
              <div>
                <p className="font-semibold">Supabase credentials missing</p>
                <p className="mt-0.5 opacity-90">
                  Add <code>VITE_SUPABASE_URL</code> and{" "}
                  <code>VITE_SUPABASE_ANON_KEY</code> in{" "}
                  <code>apps/desktop-ui/.env</code> and run{" "}
                  <code>supabase/schema.sql</code>.
                </p>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="flex items-center gap-2 rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
              <AlertCircle size={15} className="shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <div>
                <label className="block text-xs font-medium mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Chhaya Garments"
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition"
                  style={{
                    backgroundColor: "var(--pos-surface-2)",
                    borderColor: "var(--pos-border)",
                    color: "var(--pos-text)",
                  }}
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2"
                  style={{ color: "var(--pos-muted)" }}
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@store.com"
                  className="w-full rounded-xl border pl-10 pr-3.5 py-2.5 text-sm outline-none transition"
                  style={{
                    backgroundColor: "var(--pos-surface-2)",
                    borderColor: "var(--pos-border)",
                    color: "var(--pos-text)",
                  }}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2"
                  style={{ color: "var(--pos-muted)" }}
                />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border pl-10 pr-10 py-2.5 text-sm outline-none transition"
                  style={{
                    backgroundColor: "var(--pos-surface-2)",
                    borderColor: "var(--pos-border)",
                    color: "var(--pos-text)",
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md hover:opacity-75"
                  style={{ color: "var(--pos-muted)" }}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn w-full font-medium text-white transition flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
              style={{ backgroundColor: "var(--theme-primary-color, #506fe4)" }}
            >
              {submitting && <Loader2 size={16} className="animate-spin" />}
              <span>
                {mode === "signin" ? "Sign In to POS" : "Create Account"}
              </span>
            </button>
          </form>

          {/* Posnic-style One-Tap Role Quick-Fill */}
          <div className="pt-2 border-t" style={{ borderColor: "var(--pos-border)" }}>
            <p
              className="text-[16.5px] font-medium uppercase tracking-wider mb-2.5 text-center"
              style={{ color: "var(--pos-muted)" }}
            >
              Quick Fill Credentials
            </p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => quickFillRole("admin")}
                className="flex items-center justify-center gap-1.5 rounded-xl border py-2 px-2 text-xs font-medium transition hover:opacity-80 cursor-pointer"
                style={{
                  backgroundColor: "var(--pos-surface-2)",
                  borderColor: "var(--pos-border)",
                }}
              >
                <ShieldCheck size={14} style={{ color: "var(--pos-primary)" }} />
                <span>Admin</span>
              </button>
              <button
                type="button"
                onClick={() => quickFillRole("manager")}
                className="flex items-center justify-center gap-1.5 rounded-xl border py-2 px-2 text-xs font-medium transition hover:opacity-80 cursor-pointer"
                style={{
                  backgroundColor: "var(--pos-surface-2)",
                  borderColor: "var(--pos-border)",
                }}
              >
                <UserCog size={14} style={{ color: "var(--pos-primary)" }} />
                <span>Manager</span>
              </button>
              <button
                type="button"
                onClick={() => quickFillRole("cashier")}
                className="flex items-center justify-center gap-1.5 rounded-xl border py-2 px-2 text-xs font-medium transition hover:opacity-80 cursor-pointer"
                style={{
                  backgroundColor: "var(--pos-surface-2)",
                  borderColor: "var(--pos-border)",
                }}
              >
                <UserCheck size={14} style={{ color: "var(--pos-primary)" }} />
                <span>Cashier</span>
              </button>
            </div>
          </div>

          <div className="text-center text-xs" style={{ color: "var(--pos-muted)" }}>
            {mode === "signin" ? (
              <>
                New store setup?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setMode("signup");
                    setErrorMsg(null);
                  }}
                  className="font-semibold hover:underline cursor-pointer"
                  style={{ color: "var(--pos-primary)" }}
                >
                  Create an account
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setMode("signin");
                    setErrorMsg(null);
                  }}
                  className="font-semibold hover:underline cursor-pointer"
                  style={{ color: "var(--pos-primary)" }}
                >
                  Sign in
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
