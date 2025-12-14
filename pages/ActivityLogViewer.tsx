import React from 'react';
import { ActivityLog } from '../types';
import { Clock, User, FileText, Settings, Trash2, Edit, LogIn, PlusCircle } from 'lucide-react';

interface ActivityLogViewerProps {
  logs: ActivityLog[];
}

export const ActivityLogViewer: React.FC<ActivityLogViewerProps> = ({ logs }) => {
  // Sort logs by date desc
  const sortedLogs = [...logs].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  const getIcon = (action: string) => {
    switch (action) {
      case 'LOGIN': return <LogIn size={16} className="text-green-600" />;
      case 'CREATE': return <PlusCircle size={16} className="text-blue-600" />;
      case 'UPDATE': return <Edit size={16} className="text-orange-600" />;
      case 'DELETE': return <Trash2 size={16} className="text-red-600" />;
      case 'SETTINGS': return <Settings size={16} className="text-gray-600" />;
      default: return <FileText size={16} className="text-gray-500" />;
    }
  };

  const getBadgeClass = (action: string) => {
    switch (action) {
      case 'LOGIN': return 'bg-green-100 text-green-800';
      case 'CREATE': return 'bg-blue-100 text-blue-800';
      case 'UPDATE': return 'bg-orange-100 text-orange-800';
      case 'DELETE': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Activity Logs</h1>
        <p className="text-gray-500">Records of all user actions in the system.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-50 text-gray-600 border-b border-gray-200 uppercase font-semibold">
                <th className="px-6 py-4">Date / Time</th>
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Action Type</th>
                <th className="px-6 py-4">Target / Detail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {sortedLogs.map((log) => (
                <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-gray-500 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Clock size={14} />
                      {new Date(log.timestamp).toLocaleString('en-US')}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <User size={14} className="text-gray-400" />
                      <span className="font-medium text-gray-700">@{log.username}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${getBadgeClass(log.action)}`}>
                      {getIcon(log.action)}
                      {log.action === 'LOGIN' && 'Login'}
                      {log.action === 'CREATE' && 'Create'}
                      {log.action === 'UPDATE' && 'Update'}
                      {log.action === 'DELETE' && 'Delete'}
                      {log.action === 'SETTINGS' && 'Settings'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-800">
                    <div className="font-medium">{log.target}</div>
                    {log.details && <div className="text-xs text-gray-500 mt-0.5">{log.details}</div>}
                  </td>
                </tr>
              ))}
              {sortedLogs.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-gray-500 italic">
                    No activity recorded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};