"use client";

import { DataTable } from "@/components/common/data-table";
import { PageHeader } from "@/components/common/page-header";
import { Badge } from "@/components/ui/badge";
import { useApiList } from "@/lib/use-api-list";
import type { AcademicSession, Term } from "@/types";

export default function SessionsPage() {
  const sessions = useApiList<AcademicSession>("/api/academic-sessions");
  const terms = useApiList<Term>("/api/terms");

  return (
    <div className="flex flex-col gap-8">
      <div>
        <PageHeader title="Academic sessions" description="The school calendar spine." />
        <DataTable
          data={sessions.data}
          loading={sessions.loading}
          error={sessions.error}
          emptyLabel="No sessions yet."
          columns={[
            { header: "Session", cell: (s) => s.name },
            { header: "Starts", cell: (s) => s.start_date },
            { header: "Ends", cell: (s) => s.end_date },
            {
              header: "Status",
              cell: (s) => (s.is_current ? <Badge variant="success">Current</Badge> : <Badge>—</Badge>),
            },
          ]}
        />
      </div>

      <div>
        <PageHeader title="Terms" />
        <DataTable
          data={terms.data}
          loading={terms.loading}
          error={terms.error}
          emptyLabel="No terms yet."
          columns={[
            { header: "Term", cell: (t) => t.name },
            { header: "Starts", cell: (t) => t.start_date },
            { header: "Ends", cell: (t) => t.end_date },
            {
              header: "Status",
              cell: (t) => (t.is_current ? <Badge variant="success">Current</Badge> : <Badge>—</Badge>),
            },
          ]}
        />
      </div>
    </div>
  );
}
