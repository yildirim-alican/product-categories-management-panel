
import React, { useState, useRef } from 'react';
import { Plus, Trash2, FolderTree, ChevronRight, Edit2, Check, X, AlertTriangle, Filter, Image as ImageIcon, Upload, ChevronDown } from 'lucide-react';
import { Category } from '../types';

interface CategoryManagerProps {
  categories: Category[];
  onUpdate: (categories: Category[]) => void;
}

export const CategoryManager: React.FC<CategoryManagerProps> = ({ categories, onUpdate }) => {
  // Main Category Inputs
  const [newCategoryName, setNewCategoryName] = useState('');
  
  // Editing States
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [editFilters, setEditFilters] = useState<string[]>([]);
  const [editFilterInput, setEditFilterInput] = useState('');
  const [expandedCatId, setExpandedCatId] = useState<string | null>(null);

  // Subcategory Input States
  const [subInputs, setSubInputs] = useState<Record<string, string>>({});
  const [subFilterInputs, setSubFilterInputs] = useState<Record<string, string>>({}); // Input text per cat
  const [subFiltersList, setSubFiltersList] = useState<Record<string, string[]>>({}); // Filter array per cat

  // Image Upload Logic
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadTarget, setUploadTarget] = useState<{catId: string, subId?: string} | null>(null);

  // Delete Modal
  const [deleteModal, setDeleteModal] = useState<{
    isOpen: boolean;
    type: 'category' | 'subcategory' | null;
    targetId: string | null;
    parentId: string | null;
    targetName: string;
  }>({
    isOpen: false,
    type: null,
    targetId: null,
    parentId: null,
    targetName: ''
  });

  const uid = () => Math.random().toString(36).substr(2, 9);

  // --- Image Handling ---
  const convertToWebP = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement('canvas');
                canvas.width = img.width;
                canvas.height = img.height;
                const ctx = canvas.getContext('2d');
                if(!ctx) { reject('Canvas error'); return; }
                ctx.drawImage(img, 0, 0);
                resolve(canvas.toDataURL('image/webp', 0.8));
            };
            img.src = e.target?.result as string;
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
      if(e.target.files && e.target.files[0] && uploadTarget) {
          const file = e.target.files[0];
          const base64 = await convertToWebP(file);
          
          let updated = [...categories];
          
          if(uploadTarget.subId) {
              // Update Subcategory Image
              updated = updated.map(c => {
                  if(c.id === uploadTarget.catId) {
                      return {
                          ...c,
                          subcategories: c.subcategories.map(s => s.id === uploadTarget.subId ? {...s, image: base64} : s)
                      };
                  }
                  return c;
              });
          } else {
              // Update Main Category Image
              updated = updated.map(c => c.id === uploadTarget.catId ? {...c, image: base64} : c);
          }
          
          onUpdate(updated);
          setUploadTarget(null);
          if(fileInputRef.current) fileInputRef.current.value = '';
      }
  };

  const triggerUpload = (catId: string, subId?: string) => {
      setUploadTarget({catId, subId});
      fileInputRef.current?.click();
  };

  const removeImage = (catId: string, subId?: string) => {
      if(window.confirm('Are you sure you want to remove the image?')) {
        let updated = [...categories];
        if(subId) {
            updated = updated.map(c => {
                if(c.id === catId) {
                    return {
                        ...c,
                        subcategories: c.subcategories.map(s => s.id === subId ? {...s, image: undefined} : s)
                    };
                }
                return c;
            });
        } else {
            updated = updated.map(c => c.id === catId ? {...c, image: undefined} : c);
        }
        onUpdate(updated);
      }
  };


  // --- Helpers for Filter Chips ---
  const addFilterChip = (
    currentList: string[], 
    inputValue: string, 
    setList: (l: string[]) => void, 
    setInput: (s: string) => void
  ) => {
    if (!inputValue.trim()) return;
    if (!currentList.includes(inputValue.trim())) {
      setList([...currentList, inputValue.trim()]);
    }
    setInput('');
  };

  const removeFilterChip = (
    currentList: string[],
    indexToRemove: number,
    setList: (l: string[]) => void
  ) => {
    setList(currentList.filter((_, i) => i !== indexToRemove));
  };

  // --- Add Operations ---

  const handleAddCategory = () => {
    if (!newCategoryName.trim()) return;
    const newCat: Category = {
      id: uid(),
      title: newCategoryName.trim(),
      subcategories: [],
      filterOptions: []
    };
    onUpdate([...categories, newCat]);
    setNewCategoryName('');
  };

  const handleAddSubCategory = (categoryId: string) => {
    const val = subInputs[categoryId];
    const filters = subFiltersList[categoryId] || [];
    
    if (!val || !val.trim()) return;

    const updated = categories.map(c => {
      if (c.id === categoryId) {
        return {
          ...c,
          subcategories: [...c.subcategories, { 
              id: uid(), 
              title: val.trim(),
              filterOptions: filters,
              image: '' 
          }]
        };
      }
      return c;
    });
    onUpdate(updated);
    setSubInputs(prev => ({ ...prev, [categoryId]: '' }));
    setSubFiltersList(prev => ({ ...prev, [categoryId]: [] }));
  };

  // --- Sub Filter Logic Helper ---
  const handleSubFilterAdd = (catId: string) => {
    const val = subFilterInputs[catId];
    if(!val || !val.trim()) return;
    
    setSubFiltersList(prev => ({
        ...prev,
        [catId]: [...(prev[catId] || []), val.trim()]
    }));
    setSubFilterInputs(prev => ({...prev, [catId]: ''}));
  };

  // --- Edit Operations ---

  const startEditCategory = (category: Category) => {
    setEditingId(category.id);
    setEditValue(category.title);
    setEditFilters(category.filterOptions || []);
  };

  const saveEditCategory = (id: string) => {
    if (!editValue.trim()) return;
    const updated = categories.map(c => c.id === id ? { ...c, title: editValue.trim(), filterOptions: editFilters } : c);
    onUpdate(updated);
    setEditingId(null);
    setEditValue('');
    setEditFilters([]);
  };

  const startEditSubCategory = (e: React.MouseEvent, subId: string, currentTitle: string, currentFilters: string[]) => {
    e.stopPropagation();
    setEditingId(subId);
    setEditValue(currentTitle);
    setEditFilters(currentFilters || []);
  };

  const saveEditSubCategory = (categoryId: string, subId: string) => {
    if (!editValue.trim()) return;
    const updated = categories.map(c => {
        if (c.id === categoryId) {
            return {
                ...c,
                subcategories: c.subcategories.map(s => s.id === subId ? { ...s, title: editValue.trim(), filterOptions: editFilters } : s)
            };
        }
        return c;
    });
    onUpdate(updated);
    setEditingId(null);
    setEditValue('');
    setEditFilters([]);
  };

  // --- DELETE LOGIC ---

  const requestDelete = (e: React.MouseEvent, type: 'category' | 'subcategory', id: string, name: string, parentId: string | null = null) => {
    e.stopPropagation();
    e.preventDefault();
    setDeleteModal({
      isOpen: true,
      type,
      targetId: id,
      parentId,
      targetName: name
    });
  };

  const confirmDelete = () => {
    const { type, targetId, parentId } = deleteModal;
    if (!targetId) return;

    let updatedCategories = [...categories];

    if (type === 'category') {
       updatedCategories = updatedCategories.filter(c => c.id !== targetId);
    } else if (type === 'subcategory' && parentId) {
       updatedCategories = updatedCategories.map(c => {
         if (c.id === parentId) {
           return {
             ...c,
             subcategories: c.subcategories.filter(s => s.id !== targetId)
           };
         }
         return c;
       });
    }

    onUpdate(updatedCategories);
    if (editingId === targetId) {
        setEditingId(null);
        setEditValue('');
    }
    setDeleteModal({ isOpen: false, type: null, targetId: null, parentId: null, targetName: '' });
  };

  const toggleExpand = (catId: string) => {
      setExpandedCatId(expandedCatId === catId ? null : catId);
  }

  // Shared Render for Filter Chips in Edit Mode
  const renderEditFilters = () => (
      <div className="w-full mt-2 p-3 bg-white border border-gray-200 rounded-lg shadow-sm">
          <p className="text-xs text-gray-500 mb-2 font-semibold flex items-center gap-1 uppercase tracking-wide">
              <Filter size={12} /> Website Filter Tags
          </p>
          <div className="flex flex-wrap gap-2 mb-2">
              {/* Fake 'All' Chip for visualization */}
              <span className="bg-gray-50 text-gray-400 text-xs px-2 py-0.5 rounded-full border border-gray-200 opacity-75 cursor-not-allowed">
                  All (Auto)
              </span>
              {editFilters.map((f, i) => (
                  <span key={i} className="bg-blue-50 border border-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                      {f}
                      <button onClick={() => removeFilterChip(editFilters, i, setEditFilters)} className="hover:text-red-500"><X size={10}/></button>
                  </span>
              ))}
              <input 
                  type="text"
                  placeholder="+ Add Tag (Enter)"
                  className="bg-white text-gray-900 text-xs outline-none min-w-[100px] border border-gray-300 rounded px-2 py-0.5 focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
                  value={editFilterInput}
                  onChange={(e) => setEditFilterInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addFilterChip(editFilters, editFilterInput, setEditFilters, setEditFilterInput)}
              />
          </div>
      </div>
  );

  const inputClass = "flex-1 px-4 py-2 text-sm bg-white text-gray-900 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all";

  return (
    <div className="w-full space-y-6 relative pb-20">
      <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageUpload} />
      
      <div className="flex justify-between items-end">
        <div>
            <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Category Management</h1>
            <p className="text-gray-500 text-sm mt-1 max-w-2xl">
                Configure website navbar, mega menu, and product listing pages from here.
            </p>
        </div>
      </div>

      {/* Ana Kategori Ekleme */}
      <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
        <div className="flex gap-3 items-center">
            <input
            type="text"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            placeholder="New Main Category Name (e.g. Spare Parts)"
            className={inputClass}
            />
            <button
            type="button"
            onClick={handleAddCategory}
            className="bg-brand-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-brand-700 flex items-center gap-2 shadow-sm transition-transform active:scale-95 text-sm"
            >
            <Plus size={18} /> Add
            </button>
        </div>
      </div>

      {/* Kategoriler Listesi - Wide Clean Style */}
      <div className="space-y-3">
        {categories.map(category => (
          <div key={category.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-all hover:shadow-md">
            {/* MAIN CATEGORY HEADER */}
            <div className={`px-5 py-3 flex flex-col transition-colors ${expandedCatId === category.id ? 'bg-gray-50 border-b border-gray-100' : 'bg-white'}`}>
                <div className="flex items-center justify-between w-full">
                    {/* Left Side: Expand + Title + Image */}
                    <div className="flex items-center gap-4 flex-1">
                        <button onClick={() => toggleExpand(category.id)} className="text-gray-400 hover:text-brand-600 transition-colors p-1 rounded hover:bg-white">
                            {expandedCatId === category.id ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                        </button>
                        
                        {/* Image Preview */}
                        <div className="relative group w-10 h-10 rounded-lg bg-gray-50 border border-gray-200 overflow-hidden flex-shrink-0 shadow-sm">
                            {category.image ? (
                                <img src={category.image} alt="" className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-300"><ImageIcon size={16}/></div>
                            )}
                             <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-1 transition-opacity">
                                <button onClick={() => triggerUpload(category.id)} className="text-white hover:text-brand-200 p-0.5"><Upload size={12}/></button>
                                {category.image && <button onClick={() => removeImage(category.id)} className="text-white hover:text-red-300 p-0.5"><X size={12}/></button>}
                             </div>
                        </div>

                        {editingId === category.id ? (
                            <div className="flex items-center gap-2 flex-1 max-w-lg">
                                <input 
                                    type="text" 
                                    value={editValue}
                                    onChange={(e) => setEditValue(e.target.value)}
                                    className="flex-1 px-3 py-1.5 text-base font-bold bg-white text-gray-900 border border-brand-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                                    autoFocus
                                />
                                <button onClick={() => saveEditCategory(category.id)} className="bg-green-100 text-green-700 p-1.5 rounded-lg hover:bg-green-200"><Check size={18}/></button>
                                <button onClick={() => setEditingId(null)} className="bg-red-100 text-red-700 p-1.5 rounded-lg hover:bg-red-200"><X size={18}/></button>
                            </div>
                        ) : (
                            <div className="flex flex-col">
                                <span className="font-bold text-gray-800 text-base cursor-pointer hover:text-brand-700 transition-colors" onClick={() => toggleExpand(category.id)}>{category.title}</span>
                                {category.filterOptions && category.filterOptions.length > 0 && (
                                    <div className="flex gap-1.5 mt-0.5">
                                        {category.filterOptions.map(f => <span key={f} className="text-[10px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded-full border border-gray-200">{f}</span>)}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Right Side: Actions */}
                    {editingId !== category.id && (
                        <div className="flex items-center gap-1 opacity-60 hover:opacity-100 transition-opacity">
                             <button onClick={() => startEditCategory(category)} className="p-2 text-gray-500 hover:text-brand-600 hover:bg-gray-100 rounded-lg transition-colors"><Edit2 size={18} /></button>
                             <button onClick={(e) => requestDelete(e, 'category', category.id, category.title)} className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={18} /></button>
                        </div>
                    )}
                </div>
                {/* Inline Edit Filters */}
                {editingId === category.id && renderEditFilters()}
            </div>

            {/* SUBCATEGORIES (COLLAPSIBLE) */}
            {expandedCatId === category.id && (
                <div className="bg-gray-50/50 p-5 border-t border-gray-100 animate-fade-in">
                    
                    {/* Subheader */}
                    <div className="flex items-center justify-between mb-3 pl-1">
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                            <FolderTree size={12} /> Subcategories & Pages
                        </span>
                    </div>

                    <div className="space-y-2 pl-1 max-w-5xl">
                        {category.subcategories.map(sub => (
                            <div key={sub.id} className="flex flex-col bg-white border border-gray-100 rounded-lg p-3 shadow-sm hover:shadow-md transition-shadow">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3 flex-1">
                                         {/* Sub Image */}
                                        <div className="relative group w-9 h-9 rounded-lg bg-gray-50 border border-gray-100 overflow-hidden flex-shrink-0">
                                            {sub.image ? (
                                                <img src={sub.image} alt="" className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-gray-300"><ImageIcon size={14}/></div>
                                            )}
                                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-1 transition-opacity">
                                                <button onClick={() => triggerUpload(category.id, sub.id)} className="text-white hover:text-brand-200"><Upload size={10}/></button>
                                                {sub.image && <button onClick={() => removeImage(category.id, sub.id)} className="text-white hover:text-red-300"><X size={10}/></button>}
                                            </div>
                                        </div>

                                        {editingId === sub.id ? (
                                             <div className="flex items-center gap-2 flex-1">
                                                <input 
                                                    type="text" 
                                                    value={editValue}
                                                    onChange={(e) => setEditValue(e.target.value)}
                                                    className="flex-1 px-3 py-1 text-sm font-medium bg-white text-gray-900 border border-brand-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-500"
                                                    autoFocus
                                                />
                                                <button onClick={() => saveEditSubCategory(category.id, sub.id)} className="bg-green-100 text-green-700 p-1 rounded hover:bg-green-200"><Check size={14}/></button>
                                                <button onClick={() => setEditingId(null)} className="bg-red-100 text-red-700 p-1 rounded hover:bg-red-200"><X size={14}/></button>
                                            </div>
                                        ) : (
                                            <div>
                                                <div className="font-semibold text-gray-800 text-sm">{sub.title}</div>
                                                {sub.filterOptions && sub.filterOptions.length > 0 ? (
                                                    <div className="flex flex-wrap gap-1 mt-0.5">
                                                        <span className="text-[10px] bg-gray-50 text-gray-500 px-1.5 py-0 rounded-full border border-gray-200">All</span>
                                                        {sub.filterOptions.map(f => (
                                                            <span key={f} className="text-[10px] bg-blue-50 text-blue-600 px-1.5 py-0 rounded-full border border-blue-100 font-medium">{f}</span>
                                                        ))}
                                                    </div>
                                                ) : (
                                                    <span className="text-[10px] text-gray-400 italic">No filters</span>
                                                )}
                                            </div>
                                        )}
                                    </div>

                                    {editingId !== sub.id && (
                                        <div className="flex items-center gap-1 opacity-50 hover:opacity-100">
                                            <button onClick={(e) => startEditSubCategory(e, sub.id, sub.title, sub.filterOptions || [])} className="p-1.5 text-gray-500 hover:text-brand-600 hover:bg-gray-50 rounded-lg transition-colors"><Edit2 size={14} /></button>
                                            <button onClick={(e) => requestDelete(e, 'subcategory', sub.id, sub.title, category.id)} className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={14} /></button>
                                        </div>
                                    )}
                                </div>
                                {editingId === sub.id && renderEditFilters()}
                            </div>
                        ))}
                    </div>

                    {/* Add Subcategory Form */}
                    <div className="mt-3 bg-white border border-dashed border-gray-300 rounded-lg p-3 ml-1 max-w-2xl hover:border-brand-300 transition-colors group">
                         <div className="flex gap-2 mb-2">
                             <input
                                type="text"
                                placeholder="New Subcategory / Page Name"
                                value={subInputs[category.id] || ''}
                                onChange={(e) => setSubInputs(prev => ({...prev, [category.id]: e.target.value}))}
                                className="flex-1 px-3 py-1.5 text-sm bg-white text-gray-900 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-500"
                            />
                            <button onClick={() => handleAddSubCategory(category.id)} className="px-3 py-1.5 bg-brand-50 text-brand-700 border border-brand-200 rounded-lg text-xs font-semibold hover:bg-brand-100 transition-colors">Add</button>
                         </div>
                         
                         {/* Quick Filter Add for New Subcat */}
                         <div className="flex items-center gap-2">
                             <Filter size={14} className="text-gray-400 group-hover:text-brand-500 transition-colors" />
                             <div className="flex-1 flex flex-wrap gap-1.5 items-center">
                                 <span className="text-[10px] bg-gray-50 text-gray-400 px-2 py-0.5 rounded-full border border-gray-200 cursor-not-allowed">All</span>
                                 {(subFiltersList[category.id] || []).map((f, i) => (
                                   <span key={i} className="text-[10px] bg-white border border-gray-200 px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                                       {f}
                                       <button onClick={() => setSubFiltersList(prev => ({...prev, [category.id]: prev[category.id].filter((_, idx) => idx !== i)}))} className="hover:text-red-500"><X size={10}/></button>
                                   </span>
                                 ))}
                                 <input 
                                   type="text"
                                   placeholder="+ Filter (e.g. Fixed)"
                                   className="bg-transparent text-gray-900 text-[10px] outline-none min-w-[80px] border-b border-gray-200 py-0.5 focus:border-brand-500"
                                   value={subFilterInputs[category.id] || ''}
                                   onChange={(e) => setSubFilterInputs(prev => ({...prev, [category.id]: e.target.value}))}
                                   onKeyDown={(e) => e.key === 'Enter' && handleSubFilterAdd(category.id)}
                                 />
                             </div>
                         </div>
                    </div>
                </div>
            )}
          </div>
        ))}
      </div>

      {/* DELETE MODAL */}
      {deleteModal.isOpen && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 animate-fade-in relative">
             <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-red-500 mb-4">
                    <AlertTriangle size={24} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Delete Confirmation</h3>
                <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                  <span className="font-bold text-gray-800">"{deleteModal.targetName}"</span> will be deleted.
                  <br/>
                  {deleteModal.type === 'category' && 'All content under this category will also be deleted.'}
                  This action cannot be undone.
                </p>
                <div className="flex gap-3 w-full">
                    <button 
                      onClick={() => setDeleteModal(prev => ({ ...prev, isOpen: false }))}
                      className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors text-sm"
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={confirmDelete}
                      className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors shadow-lg shadow-red-200 text-sm"
                    >
                      Yes, Delete
                    </button>
                </div>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};
