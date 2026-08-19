"use client";

import { DataTable } from "@/components/common/data-table";
import { PageHeader } from "@/components/common/page-header";
import { Badge } from "@/components/ui/badge";
import { useApiList } from "@/lib/use-api-list";
import type { Student } from "@/types";

const STATUS_VARIANT: Record<Student["status"], "success" | "default" | "warning" | "destructive"> = {
  enrolled: "success",
  graduated: "default",
  suspended: "warning",
  withdrawn: "destructive",
};

export default function StudentsPage() {
  const { data, loading, error } = useApiList<Student>("/api/students");

  return (
    <div>
      <PageHeader title="Students" description="Everyone currently on the school roll." />
      <DataTable
        data={data}
        loading={loading}
        error={error}
        emptyLabel="No students yet."
        columns={[
          { header: "Admission #", cell: (s) => s.admission_number },
          { header: "Name", cell: (s) => s.full_name },
          { header: "Gender", cell: (s) => s.gender },
          { header: "Class", cell: (s) => s.current_class_arm?.full_name ?? "Unplaced" },
          {
            header: "Status",
            cell: (s) => <Badge variant={STATUS_VARIANT[s.status]}>{s.status}</Badge>,
          },
        ]}
      />
    </div>
  );
}
