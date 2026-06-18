import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { HelpCircle, BookOpen, FileText, Gamepad2, Menu, X } from "lucide-react";

const navItems = [
  { label: "Gaming", path: "/", icon: Gamepad2, color: "text-red-600" },
  { label: "FAQ", path: "/faq", icon: HelpCircle, color: "text-red-600" },
  { label: "Guide", path: "/guide", icon: BookOpen, color: "text-red-600" },
  { label: "Terms & Conditions", path: "/terms", icon: FileText, color: "text-red-600" },
];

const Navbar = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="bg-white border-b border-gray-200 px-4 md:px-6">
        <div className="hidden md:flex items-center gap-10 py-2">
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-2 py-2 text-sm font-medium transition ${
                  active
                    ? "text-red-600 border-b-2 border-red-600"
                    : "text-gray-500 hover:text-red-600"
                }`}
              >
                <item.icon size={16} className={active ? "text-red-600" : item.color} />
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="flex md:hidden items-center justify-between py-2.5">
          <span className="text-sm font-semibold text-gray-900">
            {navItems.find((n) => n.path === location.pathname)?.label || "E-Rupai"}
          </span>
          <button onClick={() => setOpen(true)} className="p-1.5 hover:bg-gray-100 rounded-lg transition">
            <Menu size={22} className="text-gray-700" />
          </button>
        </div>
      </nav>

      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <div className="absolute top-0 right-0 w-72 h-full bg-white shadow-xl">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
              <span className="text-sm font-bold text-gray-900">Menu</span>
              <button onClick={() => setOpen(false)} className="p-1 hover:bg-gray-100 rounded transition">
                <X size={20} className="text-gray-500" />
              </button>
            </div>
            <div className="py-2">
              {navItems.map((item) => {
                const active = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 text-sm font-medium transition ${
                      active
                        ? "text-red-600 bg-red-50 border-r-3 border-red-600"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <item.icon size={18} className={active ? "text-red-600" : item.color} />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
