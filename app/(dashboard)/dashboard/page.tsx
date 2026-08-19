"use client";

import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { PageHeader } from "@/components/common/page-header";
import { useAuth } from "@/components/providers/auth-provider";
import { useApiList } from "@/lib/use-api-list";
import type { AcademicSession, ClassArm, Guardian, Staff, Student } from "@/types";

export default function DashboardOverviewPage() {
  const { user } = useAuth();
  const students = useApiList<Student>("/api/students?per_page=1");
  const staff = useApiList<Staff>("/api/staff?per_page=1");
  const guardians = useApiList<Guardian>("/api/guardians?per_page=1");
  const classArms = useApiList<ClassArm>("/api/class-arms?per_page=1");
  const sessions = useApiList<AcademicSession>("/api/academic-sessions?per_page=1");

  const currentSession = sessions.data.find((s) => s.is_current);

  const stats = [
    { label: "Students", value: students },
    { label: "Staff", value: staff },
    { label: "Guardians", value: guardians },
    { label: "Class arms", value: classArms },
  ];

  return (
    <div>
      <PageHeader
        title={`Welcome, ${user?.name.split(" ")[0] ?? "there"}`}
        description={currentSession ? `Current session: ${currentSession.name}` : undefined}
      />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map(({ label, value }) => (
          <Card key={label}>
            <CardHeader>
              <CardDescription>{label}</CardDescription>
            </CardHeader>
            <CardContent className="pt-0 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
              {value.loading || value.error ? "—" : value.total}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
