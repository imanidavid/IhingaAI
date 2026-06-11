import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { useRole } from "@/components/role-provider";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Redirecting · IHINGA AI" }] }),
  component: LoginRedirect,
});

function LoginRedirect() {
  const { mounted } = useRole();
  const navigate = useNavigate();

  useEffect(() => {
    if (mounted) navigate({ to: "/signin", replace: true });
  }, [mounted, navigate]);

  return (
    <div className="min-h-screen w-full bg-sidebar grid place-items-center">
      <div className="w-10 h-10 rounded-full border-2 border-amber-glow/30 border-t-amber-glow animate-spin" />
    </div>
  );
}
