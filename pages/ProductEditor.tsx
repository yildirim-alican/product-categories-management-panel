
import React, { useRef, useState, useEffect } from 'react';
import { ArrowLeft, Save, Upload, X, Loader, Plus, Layout, Type, List, Table, Filter, ChevronDown, Search, Globe, Hash, Link as LinkIcon, RefreshCw, Sparkles } from 'lucide-react';
import { Product, ProductSection, Category, SectionType, SpecItem, AccordionSection } from '../types';
import { SpecEditor } from '../components/SpecEditor';
import { AccordionEditor } from '../components/AccordionEditor';

interface ProductEditorProps {
  product?: Product | null;
  categories: Category[];
  onSave: (product: Product) => void;
  onCancel: () => void;
  siteDomain: string; 
}

// Utility to convert image to WebP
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

// Helper for slugifying strings
const slugify = (text: string) => {
    return text
        .toLowerCase()
        .replace(/ğ/g, 'g')
        .replace(/ü/g, 'u')
        .replace(/ş/g, 's')
        .replace(/ı/g, 'i')
        .replace(/ö/g, 'o')
        .replace(/ç/g, 'c')
        .replace(/[^a-z0-9\s-]/g, '') // Remove special chars
        .trim()
        .replace(/\s+/g, '-') // Replace spaces with -
        .replace(/-+/g, '-'); // Remove duplicate -
};

// Helper: Extract text content from complex section structures
// NOTE: Does NOT include section titles in the output string
const extractTextFromSections = (sections: ProductSection[]): string => {
    return sections.map(section => {
        let contentText = '';
        
        if (section.type === 'text') {
            contentText = String(section.content);
        } else if (section.type === 'list' || section.type === 'table') {
            const items = section.content as SpecItem[];
            contentText = items.map(i => `${i.label} ${i.value}`).join(' ');
        } else if (section.type === 'accordion') {
            const groups = section.content as AccordionSection[];
            contentText = groups.map(g => 
                `${g.title} ` + g.items.map(i => `${i.label} ${i.value}`).join(' ')
            ).join(' ');
        }
        
        return contentText; // Removed section.title from here
    }).join(' ');
};

// Helper: Frequency-based Keyword Extraction
const extractKeywords = (title: string, description: string, sections: ProductSection[]): string[] => {
    // 1. Combine all available text sources
    const sectionText = extractTextFromSections(sections);
    const combinedText = `${title} ${title} ${title} ${description} ${sectionText}`; // Title given 3x weight
    
    // 2. Stop Words (Extended List)
    const stopWords = new Set([
        've', 'ile', 'için', 'bir', 'bu', 'şu', 'o', 'the', 'and', 'for', 'with', 'a', 'an', 
        'in', 'on', 'at', 'to', 'of', 'is', 'are', 'de', 'da', 'ki', 'ama', 'fakat', 'lakin', 
        'veya', 'yada', 'çok', 'daha', 'en', 'gibi', 'kadar', 'olan', 'olarak', 'den', 'dan',
        'var', 'yok', 'mm', 'cm', 'kg', 'ton', 'lt', 'adet', 'tip', 'model', 'specs', 'features'
    ]);

    // 3. Tokenize and Clean
    const words = combinedText
        .toLowerCase()
        .replace(/<[^>]*>?/gm, '') // Remove HTML tags if any
        .replace(/[^a-z0-9çğıöşü\s]/g, '') // Keep alphanumeric and TR chars
        .split(/\s+/);

    // 4. Calculate Frequency
    const frequencyMap: Record<string, number> = {};

    words.forEach(w => {
        if (w.length > 2 && !stopWords.has(w) && !/^\d+$/.test(w)) { // Skip purely numeric words
            frequencyMap[w] = (frequencyMap[w] || 0) + 1;
        }
    });

    // 5. Sort by Frequency and Title Relevance
    const sortedKeywords = Object.keys(frequencyMap).sort((a, b) => {
        return frequencyMap[b] - frequencyMap[a];
    });

    // 6. Return top 15 relevant keywords
    return sortedKeywords.slice(0, 15);
};

