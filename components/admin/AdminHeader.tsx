"use client";

import { usePathname } from "next/navigation";

const getTitleFromPathname = (pathname: string): string => {
  if (pathname.startsWith("/admin/bookings")) return "Bookings";
  if (pathname.startsWith("/admin/blogs")) return "Blogs";
  if (pathname.startsWith("/admin/tours")) return "Tours";
  if (pathname.startsWith("/admin/dashboard")) return "Dashboard";
  if (pathname.startsWith("/admin/login")) return "Login";
  if (pathname.startsWith("/admin")) return "Admin";
  return "Admin";
};

export function AdminHeader() {
  const pathname = usePathname();
  const title = getTitleFromPathname(pathname);

  return (
    <header className="sticky top-0 z-20 mt-2 border-b border-[var(--admin-card-border)] bg-[var(--background)]/95 backdrop-blur-sm px-4 py-3 md:mt-3 md:px-8">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-[var(--foreground)] md:text-xl">
            {title}
          </h1>
        </div>

        <div className="flex items-center gap-3 rounded-full border border-[var(--admin-card-border)] bg-neutral-50 px-3 py-1.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--foreground)] text-xs font-semibold text-[var(--background)]">
            A
          </div>
          <div className="text-right">
            <p className="text-xs font-medium text-[var(--foreground)]">Admin User</p>
            <p className="text-[11px] text-neutral-500">Super Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
}
