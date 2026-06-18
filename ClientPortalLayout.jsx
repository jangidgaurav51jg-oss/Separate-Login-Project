import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, FolderKanban, FileText, LogOut, Bell, User } from 'lucide-react';
import './ClientPortalLayout.css'; // specific styles for the layout

export const ClientPortalLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="portal-container flex">
      {/* Sidebar */}
      <aside className="portal-sidebar glass-panel">
        <div className="sidebar-header">
          <div className="logo-placeholder">CP</div>
          <span className="logo-text">Client Portal</span>
        </div>
        
        <nav className="sidebar-nav">
          <ul>
            <li>
              <NavLink to="/client-portal/dashboard" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
                <LayoutDashboard size={20} />
                <span>Dashboard</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/client-portal/projects/prj_1" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
                <FolderKanban size={20} />
                <span>My Projects</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/client-portal/invoices/INV-2026-041" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
                <FileText size={20} />
                <span>Invoices</span>
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className="sidebar-footer">
          <button className="nav-item btn-logout" onClick={handleLogout}>
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="portal-main">
        <header className="portal-header glass-panel flex justify-between items-center p-4">
          <div className="header-greeting">
            <h3>Welcome back, {user?.name.split(' ')[0]}</h3>
            <span className="text-muted">{user?.company}</span>
          </div>
          
          <div className="header-actions flex items-center gap-4">
            <button className="icon-btn">
              <Bell size={20} />
              <span className="notification-dot"></span>
            </button>
            <div className="user-profile flex items-center gap-2">
              <div className="avatar">
                <User size={18} />
              </div>
              <span className="user-name">{user?.name}</span>
            </div>
          </div>
        </header>

        <div className="portal-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
};