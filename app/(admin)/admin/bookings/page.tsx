import { AdminTable, type AdminTableColumn } from "@/components/admin/AdminTable";

type BookingRow = {
  id: string;
  name: string;
  tour: string;
  date: string;
  status: "Pending" | "Confirmed" | "Cancelled";
};

const MOCK_BOOKINGS: BookingRow[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    tour: "Sahara Desert Under the Stars",
    date: "2026-03-12",
    status: "Confirmed",
  },
  {
    id: "2",
    name: "David Lee",
    tour: "Atlas Mountains Day Hike",
    date: "2026-03-15",
    status: "Pending",
  },
  {
    id: "3",
    name: "Amira El Fassi",
    tour: "Hidden Gems of Marrakech",
    date: "2026-03-20",
    status: "Cancelled",
  },
];

const COLUMNS: AdminTableColumn<BookingRow>[] = [
  { key: "name", header: "Name" },
  { key: "tour", header: "Tour" },
  { key: "date", header: "Date" },
  {
    key: "status",
    header: "Status",
    render: (row) => {
      const styleMap: Record<BookingRow["status"], string> = {
        Pending: "bg-amber-100 text-amber-800 ring-1 ring-amber-200",
        Confirmed: "bg-[var(--foreground)]/10 text-[var(--foreground)] ring-1 ring-[var(--foreground)]/20",
        Cancelled: "bg-neutral-200/80 text-neutral-600 ring-1 ring-neutral-300/80",
      };

      return (
        <span
          className={[
            "inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-medium",
            styleMap[row.status],
          ].join(" ")}
        >
          {row.status}
        </span>
      );
    },
  },
];

export default function AdminBookingsPage() {
  return (
    <div>
      <AdminTable columns={COLUMNS} data={MOCK_BOOKINGS} />
    </div>
  );
}

