
import React from 'react';
import { Package, LayoutDashboard, Settings, LogOut, Menu, FolderTree, X, Shield, ScrollText, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { UserRole } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  onNavigate: (view: any) => void;
  panelName?: string;
  onLogout: () => void;
  userRole: UserRole;
  userName: string;
  userFullName?: string;
  logoUrl?: string;
}

export const Layout: React.FC<LayoutProps> = ({ children, onNavigate, panelName = "MANAGEMENT PANEL", onLogout, userRole, userName, userFullName, logoUrl }) => {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  // Close mobile menu when navigating
  const handleNav = (view: string) => {
    if (view === 'LOGOUT') {
      onLogout();
    } else {
      onNavigate(view);
    }
    setIsMobileMenuOpen(false);
  };

  const menuItems = [
    { 
      id: 'DASHBOARD', 
      label: 'Dashboard', 
      icon: LayoutDashboard, 
      roles: ['admin', 'moderator', 'analyst'] 
    },
    { 
      id: 'LIST', 
      label: 'Product Management', 
      icon: Package, 
      roles: ['admin', 'moderator'] 
    },
    { 
      id: 'CATEGORIES', 
      label: 'Category Management', 
      icon: FolderTree, 
      roles: ['admin', 'moderator'] 
    },
    { 
      id: 'USERS', 
      label: 'User Management', 
      icon: Shield, 
      roles: ['admin'] 
    },
    {
      id: 'LOGS',
      label: 'Activity Logs', 
      icon: ScrollText,
      roles: ['admin', 'moderator']
    },
    { 
      id: 'SETTINGS', 
      label: 'Settings', 
      icon: Settings, 
      roles: ['admin', 'moderator', 'analyst'] 
    },
    {
      id: 'LOGOUT',
      label: 'Logout',
      icon: LogOut,
      roles: ['admin', 'moderator', 'analyst']
    }
  ];

  const filteredMenu = menuItems.filter(item => item.roles.includes(userRole));

  return (
    <div className="min-h-screen flex bg-[#f8f9fa] font-sans text-gray-800">
      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[90] lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`
          fixed inset-y-0 left-0 z-[100] lg:static
          bg-white border-r border-gray-100 shadow-xl lg:shadow-sm
          transition-all duration-300 ease-in-out flex flex-col
          ${isMobileMenuOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0'}
          ${isSidebarOpen ? 'lg:w-64' : 'lg:w-20'} 
        `}
      >
        {/* Sidebar Header */}
        <div className={`h-16 flex items-center border-b border-gray-100 relative ${isSidebarOpen ? 'justify-between px-4' : 'justify-center px-0'}`}>
          
          {/* Logo / Title Area */}
          <div className="overflow-hidden flex items-center h-full transition-all whitespace-nowrap">
            {logoUrl ? (
                <img src={logoUrl} alt="Logo" className={`${isSidebarOpen ? 'h-8' : 'h-6'} object-contain transition-all`} />
            ) : (
                // If Open: Show full name. If Closed: Show Initials.
                isSidebarOpen ? (
                    <h1 className="text-base font-bold tracking-tight text-gray-800 truncate">{panelName}</h1>
                ) : (
                    <span className="font-bold text-lg text-brand-600 block">{panelName.substring(0,2).toUpperCase()}</span>
                )
            )}
          </div>

          {/* Mobile Close Button */}
          <button onClick={() => setIsMobileMenuOpen(false)} className="lg:hidden text-gray-500">
            <X size={20} />
          </button>

          {/* Desktop Toggle Button */}
          {/* We place it absolutely on the right for open state, or center/next to logo for closed state */}
          <button 
             onClick={() => setIsSidebarOpen(!isSidebarOpen)}
             className={`hidden lg:flex text-gray-400 hover:text-brand-600 transition-colors
               ${isSidebarOpen ? '' : 'absolute -right-3 bg-white border border-gray-100 rounded-full p-1 shadow-sm z-50'}
             `}
             title={isSidebarOpen ? "Collapse Sidebar" : "Expand Sidebar"}
          >
             {isSidebarOpen ? <PanelLeftClose size={18} /> : <PanelLeftOpen size={14} />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-6 overflow-y-auto overflow-x-hidden">
          <ul className="space-y-1 px-3">
            {filteredMenu.map((item) => (
              <li key={item.id}>
                <button 
                  onClick={() => handleNav(item.id)}
                  className={`w-full flex items-center p-2.5 rounded-lg transition-all text-left group text-sm relative ${
                    item.id === 'LOGOUT' 
                      ? 'text-red-500 hover:bg-red-50 hover:text-red-600 mt-6' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-brand-600'
                  } ${!isSidebarOpen ? 'justify-center' : 'space-x-3'}`}
                  title={!isSidebarOpen ? item.label : ''}
                >
                  <item.icon size={20} className="flex-shrink-0 opacity-70 group-hover:opacity-100" />
                  
                  {/* Label Logic for Smooth Collapse */}
                  <span 
                    className={`whitespace-nowrap font-medium transition-all duration-200 overflow-hidden
                      ${isSidebarOpen ? 'opacity-100 w-auto' : 'opacity-0 w-0 lg:hidden'}
                      ${isMobileMenuOpen ? 'opacity-100 w-auto' : ''}
                    `}
                  >
                    {item.label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 transition-all duration-300">
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-6 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            {/* Mobile Menu Trigger */}
            <button 
                onClick={() => setIsMobileMenuOpen(true)}
                className="p-2 rounded-md hover:bg-gray-100 text-gray-600 lg:hidden"
            >
                <Menu size={20} />
            </button>
            
            {/* Breadcrumb or Page Title Placeholder */}
            <div className="hidden sm:block text-sm font-medium text-gray-400">
                 {isSidebarOpen ? '' : 'Panel'}
            </div>
          </div>

          <div className="flex items-center space-x-4">
             <div className="text-right hidden sm:block leading-tight">
               <div className="text-xs font-semibold text-gray-800">{userFullName || userName}</div>
               <div className="text-[10px] text-gray-400">@{userName} • <span className="uppercase text-brand-600">{userRole}</span></div>
             </div>
             <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200 text-gray-600 flex items-center justify-center font-bold text-xs">
               {(userFullName || userName).charAt(0).toUpperCase()}
             </div>
          </div>
        </header>

        <div className="flex-1 p-6 overflow-x-hidden">
          {children}
        </div>
      </main>
    </div>
  );
};
