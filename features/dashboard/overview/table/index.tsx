import { DataTable } from "@/components/ui/data-table"
import { columns, } from "./columns"

type OverviewTable = {
  id: string
  amount: number
  status: "pending" | "processing" | "success" | "failed"
  email: string
}

export const overviewTable: OverviewTable[] = [
  {
    id: "728ed52f",
    amount: 100,
    status: "pending",
    email: "m@example.com",
  },
  {
    id: "489e1d42",
    amount: 125,
    status: "processing",
    email: "example@gmail.com",
  },
]

import React from 'react'

export default function OverviewTableComponent() {
  return (
 <DataTable data={overviewTable} columns={columns} />
  )
}
