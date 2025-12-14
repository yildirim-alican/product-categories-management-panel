import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Shield, X, Save, Eye, EyeOff } from 'lucide-react';
import { User, UserRole } from '../types';

interface UserManagerProps {
  users: User[];
  onUpdate: (users: User[]) => void;
}

export const UserManager: React.FC<UserManagerProps> = ({ users, onUpdate }) => {
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState<Partial<User> | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  
  // Track which user's password is visible in the table
  const [visiblePasswords, setVisiblePasswords] = useState<Set<string>>(new Set());

  // Form States
  const [username, setUsername] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('analyst');

  const openAddModal = () => {
    setEditingUser(null);
    setUsername('');
    setFullName('');
    setPassword('');
    setRole('analyst');
    setShowModal(true);
    setShowPassword(false);
  };

  const openEditModal = (user: User) => {
    setEditingUser(user);
    setUsername(user.username);
    setFullName(user.fullName);
    setPassword(user.password || '');
    setRole(user.role);
    setShowModal(true);
    setShowPassword(false);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      onUpdate(users.filter(u => u.id !== id));
    }
  };

  const togglePasswordVisibility = (userId: string) => {
      const newSet = new Set(visiblePasswords);
      if (newSet.has(userId)) {
          newSet.delete(userId);
      } else {
          newSet.add(userId);
      }
      setVisiblePasswords(newSet);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingUser && editingUser.id) {
      // Update
      const updatedUsers = users.map(u => u.id === editingUser.id ? {
        ...u,
        username,
        fullName,
        role,
        password // In real app, avoid storing plain text
      } : u);
      onUpdate(updatedUsers);
    } else {
      // Create
      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        username,
        fullName,
        role,
        password
      };
      onUpdate([...users, newUser]);
    }
    setShowModal(false);
  };

  const inputClass = "w-full px-3 py-2 bg-white text-gray-800 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm";
  const labelClass = "block text-xs font-medium text-gray-700 mb-1";

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 tracking-tight">User Management</h1>
          <p className="text-gray-500 text-sm mt-1">Manage users who have access to the system.</p>
        </div>
        <button
          onClick={openAddModal}
          className="bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-brand-700 flex items-center gap-2 shadow-sm"
        >
          <Plus size={18} /> New User
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-600 text-xs uppercase font-semibold">
                <th className="px-6 py-3">Username</th>
                <th className="px-6 py-3">Full Name</th>
                <th className="px-6 py-3">Role</th>
                <th className="px-6 py-3">Password</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map(user => (
                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-3 font-medium text-gray-900 text-sm">{user.username}</td>
                  <td className="px-6 py-3 text-gray-700 text-sm">{user.fullName}</td>
                  <td className="px-6 py-3">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium capitalize
                      ${user.role === 'admin' ? 'bg-red-100 text-red-800' : 
                        user.role === 'moderator' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-sm">
                      <div className="flex items-center gap-2">
                          <span className={visiblePasswords.has(user.id) ? 'font-mono text-gray-800 text-xs' : 'text-gray-400'}>
                              {visiblePasswords.has(user.id) ? user.password : '••••••'}
                          </span>
                          <button 
                            onClick={() => togglePasswordVisibility(user.id)}
                            className="text-gray-400 hover:text-gray-600 p-1"
                            title={visiblePasswords.has(user.id) ? "Hide" : "Show"}
                          >
                              {visiblePasswords.has(user.id) ? <EyeOff size={14}/> : <Eye size={14}/>}
                          </button>
                      </div>
                  </td>
                  <td className="px-6 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button 
                        onClick={() => openEditModal(user)}
                        className="p-1.5 text-gray-400 hover:text-brand-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        onClick={() => handleDelete(user.id)}
                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in">
            <div className="bg-brand-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <h3 className="font-bold text-gray-800">{editingUser ? 'Edit User' : 'New User'}</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-red-600">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className={labelClass}>Username</label>
                <input 
                  type="text" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Full Name</label>
                <input 
                  type="text" 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Role</label>
                <select 
                  value={role} 
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  className={inputClass}
                >
                  <option value="analyst">Analyst (View Only)</option>
                  <option value="moderator">Moderator (Content Management)</option>
                  <option value="admin">Admin (Full Access)</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Password</label>
                <div className="relative">
                  <input 
                    type={showPassword ? "text" : "password"} 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`${inputClass} pr-10`}
                    placeholder={editingUser ? "New password (optional)" : "Password"}
                    required={!editingUser} // Required only for new users
                  />
                   <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-brand-600 focus:outline-none"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                 <button 
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg text-sm font-medium"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-medium hover:bg-brand-700 flex items-center gap-2"
                >
                  <Save size={16} /> Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};