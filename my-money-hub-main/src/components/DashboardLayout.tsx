import { AppSidebar } from "@/components/AppSidebar";
import { TopBar } from "@/components/TopBar";
import { Outlet, useLocation } from "react-router-dom";

const pageMeta: Record<string, { title: string; subtitle: string }> = {
  "/dashboard": { title: "Dashboard", subtitle: "Welcome back, John" },
  "/transactions": { title: "Transactions", subtitle: "Manage your income & expenses" },
  "/categories": { title: "Categories", subtitle: "Organize your transactions" },
  "/budget": { title: "Budget", subtitle: "Set and track your monthly budget" },
  "/reports": { title: "Reports", subtitle: "Charts, analytics & exports" },
};

export function DashboardLayout() {
  const location = useLocation();
  const meta = pageMeta[location.pathname] || { title: "Finance", subtitle: "" };

  return (
    <div className="flex min-h-screen w-full">
      <AppSidebar />
      <div className="flex-1 flex flex-col min-h-screen">
        <TopBar title={meta.title} subtitle={meta.subtitle} />
        <main className="page-container animate-fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