export const ProductEditor: React.FC<ProductEditorProps> = ({ product, categories, onSave, onCancel, siteDomain }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeTabId, setActiveTabId] = useState<string>('general');
  const [showAddTabModal, setShowAddTabModal] = useState(false);
  const [newTabTitle, setNewTabTitle] = useState('');
  const [newTabType, setNewTabType] = useState<SectionType>('table');
  
  // SEO Tag Input State
  const [currentTag, setCurrentTag] = useState('');

  // Initial State Setup
  const [formData, setFormData] = React.useState<Product>(
    product || {
      id: Math.random().toString(36).substr(2, 9),
      title: '',
      categoryId: categories[0]?.id || '',
      subCategoryId: '',
      description: '',
      images: [],
      filterOption: '',
      sections: [], 
      createdAt: new Date().toISOString(),
      slug: '',
      seoKeywords: [],
      metaDescription: ''
    }
  );

  // --- SMART SEO AUTOMATION ---
  // Runs when key content changes, but only for NEW products (to avoid overwriting manual edits on existing ones)
  useEffect(() => {
    if (product) return; // Do not auto-update existing products to protect manual SEO work

    // 1. Slug Automation (From Title)
    if (formData.title) {
        const generatedSlug = slugify(formData.title);
        setFormData(prev => ({ ...prev, slug: generatedSlug }));
    }

    // 2. Meta Description Automation (From Short Description)
    if (formData.description) {
        let meta = formData.description.substring(0, 160);
        if (formData.description.length > 160) {
            const lastSpace = meta.lastIndexOf(' ');
            if (lastSpace > 0) meta = meta.substring(0, lastSpace) + '...';
        }
        setFormData(prev => ({ ...prev, metaDescription: meta }));
    }

    // 3. Advanced Keyword Automation (Title + Description + Sections Frequency Analysis)
    // We add a small debounce check or condition to ensure we have enough data
    const hasEnoughData = formData.title.length > 3 || formData.sections.length > 0;
    
    if (hasEnoughData) {
        const autoKeywords = extractKeywords(formData.title, formData.description, formData.sections);
        setFormData(prev => ({ ...prev, seoKeywords: autoKeywords }));
    }

  }, [formData.title, formData.description, formData.sections, product]);

  const handleChange = (field: keyof Product, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCategoryChange = (catId: string) => {
    setFormData(prev => ({
        ...prev,
        categoryId: catId,
        subCategoryId: '',
        filterOption: ''
    }));
  };

  const handleSubCategoryChange = (subId: string) => {
      setFormData(prev => ({
          ...prev,
          subCategoryId: subId,
          filterOption: ''
      }));
  };

  // --- SEO Keywords Logic (Manual Edit) ---
  const handleTagKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ',') {
          e.preventDefault();
          const tag = currentTag.trim();
          if (tag && !formData.seoKeywords.includes(tag)) {
              setFormData(prev => ({
                  ...prev,
                  seoKeywords: [...prev.seoKeywords, tag]
              }));
          }
          setCurrentTag('');
      }
  };

  const removeTag = (tagToRemove: string) => {
      setFormData(prev => ({
          ...prev,
          seoKeywords: prev.seoKeywords.filter(tag => tag !== tagToRemove)
      }));
  };

  // --- Dynamic Section Logic ---
  const handleAddSection = () => {
    if(!newTabTitle.trim()) return;
    const newSection: ProductSection = {
        id: Math.random().toString(36).substr(2, 9),
        title: newTabTitle,
        type: newTabType,
        content: newTabType === 'text' ? '' : [] 
    };
    setFormData(prev => ({
        ...prev,
        sections: [...prev.sections, newSection]
    }));
    setNewTabTitle('');
    setShowAddTabModal(false);
    setActiveTabId(newSection.id);
  };

  const handleDeleteSection = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if(window.confirm('Are you sure you want to delete this tab?')) {
        setFormData(prev => ({
            ...prev,
            sections: prev.sections.filter(s => s.id !== id)
        }));
        if(activeTabId === id) setActiveTabId('general');
    }
  };

  const updateSectionContent = (id: string, content: any) => {
      setFormData(prev => ({
          ...prev,
          sections: prev.sections.map(s => s.id === id ? { ...s, content } : s)
      }));
  };

  // --- File Logic ---
  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
        setIsProcessing(true);
        const newImages: string[] = [];
        try {
            for (let i = 0; i < e.target.files.length; i++) {
                const file = e.target.files[i];
                if(file.type.startsWith('image/')) {
                    const webpData = await convertToWebP(file);
                    newImages.push(webpData);
                }
            }
            handleChange('images', [...formData.images, ...newImages]);
        } finally {
            setIsProcessing(false);
            if(fileInputRef.current) fileInputRef.current.value = '';
        }
    }
  };

  const activeCategory = categories.find(c => c.id === formData.categoryId);
  const activeSubCategory = activeCategory?.subcategories.find(s => s.id === formData.subCategoryId);
  
  // Calculate URL Path parts for SEO Preview
  const categorySlug = activeCategory ? slugify(activeCategory.title) : 'category';
  const subCategorySlug = activeSubCategory ? slugify(activeSubCategory.title) : '';
  const fullUrlPreview = `https://${siteDomain}/${categorySlug}/${subCategorySlug ? subCategorySlug + '/' : ''}${formData.slug}`;
  
  const availableFilters = activeSubCategory?.filterOptions?.length 
    ? activeSubCategory.filterOptions 
    : (activeCategory?.filterOptions || []);

  // Standardized Input Class
  const inputClass = "w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all shadow-sm";
  const labelClass = "block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 ml-0.5";

  return (
    <div className="w-full pb-20">
      {/* Header Actions */}
      <div className="flex justify-between items-center mb-6">
        <button 
          type="button" 
          onClick={onCancel}
          className="flex items-center text-gray-500 hover:text-gray-800 transition-colors text-sm font-medium"
        >
          <ArrowLeft className="mr-2" size={18} /> Go Back
        </button>
        <div className="flex items-center gap-3">
            {!product && (
                <span className="text-xs text-brand-600 bg-brand-50 px-2 py-1 rounded-full flex items-center gap-1 animate-pulse">
                    <Sparkles size={12} /> AI SEO Active
                </span>
            )}
            <span className="text-xs text-gray-400 hidden sm:inline">Don't forget to save changes</span>
            <button 
            type="button"
            onClick={() => onSave(formData)}
            className="bg-brand-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-brand-700 flex items-center shadow-sm transition-all hover:shadow-md active:scale-95"
            >
            <Save className="mr-2" size={16} /> Save
            </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 min-h-[calc(100vh-12rem)] flex flex-col">
        {/* Tab Navigation */}
        <div className="flex border-b border-gray-100 overflow-x-auto items-center px-2">
            <button
              onClick={() => setActiveTabId('general')}
              className={`px-5 py-3.5 text-sm font-medium whitespace-nowrap focus:outline-none transition-all relative ${
                activeTabId === 'general' ? 'text-brand-600' : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              General Info
              {activeTabId === 'general' && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-600 rounded-t-full"></span>}
            </button>

            {/* DYNAMIC SECTIONS RENDERED FIRST */}
            {formData.sections.map(section => (
                <div 
                    key={section.id} 
                    className={`group flex items-center relative transition-all ${
                        activeTabId === section.id ? 'text-brand-600' : 'text-gray-500 hover:text-gray-800'
                    }`}
                >
                    <button
                        onClick={() => setActiveTabId(section.id)}
                        className="pl-5 pr-2 py-3.5 text-sm font-medium whitespace-nowrap focus:outline-none"
                    >
                        {section.title}
                    </button>
                    <button
                        onClick={(e) => handleDeleteSection(section.id, e)}
                        className="mr-2 p-1 text-gray-300 hover:text-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Delete Tab"
                    >
                        <X size={14} />
                    </button>
                    {activeTabId === section.id && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-600 rounded-t-full"></span>}
                </div>
            ))}

            {/* SEO TAB - MOVED TO THE RIGHT (After dynamic sections) */}
            {product && (
              <button
                onClick={() => setActiveTabId('seo')}
                className={`px-5 py-3.5 text-sm font-medium whitespace-nowrap focus:outline-none transition-all relative flex items-center gap-2 ${
                  activeTabId === 'seo' ? 'text-brand-600' : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                <Globe size={14} /> SEO Settings
                {activeTabId === 'seo' && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-600 rounded-t-full"></span>}
              </button>
            )}

            <button
                onClick={() => setShowAddTabModal(true)}
                className="ml-4 px-3 py-1 text-brand-600 hover:bg-brand-50 rounded-md transition-colors flex items-center gap-1 text-xs font-medium border border-transparent hover:border-brand-100"
            >
                <Plus size={14} /> Add Tab
            </button>
        </div>

        {/* Content Area */}
        <div className="p-6 md:p-8 flex-1 bg-gray-50/30">
          
          {/* GENERAL INFO TAB */}
          {activeTabId === 'general' && (
            <div className="space-y-6 max-w-5xl">
              <div>
                <label className={labelClass}>Product Title</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                  className={`${inputClass} text-base font-medium`}
                  placeholder="eg product name"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className={labelClass}>Main Category</label>
                  <div className="relative">
                    <select
                        value={formData.categoryId}
                        onChange={(e) => handleCategoryChange(e.target.value)}
                        className={`${inputClass} appearance-none pr-8 text-gray-900 bg-white`}
                    >
                        <option value="" disabled>Select Category</option>
                        {categories.map(c => (
                        <option key={c.id} value={c.id}>{c.title}</option>
                        ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Sub Category</label>
                  <div className="relative">
                    <select
                        value={formData.subCategoryId}
                        onChange={(e) => handleSubCategoryChange(e.target.value)}
                        className={`${inputClass} appearance-none pr-8 text-gray-900 bg-white`}
                        disabled={!formData.categoryId}
                    >
                        <option value="">-- No Subcategory --</option>
                        {activeCategory?.subcategories.map(s => (
                        <option key={s.id} value={s.id}>{s.title}</option>
                        ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                  </div>
                </div>
              </div>

              {/* Filter Selection */}
              <div className="max-w-md">
                  <label className={labelClass}>Filter Group</label>
                  <div className="relative">
                      <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                      <select
                          value={formData.filterOption || ''}
                          onChange={(e) => handleChange('filterOption', e.target.value)}
                          className={`${inputClass} pl-10 appearance-none text-gray-900 bg-white`}
                          disabled={!availableFilters.length}
                      >
                          <option value="">-- Select Filter --</option>
                          {availableFilters.map((opt, i) => (
                              <option key={i} value={opt}>{opt}</option>
                          ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                  </div>
                  {(!availableFilters.length && formData.categoryId) && (
                      <p className="text-[10px] text-orange-500 mt-1 ml-0.5">No filter available for this category.</p>
                  )}
              </div>

              <div>
                <label className={labelClass}>Short Description</label>
                <textarea
                  rows={4}
                  value={formData.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  className={inputClass}
                  placeholder="Short introductory text about the product..."
                />
              </div>

              <div>
                <label className={labelClass}>Images</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3 mb-4">
                  {formData.images.map((img, idx) => (
                    <div key={idx} className="relative group aspect-square rounded-lg overflow-hidden border border-gray-200 bg-white shadow-sm">
                      <img src={img} alt="" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                         <button
                            type="button"
                            onClick={() => handleChange('images', formData.images.filter((_, i) => i !== idx))}
                            className="bg-white/20 backdrop-blur text-white p-1.5 rounded-full hover:bg-red-500 transition-colors"
                        >
                            <X size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                  
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isProcessing}
                    className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg aspect-square hover:bg-gray-50 hover:border-brand-400 transition-colors text-gray-400 bg-white"
                  >
                    {isProcessing ? (
                        <Loader size={20} className="animate-spin text-brand-600" />
                    ) : (
                        <>
                            <Upload size={20} />
                            <span className="text-[10px] mt-1 font-medium">Upload</span>
                        </>
                    )}
                  </button>
                  <input type="file" ref={fileInputRef} className="hidden" accept="image/*" multiple onChange={handleFileSelect} />
                </div>
              </div>
            </div>
          )}

          {/* SEO SETTINGS TAB - Only rendered if product exists (edit mode) */}
          {product && activeTabId === 'seo' && (
              <div className="space-y-8 max-w-3xl animate-fade-in">
                  <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex gap-3 text-blue-700">
                      <RefreshCw className="shrink-0 mt-0.5" size={20} />
                      <div>
                          <h3 className="font-bold text-sm">SEO Configuration</h3>
                          <p className="text-xs mt-1 text-blue-600/80">
                             These fields were auto-generated during product creation. You can now manually fine-tune them.
                          </p>
                      </div>
                  </div>

                  {/* IMPROVED URL SLUG UI */}
                  <div>
                      <label className={labelClass}>URL Configuration</label>
                      <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4 space-y-3">
                        {/* URL Preview */}
                        <div>
                            <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1 block">Full URL Preview</span>
                            <div className="flex items-center gap-2 text-xs md:text-sm text-brand-600 bg-brand-50 px-3 py-2 rounded border border-brand-100 font-mono break-all">
                                <LinkIcon size={14} className="shrink-0" />
                                {fullUrlPreview}
                            </div>
                        </div>

                        {/* Editable Slug */}
                        <div>
                             <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1 block">Editable Slug Part</span>
                             <input
                                type="text"
                                value={formData.slug}
                                onChange={(e) => handleChange('slug', e.target.value)}
                                className={`${inputClass} font-mono text-brand-700 font-medium`}
                                placeholder="product-slug-here"
                             />
                        </div>
                      </div>
                      <p className="mt-2 text-[10px] text-gray-400">
                          The category paths are determined by the "General Info" selection. Only the final part (slug) is editable here.
                      </p>
                  </div>

                  <div>
                      <label className={labelClass}>Keywords & Hashtags</label>
                      <div className="w-full bg-white border border-gray-300 rounded-lg p-2 flex flex-wrap gap-2 focus-within:ring-2 focus-within:ring-brand-500/20 focus-within:border-brand-500 transition-all shadow-sm">
                          {formData.seoKeywords.map((tag, idx) => (
                              <span key={idx} className="bg-brand-50 text-brand-700 border border-brand-100 rounded-md px-2 py-1 text-xs font-medium flex items-center gap-1">
                                  <Hash size={10} className="opacity-50" />
                                  {tag}
                                  <button onClick={() => removeTag(tag)} className="hover:text-red-500 ml-1"><X size={12} /></button>
                              </span>
                          ))}
                          <input
                            type="text"
                            value={currentTag}
                            onChange={(e) => setCurrentTag(e.target.value)}
                            onKeyDown={handleTagKeyDown}
                            className="flex-1 min-w-[120px] outline-none text-sm p-1 bg-transparent text-gray-900"
                            placeholder="Type keyword and press Enter..."
                          />
                      </div>
                      <p className="text-[10px] text-gray-400 mt-1.5">Keywords are auto-extracted from product title, description, and technical specs content.</p>
                  </div>

                  <div>
                      <label className={labelClass}>Meta Description</label>
                      <textarea
                        rows={3}
                        value={formData.metaDescription || ''}
                        onChange={(e) => handleChange('metaDescription', e.target.value)}
                        className={inputClass}
                        placeholder="A brief summary of the product for search engines (150-160 characters recommended)..."
                        maxLength={160}
                      />
                      <div className="text-right mt-1">
                          <span className={`text-[10px] ${formData.metaDescription && formData.metaDescription.length > 150 ? 'text-orange-500' : 'text-gray-400'}`}>
                              {formData.metaDescription?.length || 0}/160
                          </span>
                      </div>
                  </div>
              </div>
          )}

          {/* Render Active Dynamic Section */}
          {formData.sections.map(section => {
              if(section.id !== activeTabId) return null;

              return (
                  <div key={section.id} className="animate-fade-in w-full">
                       <div className="flex items-center gap-3 mb-6 pb-3 border-b border-gray-200">
                            <h2 className="text-xl font-bold text-gray-800">{section.title}</h2>
                            <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded uppercase font-bold tracking-wider border border-gray-200">
                                {section.type === 'table' && 'Double Table'}
                                {section.type === 'list' && 'List'}
                                {section.type === 'text' && 'Text'}
                                {section.type === 'accordion' && 'Accordion'}
                            </span>
                       </div>

                       {section.type === 'text' && (
                           <textarea
                                rows={20}
                                value={section.content as string}
                                onChange={(e) => updateSectionContent(section.id, e.target.value)}
                                className={`${inputClass} font-mono text-xs`}
                                placeholder="You can enter detailed HTML or plain text here..."
                           />
                       )}

                       {section.type === 'table' && (
                           <SpecEditor 
                                items={section.content as SpecItem[]}
                                onChange={(items) => updateSectionContent(section.id, items)}
                                title=""
                           />
                       )}

                       {section.type === 'list' && (
                           <SpecEditor 
                                items={section.content as SpecItem[]}
                                onChange={(items) => updateSectionContent(section.id, items)}
                                title=""
                                singleColumn={true}
                           />
                       )}

                       {section.type === 'accordion' && (
                           <AccordionEditor 
                                sections={section.content as AccordionSection[]}
                                onChange={(sections) => updateSectionContent(section.id, sections)}
                           />
                       )}
                  </div>
              )
          })}
        </div>
      </div>

      {/* Add Tab Modal */}
      {showAddTabModal && (
          <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full p-6 transform transition-all scale-100">
                  <h3 className="text-lg font-bold text-gray-800 mb-4">Create New Tab</h3>
                  
                  <div className="space-y-4">
                      <div>
                          <label className={labelClass}>Tab Title</label>
                          <input 
                            type="text" 
                            value={newTabTitle}
                            onChange={(e) => setNewTabTitle(e.target.value)}
                            className={inputClass}
                            placeholder="e.g. Capacity & Dimensions"
                            autoFocus
                          />
                      </div>
                      
                      <div>
                          <label className={labelClass}>Content Type</label>
                          <div className="grid grid-cols-2 gap-3">
                              <button 
                                type="button"
                                onClick={() => setNewTabType('table')}
                                className={`p-3 border rounded-lg flex flex-col items-center gap-2 transition-all ${newTabType === 'table' ? 'border-brand-500 bg-brand-50/50 text-brand-700 ring-1 ring-brand-200' : 'border-gray-200 hover:bg-gray-50 text-gray-600'}`}
                              >
                                  <Table size={20} />
                                  <span className="text-xs font-medium">Table</span>
                              </button>
                              <button 
                                type="button"
                                onClick={() => setNewTabType('list')}
                                className={`p-3 border rounded-lg flex flex-col items-center gap-2 transition-all ${newTabType === 'list' ? 'border-brand-500 bg-brand-50/50 text-brand-700 ring-1 ring-brand-200' : 'border-gray-200 hover:bg-gray-50 text-gray-600'}`}
                              >
                                  <List size={20} />
                                  <span className="text-xs font-medium">List</span>
                              </button>
                              <button 
                                type="button"
                                onClick={() => setNewTabType('accordion')}
                                className={`p-3 border rounded-lg flex flex-col items-center gap-2 transition-all ${newTabType === 'accordion' ? 'border-brand-500 bg-brand-50/50 text-brand-700 ring-1 ring-brand-200' : 'border-gray-200 hover:bg-gray-50 text-gray-600'}`}
                              >
                                  <Layout size={20} />
                                  <span className="text-xs font-medium">Accordion</span>
                              </button>
                              <button 
                                type="button"
                                onClick={() => setNewTabType('text')}
                                className={`p-3 border rounded-lg flex flex-col items-center gap-2 transition-all ${newTabType === 'text' ? 'border-brand-500 bg-brand-50/50 text-brand-700 ring-1 ring-brand-200' : 'border-gray-200 hover:bg-gray-50 text-gray-600'}`}
                              >
                                  <Type size={20} />
                                  <span className="text-xs font-medium">Text / HTML</span>
                              </button>
                          </div>
                      </div>
                  </div>

                  <div className="flex justify-end gap-3 mt-6">
                      <button 
                        onClick={() => setShowAddTabModal(false)}
                        className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg text-sm font-medium transition-colors"
                      >
                          Cancel
                      </button>
                      <button 
                        onClick={handleAddSection}
                        className="px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-bold hover:bg-brand-700 transition-colors shadow-sm"
                      >
                          Create
                      </button>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};
