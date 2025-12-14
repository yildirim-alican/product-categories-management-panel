
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { SessionMonitor } from './components/SessionMonitor'; 

// Pages Import
import { ProductList } from './pages/ProductList';
import { ProductEditor } from './pages/ProductEditor';
import { CategoryManager } from './pages/CategoryManager';
import { Dashboard } from './pages/Dashboard';
import { Login } from './pages/Login';
import { Settings } from './pages/Settings';
import { UserManager } from './pages/UserManager';
import { ActivityLogViewer } from './pages/ActivityLogViewer';

import { Product, ViewState, Category, User, ActivityLog } from './types';
import { initialProducts, initialCategories, initialUsers } from './data';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [view, setView] = useState<ViewState>('DASHBOARD');
  
  // App Config State
  const [panelName, setPanelName] = useState("Management Panel");
  const [siteDomain, setSiteDomain] = useState("exampleproductmarket.com"); // New Domain State
  const [logoUrl, setLogoUrl] = useState(""); 
  
  // Logs State
  const [logs, setLogs] = useState<ActivityLog[]>([]);

  const [users, setUsers] = useState<User[]>(initialUsers);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // LOGGING FUNCTION
  const addLog = (action: ActivityLog['action'], target: string, details?: string, userOverride?: User) => {
    const user = userOverride || currentUser;
    if(!user) return;

    const newLog: ActivityLog = {
      id: Math.random().toString(36).substr(2, 9),
      userId: user.id,
      username: user.username,
      action,
      target,
      timestamp: new Date().toISOString(),
      details
    };
    setLogs(prev => [newLog, ...prev]);
  };

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    addLog('LOGIN', 'System Login', 'User logged in.', user);
    setView('DASHBOARD');
  };

  const handleLogout = (reason: string = 'User initiated') => {
    if (currentUser) {
        console.log(`Logout: ${reason}`);
    }
    setCurrentUser(null);
    setView('LOGIN');
  };

  const handleCreate = () => {
    setEditingProduct(null);
    setView('CREATE');
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setView('EDIT');
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      const prod = products.find(p => p.id === id);
      setProducts(prev => prev.filter(p => p.id !== id));
      addLog('DELETE', `Product: ${prod?.title || id}`, 'Product deleted.');
    }
  };

  const handleSave = (product: Product) => {
    if (view === 'CREATE') {
      setProducts(prev => [product, ...prev]);
      addLog('CREATE', `Product: ${product.title}`, 'New product added.');
    } else {
      setProducts(prev => prev.map(p => p.id === product.id ? product : p));
      addLog('UPDATE', `Product: ${product.title}`, 'Product details updated.');
    }
    setView('LIST');
    setEditingProduct(null);
  };

  const handleCancel = () => {
    setView('LIST');
    setEditingProduct(null);
  };

  const handleCategoryUpdate = (updatedCategories: Category[]) => {
    setCategories(updatedCategories);
    addLog('UPDATE', 'Category Management', 'Category tree updated.');
  };

  const handleUserUpdate = (updatedUsers: User[]) => {
    setUsers(updatedUsers);
    addLog('SETTINGS', 'User Management', 'User list updated.');
  };

  const handleSettingsUpdate = (name: string, domain: string, logo: string) => {
      setPanelName(name);
      setSiteDomain(domain);
      setLogoUrl(logo);
      addLog('SETTINGS', 'General Settings', 'Panel configuration updated.');
  }
  
  const handlePasswordUpdate = (newPass: string) => {
      if(currentUser) {
          const updatedUsers = users.map(u => u.id === currentUser.id ? {...u, password: newPass} : u);
          setUsers(updatedUsers);
          addLog('SETTINGS', 'Password Change', 'User changed their own password.');
      }
  }

  if (!currentUser) {
    return <Login onLogin={handleLogin} users={users} logoUrl={logoUrl} />;
  }

  return (
    <>
      <SessionMonitor 
        isActive={!!currentUser} 
        onLogout={() => handleLogout('Session Timeout')} 
        timeoutInMinutes={15} 
      />
      
      <Layout 
        onNavigate={(v) => setView(v)} 
        panelName={panelName}
        onLogout={handleLogout}
        userRole={currentUser.role}
        userName={currentUser.username}
        userFullName={currentUser.fullName}
        logoUrl={logoUrl}
      >
        {view === 'DASHBOARD' && (
          <Dashboard />
        )}
        
        {view === 'LIST' && ['admin', 'moderator'].includes(currentUser.role) && (
          <ProductList 
            products={products} 
            categories={categories}
            onCreate={handleCreate} 
            onEdit={handleEdit} 
            onDelete={handleDelete} 
          />
        )}
        {(view === 'CREATE' || view === 'EDIT') && ['admin', 'moderator'].includes(currentUser.role) && (
          <ProductEditor 
            product={editingProduct} 
            categories={categories}
            onSave={handleSave} 
            onCancel={handleCancel}
            siteDomain={siteDomain} // Pass domain
          />
        )}

        {view === 'CATEGORIES' && ['admin', 'moderator'].includes(currentUser.role) && (
          <CategoryManager
            categories={categories}
            onUpdate={handleCategoryUpdate}
          />
        )}

        {view === 'LOGS' && ['admin', 'moderator'].includes(currentUser.role) && (
          <ActivityLogViewer logs={logs} />
        )}

        {view === 'SETTINGS' && (
          <Settings 
            userRole={currentUser.role}
            panelName={panelName} 
            siteDomain={siteDomain} // Pass current domain
            onUpdateSettings={(name, domain, logo) => handleSettingsUpdate(name, domain, logo)}
            onUpdatePassword={handlePasswordUpdate} 
            logoUrl={logoUrl}
          />
        )}

        {view === 'USERS' && currentUser.role === 'admin' && (
          <UserManager 
            users={users}
            onUpdate={handleUserUpdate}
          />
        )}
        
        {['LIST', 'CATEGORIES', 'CREATE', 'EDIT', 'LOGS', 'USERS'].includes(view) && 
        ((view === 'USERS' && currentUser.role !== 'admin') || 
          (view !== 'USERS' && currentUser.role === 'analyst')) && (
            <div className="p-8 text-center text-gray-500">
                You do not have permission to access this area.
            </div>
        )}
      </Layout>
    </>
  );
}
