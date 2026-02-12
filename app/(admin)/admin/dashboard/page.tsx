import { AdminStats, type AdminStat } from "@/components/admin/AdminStats";
import { AdminCard } from "@/components/admin/AdminCard";

const MOCK_STATS: AdminStat[] = [
  { label: "Total bookings", value: 128, hint: "All-time confirmed reservations" },
  { label: "Active tours", value: 24, hint: "Published and bookable packages" },
  { label: "Blog posts", value: 36, hint: "Stories, guides & announcements" },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm text-neutral-500 mb-1">Overview</p>
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] md:text-3xl">
          Welcome back
        </h2>
      </div>

      <AdminStats stats={MOCK_STATS} />

      <div className="grid gap-4 md:grid-cols-2">
        <AdminCard
          title="Recent activity"
          description="A quick snapshot of recent changes in your travel business."
        >
          <ul className="space-y-2 text-sm text-neutral-700">
            <li>• 3 new bookings were created in the last 24 hours.</li>
            <li>• 1 tour package was updated: “Sunrise Desert Escape”.</li>
            <li>• 2 new blog posts were drafted and pending review.</li>
          </ul>
        </AdminCard>

        <AdminCard
          title="Next steps"
          description="When backend and authentication are ready, these tiles can surface live metrics."
        >
          <ol className="list-decimal space-y-1 pl-4 text-sm text-neutral-700">
            <li>Connect bookings to your database or external booking engine.</li>
            <li>Secure this area with a proper auth provider.</li>
            <li>Replace mock data with live analytics and insights.</li>
          </ol>
        </AdminCard>
      </div>
    </div>
  );
}
