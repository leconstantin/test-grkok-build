"use client"

import { DataTableColumnHeader } from "@/components/ui/data-table/data-table-column-header"
import { TDataTableFeatures } from "@/components/ui/data-table/data-table-features"
import { createColumnHelper } from "@tanstack/react-table"


// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type OverviewTable = {
  id: string
  amount: number
  status: "pending" | "processing" | "success" | "failed"
  email: string
}

// Use `accessor` for data columns and `display` for columns without one.
const columnHelper = createColumnHelper<TDataTableFeatures, OverviewTable>()

export const columns = columnHelper.columns([
  columnHelper.accessor("status", {
    header: "Status",
  }),
  columnHelper.accessor("email", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Email" />
    ),
  }),
  columnHelper.accessor("amount", {
    header: "Amount",
  }),
])