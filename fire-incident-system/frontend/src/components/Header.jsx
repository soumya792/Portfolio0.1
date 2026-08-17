import { Flame, Search, Bell, User } from "lucide-react";
import { useMemo } from "react";

export default function Header({ subtitle }) {
  const today = useMemo(() => {
    return new Date().toLocaleString(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }, []);

  return (
    <header className="app-header">
      <div className="brand-row">
        <div className="brand-mark header-mark">
          <Flame size={18} />
        </div>
        <div>
          <p className="eyebrow">Operational Command</p>
          <h1>Fire Incident System</h1>
        </div>
      </div>

      {subtitle ? <p className="header-subtitle">{subtitle}</p> : null}

      <div className="header-controls">
        <div className="search-wrap">
          <Search className="search-icon" />
          <input className="search-input" placeholder="Search incidents, assets, work orders..." />
        </div>

        <div className="header-actions">
          <button className="notif-btn" aria-label="Notifications">
            <Bell />
            <span className="badge">3</span>
          </button>

          <div className="user-block">
            <div className="avatar">JD</div>
            <div className="user-meta">
              <div className="user-name">John Doe</div>
              <div className="user-date">{today}</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
