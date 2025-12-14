
import React from 'react';
import { Plus, Trash2, GripVertical } from 'lucide-react';
import { SpecItem } from '../types';

interface SpecEditorProps {
  items: SpecItem[];
  onChange: (items: SpecItem[]) => void;
  title?: string;
  singleColumn?: boolean; // If true, only shows one input (Label)
}

export const SpecEditor: React.FC<SpecEditorProps> = ({ items, onChange, title, singleColumn = false }) => {
  
  const handleAdd = () => {
    const newItem: SpecItem = {
      id: Math.random().toString(36).substr(2, 9),
      label: '',
      value: ''
    };
    onChange([...items, newItem]);
  };

  const handleRemove = (id: string) => {
    onChange(items.filter(item => item.id !== id));
  };

  const handleUpdate = (id: string, field: keyof SpecItem, value: string) => {
    onChange(items.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const inputClass = "w-full px-3 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-sm text-gray-900 placeholder-gray-400 shadow-sm transition-all";

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-6">
      {title && (
        <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-200 flex justify-between items-center">
          <h3 className="font-semibold text-gray-700 text-sm">{title}</h3>
          <button
            type="button"
            onClick={handleAdd}
            className="flex items-center gap-1 text-xs text-brand-600 hover:text-brand-800 font-medium"
          >
            <Plus size={14} /> Add Row
          </button>
        </div>
      )}
      {!title && (
          <div className="px-4 pt-3 flex justify-end">
             <button
                type="button"
                onClick={handleAdd}
                className="flex items-center gap-1 text-xs text-brand-600 hover:text-brand-800 font-medium bg-brand-50 px-2 py-1 rounded hover:bg-brand-100 transition-colors"
            >
                <Plus size={14} /> Add Row
            </button>
          </div>
      )}
      
      <div className="p-4 space-y-2">
        {items.length === 0 && (
          <div className="text-center py-6 text-gray-400 text-xs italic">
            List is empty. Use "Add Row" to add data.
          </div>
        )}

        {items.map((item) => (
          <div key={item.id} className="flex items-start gap-2 group">
            <div className="pt-2.5 text-gray-300 cursor-move">
              <GripVertical size={16} />
            </div>
            
            <div className={`flex-1 grid ${singleColumn ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'} gap-2`}>
                <div>
                  <input
                    type="text"
                    value={item.label}
                    onChange={(e) => handleUpdate(item.id, 'label', e.target.value)}
                    placeholder={singleColumn ? "Feature / Equipment (e.g. Rear View Camera)" : "Feature Name (e.g. Axle)"}
                    className={inputClass}
                  />
                </div>
              
              {!singleColumn && (
                <div>
                  <input
                    type="text"
                    value={item.value}
                    onChange={(e) => handleUpdate(item.id, 'value', e.target.value)}
                    placeholder="Value (e.g. SAF or BPW)"
                    className={inputClass}
                  />
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleRemove(item.id)}
              className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
