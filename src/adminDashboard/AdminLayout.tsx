
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Network,
  Package,
  ShieldCheck,
  ClipboardList,
  Settings,
  LogOut,
  Menu,
  X,
  Coins,
} from "lucide-react";
import { useState } from "react";

const navigation = [
  { name: "Overview", path: "/admin", icon: LayoutDashboard, end: true },
  { name: "Users", path: "/admin/users", icon: Users },
  { name: "Referrals", path: "/admin/referrals", icon: Network },
  { name: "Packages", path: "/admin/packages", icon: Package },
  { name: "KYC Queue", path: "/admin/kyc", icon: ShieldCheck },
  { name: "Audit Logs", path: "/admin/audit-logs", icon: ClipboardList },
  { name: "Settings", path: "/admin/settings", icon: Settings },
];

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#F5F0E6]">
      {sidebarOpen && (
        <button
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/70 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-[#D4AF37]/15 bg-[#0D0D0D] transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-[#D4AF37]/15 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4AF37] text-lg font-bold text-black">
              G
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-wide">GlobalCoinX</h1>
              <p className="text-xs tracking-[0.2em] text-[#D4AF37]">
                ADMIN PANEL
              </p>
            </div>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="text-[#9A9488] lg:hidden"
            aria-label="Close menu"
          >
            <X size={21} />
          </button>
        </div>

        <div className="px-5 pb-3 pt-8">
          <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#777168]">
            Management
          </p>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-4">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                    isActive
                      ? "border border-[#D4AF37]/25 bg-[#D4AF37]/10 font-semibold text-[#F1CB7E]"
                      : "text-[#9A9488] hover:bg-white/[0.04] hover:text-[#F5F0E6]"
                  }`
                }
              >
                <Icon size={18} />
                {item.name}
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-[#D4AF37]/15 p-4">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-[#E05A5A] transition hover:bg-[#E05A5A]/10"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      <div className="min-h-screen lg:pl-72">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-[#D4AF37]/15 bg-[#080808]/95 px-5 backdrop-blur-xl sm:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="text-[#D4AF37] lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={23} />
            </button>

            <div>
              <p className="text-sm font-semibold">Administration</p>
              <p className="text-xs text-[#777168]">
                GlobalCoinX Control Center
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium">Administrator</p>
              <p className="text-xs text-[#9A9488]">Admin Panel</p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#F1CB7E]">
              <Coins size={19} />
            </div>
          </div>
        </header>

        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
