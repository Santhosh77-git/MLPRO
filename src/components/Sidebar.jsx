import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Plus, TrendingUp, Zap, Home, X } from 'lucide-react';

const Sidebar = ({ isOpen = true, onClose }) => {
  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/add-project', label: 'Add Project', icon: Plus },
    { path: '/predictions', label: 'Predictions', icon: TrendingUp },
  ];

  return (
    <>
      {/* Overlay backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300"
          onClick={onClose}
          aria-label="Close menu"
        />
      )}

      {/* Sidebar */}
      <aside className={`w-64 h-screen bg-app shadow-lg fixed left-0 top-0 z-50 flex flex-col border-r border-white/5 transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        {/* Logo Section */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-white/5">
          <div className="flex items-center">
            <Zap className="w-6 h-6 text-brand mr-2" />
            <span className="text-lg font-bold text-text-main tracking-tight">POWERGRID</span>
          </div>
          {onClose && (
            <button onClick={onClose} className="p-1 hover:bg-white/5 rounded text-text-muted hover:text-text-main transition-colors">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-6 px-3 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group ${isActive
                  ? 'bg-white/5 text-brand shadow-[inset_3px_0_0_0_#F63049]'
                  : 'text-text-muted hover:bg-white/5 hover:text-text-main'
                }`
              }
              onClick={() => onClose && onClose()}
            >
              <item.icon className={`w-5 h-5 mr-3 transition-colors ${({ isActive }) => isActive ? 'text-brand' : 'text-text-dim group-hover:text-text-main'}`} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Footer / Version */}
        <div className="p-4 border-t border-white/5">
          <div className="text-xs text-text-dim text-center">
            AI Forecasting System v1.0
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
