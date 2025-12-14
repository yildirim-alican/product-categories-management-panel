
import React, { useState, useRef } from 'react';
import { Save, Lock, LayoutTemplate, Image as ImageIcon, Upload, Loader, Globe } from 'lucide-react';
import { UserRole } from '../types';

interface SettingsProps {
  userRole: UserRole;
  panelName: string;
  siteDomain: string;
  onUpdateSettings: (name: string, domain: string, logo: string) => void;
  onUpdatePassword: (newPass: string) => void;
  logoUrl: string;
}

export const Settings: React.FC<SettingsProps> = ({ userRole, panelName, siteDomain, onUpdateSettings, onUpdatePassword, logoUrl }) => {
  const [name, setName] = useState(panelName);
  const [domain, setDomain] = useState(siteDomain);
  const [logo, setLogo] = useState(logoUrl);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState<{type: 'success' | 'error', text: string} | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleGeneralSave = (e: React.FormEvent) => {
    e.preventDefault();
    // Consolidated update call to prevent state overwrite race conditions
    onUpdateSettings(name, domain, logo);
    setMessage({ type: 'success', text: 'General settings updated successfully.' });
    setTimeout(() => setMessage(null), 3000);
  };

  const handlePasswordSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      setMessage({ type: 'error', text: 'Password must be at least 6 characters.' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setMessage({ type: 'error', text: 'Passwords do not match.' });
      return;
    }
    onUpdatePassword(newPassword);
    setNewPassword('');
    setConfirmPassword('');
    setMessage({ type: 'success', text: 'Password updated successfully.' });
    setTimeout(() => setMessage(null), 3000);
  };

  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
          setIsUploading(true);
          try {
              const file = e.target.files[0];
              const base64 = await convertToBase64(file);
              setLogo(base64);
          } catch (error) {
              setMessage({ type: 'error', text: 'Error uploading image.' });
          } finally {
              setIsUploading(false);
          }
      }
  };

  const inputClass = "w-full px-3 py-2 bg-white text-gray-800 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-sm";
  const labelClass = "block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5";

  return (
    <div className="w-full space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Settings</h1>
        <p className="text-gray-500 mt-1 text-sm">
          {userRole === 'admin' ? 'Panel configuration, logo and security settings.' : 'Account and security settings.'}
        </p>
      </div>

      {message && (
        <div className={`p-3 rounded-lg text-sm font-medium animate-fade-in ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
          {message.text}
        </div>
      )}

      <div className={`grid grid-cols-1 ${userRole === 'admin' ? 'lg:grid-cols-2' : 'lg:grid-cols-1 max-w-2xl'} gap-6`}>
        {/* General Settings - Only for Admin */}
        {userRole === 'admin' && (
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-full">
            <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
              <div className="p-2 bg-blue-50 text-brand-600 rounded-lg">
                <LayoutTemplate size={20} />
              </div>
              <div>
                  <h2 className="text-lg font-bold text-gray-800">Appearance & Config</h2>
                  <p className="text-xs text-gray-500 font-medium">Domain and Identity</p>
              </div>
            </div>
            
            <form onSubmit={handleGeneralSave} className="space-y-6">
              <div>
                <label className={labelClass}>Panel Name</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputClass}
                />
                <p className="mt-1.5 text-xs text-gray-400">This name appears in the sidebar and browser title.</p>
              </div>

              <div>
                <label className={labelClass}>Website Domain</label>
                <div className="relative">
                  <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                  <input 
                    type="text" 
                    value={domain}
                    onChange={(e) => setDomain(e.target.value)}
                    className={`${inputClass} pl-10`}
                    placeholder="example.com"
                  />
                </div>
                <p className="mt-1.5 text-xs text-gray-400">Used for generating SEO preview URLs.</p>
              </div>

              <div>
                <label className={labelClass}>Logo</label>
                <div className="flex gap-4 items-start">
                    <div className="flex-1 space-y-3">
                      <div className="flex gap-2">
                          <input 
                              type="text" 
                              value={logo}
                              onChange={(e) => setLogo(e.target.value)}
                              className={inputClass}
                              placeholder="URL or Upload File"
                          />
                          <button 
                              type="button"
                              onClick={() => fileInputRef.current?.click()}
                              className="bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-600 px-3 rounded-lg flex items-center justify-center transition-colors"
                              title="Upload File"
                          >
                              {isUploading ? <Loader size={18} className="animate-spin" /> : <Upload size={18} />}
                          </button>
                          <input 
                              type="file" 
                              ref={fileInputRef} 
                              className="hidden" 
                              accept="image/*" 
                              onChange={handleLogoUpload} 
                          />
                      </div>
                      <p className="text-xs text-gray-400">Logo displayed on login screen and menu.</p>
                    </div>
                    
                    <div className="w-20 h-20 bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-center overflow-hidden flex-shrink-0 relative">
                        {logo ? (
                            <img src={logo} alt="Preview" className="w-full h-full object-contain p-2" onError={(e) => e.currentTarget.style.display='none'} />
                        ) : (
                            <ImageIcon className="text-gray-300" size={24} />
                        )}
                        <div className="absolute bottom-0 w-full bg-black/50 text-white text-[9px] text-center py-0.5 backdrop-blur-sm">Preview</div>
                    </div>
                </div>
              </div>

              <div className="pt-2">
                  <button type="submit" className="bg-brand-600 text-white px-5 py-2 rounded-lg text-sm font-bold hover:bg-brand-700 flex items-center gap-2 shadow-sm transition-transform active:scale-95">
                  <Save size={16} /> Save
                  </button>
              </div>
            </form>
          </div>
        )}

        {/* Security Settings - For Everyone */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-full">
          <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
            <div className="p-2 bg-orange-50 text-orange-600 rounded-lg">
              <Lock size={20} />
            </div>
            <div>
                <h2 className="text-lg font-bold text-gray-800">Security</h2>
                <p className="text-xs text-gray-500 font-medium">Change password</p>
            </div>
          </div>

          <form onSubmit={handlePasswordSave} className="space-y-5">
            <div className="space-y-5">
              <div>
                <label className={labelClass}>New Password</label>
                <input 
                  type="password" 
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className={inputClass}
                  placeholder="••••••••"
                />
              </div>
              <div>
                <label className={labelClass}>Confirm Password</label>
                <input 
                  type="password" 
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className={inputClass}
                  placeholder="••••••••"
                />
              </div>
            </div>
            
            <div className="pt-6 mt-auto">
                <button type="submit" className="bg-brand-600 text-white px-5 py-2 rounded-lg text-sm font-bold hover:bg-brand-700 flex items-center gap-2 shadow-sm transition-transform active:scale-95">
                <Save size={16} /> Update Password
                </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
