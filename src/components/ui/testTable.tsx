"use client";

import { ColumnDef } from "@tanstack/react-table";
import DataTable from "./dataTable";

type User = {
  id: number;
  name: string;
  email: string;
  role: string;
};

const data: User[] = [
  { id: 1, name: "Deepak", email: "deepak@mail.com", role: "Admin" },
  { id: 2, name: "Rahul", email: "rahul@mail.com", role: "Editor" },
];

const columns: ColumnDef<User>[] = [
  {
    accessorKey: "id",
    header: "ID",
    cell: ({ row }) => (
      <span className="font-medium">{row.getValue("id")}</span>
    ),
  },
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => <span>{row.getValue("name")}</span>,
  },
  {
    accessorKey: "email",
    header: "Email",
    cell: ({ row }) => (
      <span className="text-gray-500">{row.getValue("email")}</span>
    ),
  },
  {
    accessorKey: "role",
    header: "Role",
    cell: ({ row }) => (
      <span className="rounded-full bg-blue-50 px-2 py-1 text-xs font-medium text-blue-600">
        {row.getValue("role")}
      </span>
    ),
  },
];

export default function UsersPage() {
  return (
    <div className="p-6">
      <h1 className="mb-4 text-xl font-semibold">Users</h1>
      <DataTable columns={columns} data={data} />
    </div>
  );
}
