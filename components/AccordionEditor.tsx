
import React from 'react';
import { Plus, Trash2, ChevronDown, ChevronRight } from 'lucide-react';
import { AccordionSection, SpecItem } from '../types';
import { SpecEditor } from './SpecEditor';

interface AccordionEditorProps {
  sections: AccordionSection[];
  onChange: (sections: AccordionSection[]) => void;
}

export const AccordionEditor: React.FC<AccordionEditorProps> = ({ sections, onChange }) => {
  const [expandedId, setExpandedId] = React.useState<string | null>(null);

  const handleAddSection = () => {
    const newSection: AccordionSection = {
      id: Math.random().toString(36).substr(2, 9),
      title: 'NEW SECTION',
      items: []
    };
    onChange([...sections, newSection]);
    setExpandedId(newSection.id);
  };

  const handleRemoveSection = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if(window.confirm('Are you sure you want to delete this section and all its properties?')) {
        onChange(sections.filter(s => s.id !== id));
    }
  };

  const handleUpdateSectionTitle = (id: string, title: string) => {
    onChange(sections.map(s => s.id === id ? { ...s, title } : s));
  };

  const handleUpdateSectionItems = (id: string, items: SpecItem[]) => {
    onChange(sections.map(s => s.id === id ? { ...s, items } : s));
  };

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-base font-semibold text-gray-800">Accordion Content</h2>
        <button
          type="button"
          onClick={handleAddSection}
          className="bg-brand-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-brand-700 flex items-center gap-1 shadow-sm"
        >
          <Plus size={14} /> Add Header
        </button>
      </div>

      <div className="space-y-2">
        {sections.map((section) => (
          <div key={section.id} className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm transition-all">
            <div 
              className="bg-gray-50 p-3 flex items-center justify-between cursor-pointer hover:bg-gray-100 transition-colors"
              onClick={() => toggleExpand(section.id)}
            >
              <div className="flex items-center gap-2 flex-1">
                {expandedId === section.id ? <ChevronDown size={18} className="text-gray-500" /> : <ChevronRight size={18} className="text-gray-500" />}
                <input 
                    type="text"
                    value={section.title}
                    onClick={(e) => e.stopPropagation()}
                    onChange={(e) => handleUpdateSectionTitle(section.id, e.target.value)}
                    className="font-bold text-gray-900 bg-transparent border border-transparent hover:border-gray-300 rounded px-2 py-0.5 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 w-full max-w-md text-sm transition-all"
                    placeholder="Section Title (e.g. CHASSIS)"
                />
              </div>
              <button
                type="button"
                onClick={(e) => handleRemoveSection(section.id, e)}
                className="text-gray-400 hover:text-red-600 p-1.5 rounded hover:bg-red-50 transition-colors"
                title="Delete Section"
              >
                <Trash2 size={16} />
              </button>
            </div>
            
            {expandedId === section.id && (
              <div className="p-4 border-t border-gray-200 bg-white">
                <SpecEditor 
                  items={section.items}
                  onChange={(items) => handleUpdateSectionItems(section.id, items)}
                  title="" 
                />
              </div>
            )}
          </div>
        ))}

        {sections.length === 0 && (
            <div className="text-center py-6 bg-gray-50 border border-dashed border-gray-300 rounded-lg text-gray-400 text-xs">
                Add a header from above to create an accordion structure.
            </div>
        )}
      </div>
    </div>
  );
};
