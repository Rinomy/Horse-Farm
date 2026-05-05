import React from 'react';
import { LayoutDashboard, Activity, Users, Calendar, Box, Settings, LogOut } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getMenuItems = () => {
    if (!user) return [];
    
    if (user.role === 'Farmer') {
      return [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
        { icon: Activity, label: 'Horses', path: '/horses' },
        { icon: Users, label: 'Clients', path: '/clients' },
        { icon: Calendar, label: 'Rentals', path: '/rentals' },
        { icon: Box, label: 'Inventory', path: '/inventory' },
      ];
    }
    
    if (user.role === 'Worker') {
      return [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
        { icon: Activity, label: 'Horses', path: '/horses' },
        { icon: Box, label: 'Care & Inventory', path: '/inventory' },
      ];
    }

    if (user.role === 'Client') {
      return [
        { icon: LayoutDashboard, label: 'My Dashboard', path: '/' },
        { icon: Calendar, label: 'Book Rental', path: '/rentals' },
      ];
    }
    return [];
  };

  const menuItems = getMenuItems();

  return (
    <div className="sidebar glass">
      <div className="logo" style={{ marginBottom: '20px' }}>
        <h2 className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: '800' }}>STABLE PRO</h2>
      </div>
      
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
        {menuItems.map((item) => (
          <NavLink 
            key={item.label} 
            to={item.path}
            className={({ isActive }) => `
              nav-link glass-hover 
              ${isActive ? 'active-link' : ''}
            `}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              borderRadius: '12px',
              textDecoration: 'none',
              color: 'inherit',
              fontSize: '0.95rem'
            }}
          >
            <item.icon size={20} color="var(--primary)" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer" style={{ borderTop: '1px solid var(--border)', paddingTop: '20px' }}>
        {user && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
              {user.name.charAt(0)}
            </div>
            <div>
              <p style={{ fontSize: '0.9rem', fontWeight: '600' }}>{user.name}</p>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{user.role}</p>
            </div>
          </div>
        )}
        <button className="glass-hover" onClick={handleLogout} style={{ 
          background: 'transparent', 
          border: 'none', 
          color: '#ef4444', 
          display: 'flex', 
          alignItems: 'center', 
          gap: '8px',
          cursor: 'pointer',
          padding: '8px',
          width: '100%'
        }}>
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>

      <style>{`
        .active-link {
          background: rgba(16, 185, 129, 0.15) !important;
          border-color: var(--primary) !important;
        }
      `}</style>
    </div>
  );
};

export default Sidebar;
