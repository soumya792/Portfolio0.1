import { NavLink } from "react-router-dom";
import {
  Gauge,
  Box,
  FileText,
  ClipboardList,
  Calendar,
  Wrench,
  BarChart2,
  Bell,
  UserCircle,
  Settings2,
} from "lucide-react";

const navItems = [
  { to: "/home", label: "Dashboard", icon: Gauge },
  { to: "/home#incidents", label: "Fire Incidents", icon: FileText },
  { to: "/assets", label: "Equipment / Assets", icon: Box },
  { to: "/assets#inspections", label: "Inspections", icon: Calendar },
  { to: "/work-orders", label: "Work Orders", icon: ClipboardList },
  { to: "/work-orders#maintenance", label: "Maintenance", icon: Wrench },
  { to: "/home#reports", label: "Reports", icon: BarChart2 },
  { to: "/home#notifications", label: "Notifications", icon: Bell },
  { to: "/profile", label: "Profile", icon: UserCircle },
  { to: "/settings", label: "Settings", icon: Settings2 },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-mark">FS</div>
        <div>
          <p className="eyebrow">Fire Safety</p>
          <strong>Operations</strong>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
          >
            <Icon className="nav-icon" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
