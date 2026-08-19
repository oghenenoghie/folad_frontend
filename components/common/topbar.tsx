"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { useAuth } from "@/components/providers/auth-provider";
import { Button } from "@/components/ui/button";

const ROLE_LABELS: Record<string, string> = {
  super_admin: "Super Admin",
  school_admin: "School Admin",
  teacher: "Teacher",
  head_teacher: "Head Teacher",
  accountant: "Accountant",
  bursar: "Bursar",
  student: "Student",
  guardian: "Guardian",
};

export function Topbar() {
  const { user, logout } = useAuth();
  const router = useRouter();

  async function handleLogout() {
    await logout();
    router.replace("/login");
  }

  return (
    <header className="flex h-14 items-center justify-between border-b border-zinc-200 bg-white px-4 dark:border-zinc-800 dark:bg-zinc-950 sm:px-6">
      <div />
      <div className="flex items-center gap-3">
        {user && (
          <div className="text-right text-sm leading-tight">
            <p className="font-medium text-zinc-900 dark:text-zinc-50">{user.name}</p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {user.roles.map((role) => ROLE_LABELS[role] ?? role).join(", ") || "No role"}
            </p>
          </div>
        )}
        <Button variant="outline" size="sm" onClick={handleLogout}>
          <LogOut className="h-3.5 w-3.5" aria-hidden />
          Sign out
        </Button>
      </div>
    </header>
  );
}
