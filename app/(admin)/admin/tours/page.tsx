import Link from "next/link";
import { AdminTable, type AdminTableColumn } from "@/components/admin/AdminTable";
import { AdminButton } from "@/components/admin/AdminButton";

type TourRow = {
  id: string;
  name: string;
  duration: string;
  priceFrom: string;
  status: "Draft" | "Published";
};

const MOCK_TOURS: TourRow[] = [
  {
    id: "1",
    name: "3-Day Sahara Desert Escape",
    duration: "3 days",
    priceFrom: "$399",
    status: "Published",
  },
  {
    id: "2",
    name: "Sunrise Hot Air Balloon Over Marrakech",
    duration: "1 day",
    priceFrom: "$199",
    status: "Draft",
  },
  {
    id: "3",
    name: "7-Day Morocco Highlights",
    duration: "7 days",
    priceFrom: "$1,299",
    status: "Published",
  },
];

const COLUMNS: AdminTableColumn<TourRow>[] = [
  { key: "name", header: "Tour name" },
  { key: "duration", header: "Duration" },
  { key: "priceFrom", header: "Price from" },
  {
    key: "status",
    header: "Status",
    render: (row) => (
      <span
        className={[
          "inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-medium",
          row.status === "Published"
            ? "bg-[var(--foreground)]/10 text-[var(--foreground)] ring-1 ring-[var(--foreground)]/20"
            : "bg-neutral-200/80 text-neutral-600 ring-1 ring-neutral-300/80",
        ].join(" ")}
      >
        {row.status}
      </span>
    ),
  },
  {
    key: "actions",
    header: "Actions",
    render: (row) => (
      <Link
        href={`/admin/tours/edit/${row.id}`}
        className="text-sm font-medium text-[var(--foreground)] underline-offset-2 hover:underline"
      >
        Edit
      </Link>
    ),
  },
];

export default function AdminToursPage() {
  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <AdminButton href="/admin/tours/create" variant="primary">
          + New tour
        </AdminButton>
      </div>
      <AdminTable columns={COLUMNS} data={MOCK_TOURS} />
    </div>
  );
}

