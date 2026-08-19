"use client";

import { DataTable } from "@/components/common/data-table";
import { PageHeader } from "@/components/common/page-header";
import { useApiList } from "@/lib/use-api-list";
import type { ClassArm } from "@/types";

export default function ClassesPage() {
  const { data, loading, error } = useApiList<ClassArm>("/api/class-arms");

  return (
    <div>
      <PageHeader title="Classes" description="Class levels and their arms." />
      <DataTable
        data={data}
        loading={loading}
        error={error}
        emptyLabel="No classes set up yet."
        columns={[
          { header: "Class", cell: (c) => c.full_name },
          { header: "Form teacher", cell: (c) => c.form_teacher?.full_name ?? "Unassigned" },
          { header: "Capacity", cell: (c) => c.capacity ?? "—" },
          { header: "Enrolled", cell: (c) => c.enrolled_count ?? 0 },
        ]}
      />
    </div>
  );
}
