
import { Product, Category, User } from './types';

// Helper to generate IDs
const uid = () => Math.random().toString(36).substr(2, 9);

// Mock Users for different roles
export const initialUsers: User[] = [
  { id: 'u1', username: 'admin', password: '123', fullName: 'System Administrator', role: 'admin' },
  { id: 'u2', username: 'mod', password: '123', fullName: 'Content Editor', role: 'moderator' },
  { id: 'u3', username: 'analyst', password: '123', fullName: 'Data Analyst', role: 'analyst' }
];

export const initialCategories: Category[] = [
  {
    id: 'cat_electronics',
    title: 'Electronics',
    image: 'https://placehold.co/400x300/e2e8f0/1e293b?text=Electronics',
    filterOptions: [], 
    subcategories: [
        {
            id: 'sub_phones',
            title: 'Smart Phones',
            image: 'https://placehold.co/400x300/e2e8f0/1e293b?text=Phones',
            filterOptions: ['5G Support', 'OLED Screen'] 
        },
        {
            id: 'sub_laptops',
            title: 'Laptops',
            image: 'https://placehold.co/400x300/e2e8f0/1e293b?text=Laptops',
            filterOptions: ['Gaming', 'Ultrabook', 'Business']
        }
    ] 
  },
  {
    id: 'cat_fashion',
    title: 'Fashion & Clothing',
    image: 'https://placehold.co/400x300/e2e8f0/1e293b?text=Fashion',
    filterOptions: [],
    subcategories: [
        {
            id: 'sub_men',
            title: 'Men',
            image: '',
            filterOptions: ['Casual', 'Formal']
        },
        {
            id: 'sub_women',
            title: 'Women',
            image: '',
            filterOptions: ['Dresses', 'Activewear']
        }
    ]
  },
  {
    id: 'cat_home',
    title: 'Home & Garden',
    image: '',
    filterOptions: ['Indoor', 'Outdoor', 'Decor'],
    subcategories: []
  }
];

export const initialProducts: Product[] = [
  // --- DIRECT MAIN CATEGORY PRODUCT ---
  {
    id: uid(),
    title: 'Example Product Name 1',
    categoryId: 'cat_electronics',
    subCategoryId: 'sub_phones',
    description: `This is a high-end example product description featuring latest technology...`,
    images: ['https://placehold.co/600x600/e2e8f0/1e293b?text=Product+1'],
    filterOption: '5G Support',
    createdAt: new Date().toISOString(),
    sections: [],
    slug: 'example-product-name-1',
    seoKeywords: ['smart phone', 'technology', 'mobile', '5g'],
    metaDescription: 'Discover the new Example Product Name 1 with advanced features.'
  },
  {
    id: uid(),
    title: "Example Product Name 2",
    categoryId: 'cat_electronics',
    subCategoryId: 'sub_laptops',
    description: 'Powerful laptop for professionals.',
    images: ['https://placehold.co/600x600/e2e8f0/1e293b?text=Product+2'],
    filterOption: 'Business',
    createdAt: new Date().toISOString(),
    sections: [],
    slug: 'example-product-name-2',
    seoKeywords: ['laptop', 'business', 'portable'],
    metaDescription: 'Efficient and powerful laptop for business needs.'
  },
  {
    id: uid(),
    title: 'Example Product Name 3',
    categoryId: 'cat_fashion',
    subCategoryId: 'sub_men',
    description: 'Stylish casual wear for everyday use.',
    images: ['https://placehold.co/600x600/e2e8f0/1e293b?text=Product+3'],
    filterOption: 'Casual',
    createdAt: new Date().toISOString(),
    sections: [],
    slug: 'example-product-name-3',
    seoKeywords: ['fashion', 'men clothing', 'casual'],
    metaDescription: 'Comfortable and stylish casual wear.'
  }
];
