import { LayoutDashboard, ArrowLeftRight, Tag, Wallet, FileBarChart, LogOut, DollarSign, Menu, X } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useState } from "react";

const navItems = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Transactions", url: "/transactions", icon: ArrowLeftRight },
  { title: "Categories", url: "/categories", icon: Tag },
  { title: "Budget", url: "/budget", icon: Wallet },
  { title: "Reports", url: "/reports", icon: FileBarChart },
];

export function AppSidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile toggle */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-card border shadow-sm"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 bg-foreground/20 z-30" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static z-40 h-screen w-64 flex flex-col transition-transform duration-200 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
        style={{ background: "hsl(var(--sidebar-bg))" }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-6 border-b" style={{ borderColor: "hsl(var(--sidebar-hover))" }}>
          <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center">
            <DollarSign className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold font-display" style={{ color: "hsl(0, 0%, 95%)" }}>
            FinTrack
          </span>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.url}
              to={item.url}
              end
              className="sidebar-link"
              activeClassName="sidebar-link-active"
              onClick={() => setMobileOpen(false)}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.title}</span>
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="px-3 py-4 border-t" style={{ borderColor: "hsl(var(--sidebar-hover))" }}>
          <NavLink to="/" className="sidebar-link" activeClassName="">
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </NavLink>
        </div>
      </aside>
    </>
  );
}
