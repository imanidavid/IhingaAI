import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Leaf, Mail, Lock, ArrowRight, Sparkles, Loader2, Sun, Moon } from "lucide-react";
import { useRole } from "@/components/role-provider";
import { useTheme } from "@/components/theme-provider";
import { ROLE_META, ALL_ROLES, type Role } from "@/lib/roles";
import hero from "@/assets/hero-rwanda.jpg";

export const Route = createFileRoute("/signin")({
  head: () => ({ meta: [{ title: "Sign in · IHINGA AI" }] }),
  component: SignInPage,
});

function SignInPage() {
  const { role, mounted } = useRole();
  const navigate = useNavigate();
  const { theme, toggle } = useTheme();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState<Role>("farmer");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (mounted && role) navigate({ to: "/dashboard" });
  }, [mounted, role, navigate]);

  const submit = () => {
    setError(null);
    if (!email.trim()) return setError("Enter your email or phone");
    setLoading(true);
    setTimeout(() => {
      sessionStorage.setItem("ihinga-pending", JSON.stringify({ email: email.trim(), role: selectedRole }));
      navigate({ to: "/otp", search: { mode: "signin" } as any });
    }, 700);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-background text-foreground">
      <img src={hero} alt="" className="absolute inset-0 w-full h-full object-cover opacity-[0.08]" />
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background/85 to-transparent" />
      <div className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-forest/10 blur-3xl" />

      <button
        onClick={toggle}
        aria-label="Toggle theme"
        className="absolute top-4 right-4 z-20 grid place-items-center w-10 h-10 rounded-xl bg-card border border-border shadow-sm hover:bg-secondary transition"
      >
        {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
      </button>

      <div className="relative z-10 grid lg:grid-cols-2 min-h-screen">
        {/* Left cinematic panel */}
        <div className="hidden lg:flex flex-col justify-between p-12 xl:p-16">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="grid place-items-center w-12 h-12 rounded-2xl bg-gradient-sunrise shadow-glow">
              <Leaf className="w-6 h-6 text-primary-foreground" strokeWidth={2.5} />
            </div>
            <div>
              <div className="font-display text-2xl tracking-tight">IHINGA AI</div>
              <div className="text-[11px] text-muted-foreground/60 uppercase tracking-widest">
                Agricultural Intelligence
              </div>
            </div>
          </Link>

          <div className="space-y-6 max-w-lg">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-card border border-border text-[11px] uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-primary" /> Secure operator login
            </div>
            <h1 className="font-display text-5xl xl:text-6xl leading-[1.05] text-balance">
              Welcome back<br />
              <span className="text-primary">to the network.</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-md">
              Stations, satellites and 412,000 fields are waiting for your next decision.
            </p>
          </div>
        </div>

        {/* Right form */}
        <div className="flex items-center justify-center p-6 lg:p-12">
          <div className="w-full max-w-md bg-card border border-border rounded-3xl p-8 lg:p-10 shadow-lg">
            <div className="lg:hidden flex items-center gap-3 mb-6">
              <div className="grid place-items-center w-11 h-11 rounded-xl bg-gradient-sunrise">
                <Leaf className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="font-display text-xl">IHINGA AI</div>
            </div>

            <h2 className="font-display text-3xl">Sign in</h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Sign in to access the platform.
            </p>

            <form
              onSubmit={(e) => { e.preventDefault(); submit(); }}
              className="mt-6 space-y-4"
            >
              <Field icon={Mail} label="Email or phone">
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jean@ihinga.rw"
                  className="w-full bg-transparent outline-none text-sm placeholder:text-muted-foreground/40"
                />
              </Field>

              <Field icon={Lock} label="Password">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="pass123"
                  className="w-full bg-transparent outline-none text-sm placeholder:text-muted-foreground/40"
                />
              </Field>

              <div>
                <label className="text-[11px] uppercase tracking-widest text-muted-foreground">
                  Sign in as
                </label>
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value as Role)}
                  className="mt-1.5 w-full rounded-xl bg-muted/50 border border-border px-4 py-3 text-sm outline-none focus:border-primary/50 transition"
                >
                  {ALL_ROLES.map((r) => (
                    <option key={r} value={r} className="bg-background">
                      {ROLE_META[r].label}
                    </option>
                  ))}
                </select>
              </div>

              {error && (
                <div className="text-xs text-clay bg-clay/10 border border-clay/30 rounded-lg px-3 py-2 animate-fade-in">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-sunrise text-primary-foreground font-semibold shadow-md hover:shadow-lg transition-all disabled:opacity-60"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-4 h-4" />}
                Sign in
              </button>

            </form>

            <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
              <Link to="/forgot" className="hover:text-primary transition">Forgot password?</Link>
              <Link to="/signup" className="hover:text-primary transition">Create account &rarr;</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ icon: Icon, label, children }: { icon: any; label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-[11px] uppercase tracking-widest text-muted-foreground">{label}</label>
      <div className="mt-1.5 flex items-center gap-3 rounded-xl bg-muted/50 border border-border px-4 py-3 focus-within:border-primary/50 transition">
        <Icon className="w-4 h-4 text-primary/80 shrink-0" />
        {children}
      </div>
    </div>
  );
}
