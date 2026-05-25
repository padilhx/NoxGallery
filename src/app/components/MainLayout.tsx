import { Outlet, Link, useLocation } from "react-router";
import { LayoutDashboard, Calendar, Users, LogOut } from "lucide-react";
import { motion } from "motion/react";

export function MainLayout() {
  const location = useLocation();

  const navItems = [
    { path: "/", icon: LayoutDashboard, label: "Dashboard" },
    { path: "/appointments", icon: Calendar, label: "Agendamentos" },
    { path: "/patients", icon: Users, label: "Pacientes" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex">
      <aside className="w-20 bg-[#14141f] border-r border-gray-800/50 flex flex-col items-center py-6 space-y-8">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
          <span className="text-white font-bold text-lg">M</span>
        </div>

        <nav className="flex-1 flex flex-col space-y-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                className="relative group"
                title={item.label}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                    isActive
                      ? "bg-blue-500/10 text-blue-500"
                      : "text-gray-400 hover:text-white hover:bg-gray-800/50"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-blue-500 rounded-r"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <Link
          to="/login"
          className="w-12 h-12 rounded-xl flex items-center justify-center text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
          title="Sair"
        >
          <LogOut className="w-5 h-5" />
        </Link>
      </aside>

      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
