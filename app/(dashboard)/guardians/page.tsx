"use client";

import { DataTable } from "@/components/common/data-table";
import { PageHeader } from "@/components/common/page-header";
import { useApiList } from "@/lib/use-api-list";
import type { Guardian } from "@/types";

export default function GuardiansPage() {
  const { data, loading, error } = useApiList<Guardian>("/api/guardians");

  return (
    <div>
      <PageHeader title="Guardians" description="Parents and guardians linked to students." />
      <DataTable
        data={data}
        loading={loading}
        error={error}
        emptyLabel="No guardians yet."
        columns={[
          { header: "Name", cell: (g) => g.full_name },
          { header: "Phone", cell: (g) => g.phone },
          { header: "Email", cell: (g) => g.email ?? "—" },
          { header: "Occupation", cell: (g) => g.occupation ?? "—" },
        ]}
      />
    </div>
  );
}
