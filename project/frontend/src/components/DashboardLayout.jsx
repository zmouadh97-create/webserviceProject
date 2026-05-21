import { Bell, Car, Gauge, LayoutDashboard, LogOut, Map, Siren, User } from 'lucide-react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/vehicles', label: 'Vehicles', icon: Car },
  { to: '/traffic', label: 'Traffic Analysis', icon: Gauge },
  { to: '/incidents', label: 'Incidents', icon: Siren },
  { to: '/notifications', label: 'Notifications', icon: Bell }
];

export const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">ST</div>
          <div>
            <strong>Smart Traffic</strong>
            <span>Urban Control Platform</span>
          </div>
        </div>

        <nav className="nav">
          <div className="nav-section-title">Main Navigation</div>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.to} to={item.to} end={item.to === '/'}>
                <Icon size={19} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="user-panel">
          <div>
            <strong>{user?.name || 'Operator'}</strong>
            <span>{user?.role || 'ADMIN'}</span>
          </div>
          <button
            className="logout-btn"
            onClick={handleLogout}
            title="Sign out"
            type="button"
            aria-label="Sign out"
          >
            <LogOut size={18} />
          </button>
        </div>
      </aside>

      <main className="main">
        <Outlet />
      </main>
    </div>
  );
};