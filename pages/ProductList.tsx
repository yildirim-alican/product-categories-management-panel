import React from 'react';
import { Plus, Edit2, Trash2, Search, Filter, Layers } from 'lucide-react';
import { Product, Category } from '../types';

interface ProductListProps {
  products: Product[];
  categories: Category[];
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
  onCreate: () => void;
}

export const ProductList: React.FC<ProductListProps> = ({ products, categories, onEdit, onDelete, onCreate }) => {
  const [search, setSearch] = React.useState('');

  const getCategoryName = (catId: string, subId: string) => {
    const cat = categories.find(c => c.id === catId);
    if (!cat) return 'Unknown';
    
    // If no subcategory is selected, return just the parent category
    if (!subId) return cat.title;

    const sub = cat.subcategories.find(s => s.id === subId);
    return sub ? `${cat.title} > ${sub.title}` : cat.title;
  };

  const filteredProducts = products.filter(p => {
    const catName = getCategoryName(p.categoryId, p.subCategoryId).toLowerCase();
    const filterMatch = p.filterOption ? p.filterOption.toLowerCase().includes(search.toLowerCase()) : false;
    return p.title.toLowerCase().includes(search.toLowerCase()) || catName.includes(search.toLowerCase()) || filterMatch;
  });

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Product Management</h1>
          <p className="text-gray-500 text-sm mt-1">Manage all trailers and on-vehicle structure products here.</p>
        </div>
        <button 
          onClick={onCreate}
          className="bg-brand-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-brand-700 transition-all flex items-center text-sm shadow-sm hover:shadow-md"
        >
          <Plus size={18} className="mr-2" /> Add New Product
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-100 flex gap-3 bg-white items-center">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Search product name, category or filter..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-sm text-gray-700 transition-all shadow-sm"
            />
          </div>
          <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-gray-800 flex items-center gap-2 text-sm font-medium transition-colors">
            <Filter size={16} /> <span className="hidden sm:inline">Filter</span>
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 text-gray-500 text-xs uppercase tracking-wider bg-gray-50/50">
                <th className="px-6 py-3 font-semibold">Image</th>
                <th className="px-6 py-3 font-semibold">Product Name</th>
                <th className="px-6 py-3 font-semibold">Category & Filter</th>
                <th className="px-6 py-3 font-semibold">Last Updated</th>
                <th className="px-6 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredProducts.map(product => (
                <tr key={product.id} className="hover:bg-blue-50/30 transition-colors group">
                  <td className="px-6 py-3">
                    <div className="w-16 h-12 rounded-lg overflow-hidden bg-white border border-gray-100 shadow-sm flex-shrink-0">
                      {product.images[0] ? (
                        <img src={product.images[0]} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-300 text-[10px]">No Image</div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-3">
                    <div className="font-semibold text-gray-800 text-sm">{product.title}</div>
                  </td>
                  <td className="px-6 py-3">
                    <div className="flex flex-col gap-1 items-start">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wide border ${product.subCategoryId ? 'bg-blue-50 text-blue-700 border-blue-100' : 'bg-gray-50 text-gray-600 border-gray-100'}`} title={getCategoryName(product.categoryId, product.subCategoryId)}>
                            {getCategoryName(product.categoryId, product.subCategoryId)}
                        </span>
                        {product.filterOption && (
                            <div className="flex items-center gap-1">
                                <span className="flex items-center gap-1 text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-medium border border-emerald-100">
                                    <Layers size={10} /> {product.filterOption}
                                </span>
                            </div>
                        )}
                    </div>
                  </td>
                  <td className="px-6 py-3 text-xs text-gray-500 font-medium">
                    {new Date(product.createdAt).toLocaleDateString('en-US')}
                  </td>
                  <td className="px-6 py-3 text-right">
                    <div className="flex items-center justify-end gap-1 opacity-80 group-hover:opacity-100">
                      <button 
                        onClick={() => onEdit(product)}
                        className="p-1.5 text-gray-400 hover:text-brand-600 hover:bg-white rounded-md transition-colors border border-transparent hover:border-gray-200 hover:shadow-sm"
                        title="Edit"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        onClick={() => onDelete(product.id)}
                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-white rounded-md transition-colors border border-transparent hover:border-gray-200 hover:shadow-sm"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              
              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-500 bg-gray-50/30">
                    <p className="text-sm font-medium">No records found.</p>
                    <p className="text-xs mt-1 text-gray-400">Try adjusting your search criteria or add a new product.</p>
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