import { Navigate, Outlet, useLocation } from "react-router-dom";
import { AdminSidebar } from "../components/admin/AdminSidebar";
import { AdminTopbar } from "../components/admin/AdminTopbar";
import { AdminMobileNav } from "../components/admin/AdminMobileNav";
import { isAuthenticated } from "../services/auth";
import { useRef, useState, useEffect } from "react";

export function AdminLayout() {
  const location = useLocation();
  const mainRef = useRef<HTMLElement | null>(null);
  const [positions] = useState<Record<string, number>>({});

  useEffect(() => {
    const el = mainRef.current;
    if (!el) return;
    el.scrollTop = positions[location.pathname] ?? 0;
    return () => {
      positions[location.pathname] = el.scrollTop;
    };
  }, [location.pathname, positions]);

  if (!isAuthenticated()) {
    return <Navigate to="/admin/sign-in" state={{ from: location }} replace />;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-base">
      {/* Sidebar — fixed height, its own scroll if content ever overflows */}
      <AdminSidebar />

      {/* Column: topbar + scrollable main */}
      <div className="flex min-w-0 flex-1 flex-col">
        <AdminTopbar />
        <main className="flex-1 overflow-y-auto px-4 pb-24 pt-6 sm:px-6 lg:px-8 lg:pb-8">
          <Outlet />
        </main>
      </div>

      <AdminMobileNav />
    </div>
  );
}
