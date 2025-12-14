
import React, { useState } from 'react';
import { Lock, User, AlertCircle, Eye, EyeOff, LayoutDashboard, ShieldAlert } from 'lucide-react';
import { User as UserType } from '../types';

interface LoginProps {
  onLogin: (user: UserType) => void;
  users: UserType[]; 
  logoUrl?: string; 
}

export const Login: React.FC<LoginProps> = ({ onLogin, users, logoUrl }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLocked) return;

    if (attempts >= 3) {
      setIsLocked(true);
      setError('Too many failed attempts. Access locked for security.');
      return;
    }

    const foundUser = users.find(u => u.username === username && u.password === password);
    
    if (foundUser) {
      onLogin(foundUser);
      setAttempts(0);
    } else {
      setAttempts(prev => prev + 1);
      const remaining = 3 - (attempts + 1);
      if (remaining === 0) {
          setIsLocked(true);
          setError('Account locked due to multiple failed attempts.');
      } else {
          setError(`Invalid credentials. ${remaining} attempts remaining.`);
      }
    }
  };

  return (
    <div className="min-h-screen bg-brand-900 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="bg-brand-800 p-8 text-center relative overflow-hidden">
          <div className="relative z-10 flex flex-col items-center">
            {logoUrl ? (
                <img src={logoUrl} alt="Logo" className="h-16 mb-4 object-contain" />
            ) : (
                <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-4 text-white">
                    <LayoutDashboard size={32} />
                </div>
            )}
            <h2 className="text-2xl font-bold text-white">Management Panel</h2>
            <p className="text-brand-100 mt-2 text-sm">Secure Access Gateway</p>
          </div>
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-700 rounded-full opacity-50"></div>
          <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-brand-600 rounded-full opacity-50"></div>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          {error && (
            <div className={`p-3 rounded-lg text-sm font-medium border flex items-center gap-2 ${isLocked ? 'bg-red-100 text-red-800 border-red-200' : 'bg-red-50 text-red-600 border-red-100'}`}>
              {isLocked ? <ShieldAlert size={16} /> : <AlertCircle size={16} />} {error}
            </div>
          )}
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 block">Username</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white text-gray-800 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all disabled:bg-gray-100 disabled:text-gray-400"
                placeholder="e.g., admin"
                required
                disabled={isLocked}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 block">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type={showPassword ? "text" : "password"} 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-12 py-3 bg-white text-gray-800 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all disabled:bg-gray-100 disabled:text-gray-400"
                placeholder="••••••••"
                required
                disabled={isLocked}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-brand-600 focus:outline-none"
                disabled={isLocked}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isLocked}
            className={`w-full py-3 rounded-lg font-bold transition-colors shadow-md transform duration-200 ${isLocked ? 'bg-gray-400 cursor-not-allowed' : 'bg-brand-600 text-white hover:bg-brand-700 hover:shadow-lg active:scale-95'}`}
          >
            {isLocked ? 'Access Locked' : 'Secure Login'}
          </button>

          {!isLocked && (
            <div className="bg-blue-50 p-3 rounded-md text-xs text-blue-800">
                <p className="font-bold mb-1">Demo Credentials:</p>
                <div className="grid grid-cols-3 gap-2">
                <div>Admin: admin / 123</div>
                <div>Mod: mod / 123</div>
                <div>Analyst: analyst / 123</div>
                </div>
            </div>
          )}
        </form>
        
        <div className="bg-gray-50 p-4 text-center text-xs text-gray-400 border-t border-gray-100">
          &copy; 2025 <a href="https://www.linkedin.com/in/yildirim-alican/" target="_blank" rel="noopener noreferrer" className="hover:text-brand-500 transition-colors font-medium">Alican YILDIRIM</a>
        </div>
      </div>
    </div>
  );
};
