import type { ReactNode } from "react";
import { Spinner } from "@/components/ui/spinner";

export interface Column<T> {
  header: string;
  cell: (row: T) => ReactNode;
}

export function DataTable<T extends { id: number }>({
  columns,
  data,
  loading,
  error,
  emptyLabel = "No records yet.",
}: {
  columns: Column<T>[];
  data: T[];
  loading: boolean;
  error: string | null;
  emptyLabel?: string;
}) {
  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner className="h-5 w-5 text-zinc-400" />
      </div>
    );
  }

  if (error) {
    return <p className="py-12 text-center text-sm text-red-600 dark:text-red-400">{error}</p>;
  }

  if (data.length === 0) {
    return <p className="py-12 text-center text-sm text-zinc-500 dark:text-zinc-400">{emptyLabel}</p>;
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-zinc-200 bg-zinc-50 text-left dark:border-zinc-800 dark:bg-zinc-900">
            {columns.map((col) => (
              <th key={col.header} className="whitespace-nowrap px-4 py-2.5 font-medium text-zinc-600 dark:text-zinc-400">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.id} className="border-b border-zinc-100 last:border-0 dark:border-zinc-900">
              {columns.map((col) => (
                <td key={col.header} className="whitespace-nowrap px-4 py-2.5 text-zinc-800 dark:text-zinc-200">
                  {col.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
