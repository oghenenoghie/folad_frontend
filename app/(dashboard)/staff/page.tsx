"use client";

import { DataTable } from "@/components/common/data-table";
import { PageHeader } from "@/components/common/page-header";
import { Badge } from "@/components/ui/badge";
import { useApiList } from "@/lib/use-api-list";
import type { Staff } from "@/types";

const STATUS_VARIANT: Record<Staff["status"], "success" | "default" | "warning"> = {
  active: "success",
  on_leave: "warning",
  terminated: "default",
};

export default function StaffPage() {
  const { data, loading, error } = useApiList<Staff>("/api/staff");

  return (
    <div>
      <PageHeader title="Staff" description="Teachers and other school staff." />
      <DataTable
        data={data}
        loading={loading}
        error={error}
        emptyLabel="No staff yet."
        columns={[
          { header: "Staff #", cell: (s) => s.staff_number },
          { header: "Name", cell: (s) => s.full_name },
          { header: "Designation", cell: (s) => s.designation ?? "—" },
          { header: "Phone", cell: (s) => s.phone ?? "—" },
          {
            header: "Status",
            cell: (s) => <Badge variant={STATUS_VARIANT[s.status]}>{s.status.replace("_", " ")}</Badge>,
          },
        ]}
      />
    </div>
  );
}
