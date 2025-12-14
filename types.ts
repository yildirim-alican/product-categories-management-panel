
export interface SubCategory {
  id: string;
  title: string;
  image?: string; // Image for menu and listing
  filterOptions?: string[]; // Category-specific filter options (e.g., Fixed, Telescopic)
}

export interface Category {
  id: string;
  title: string;
  image?: string; // Mega menu image
  subcategories: SubCategory[];
  filterOptions?: string[]; // Main category-specific filter options
}

export interface SpecItem {
  id: string;
  label: string;
  value: string;
}

export interface AccordionSection {
  id: string;
  title: string;
  items: SpecItem[];
}

export type SectionType = 'text' | 'list' | 'table' | 'accordion';

export interface ProductSection {
  id: string;
  title: string;
  type: SectionType;
  content: string | SpecItem[] | AccordionSection[];
}

export interface Product {
  id: string;
  title: string;
  categoryId: string;
  subCategoryId: string;
  description: string;
  images: string[];
  filterOption?: string; // Filter group that the product belongs to (instead of Tags)
  sections: ProductSection[];
  createdAt: string;
  
  // SEO Fields
  slug: string; // URL-friendly name (e.g., milk-tanker)
  seoKeywords: string[]; // Meta Keywords / Hashtags
  metaDescription?: string; // SEO Description
}

// Auth & Roles
export type UserRole = 'admin' | 'moderator' | 'analyst';

export interface User {
  id: string;
  username: string;
  password?: string; // In real app, this is hashed or handled by backend
  fullName: string;
  role: UserRole;
}

// Activity Logs
export interface ActivityLog {
  id: string;
  userId: string;
  username: string;
  action: 'LOGIN' | 'CREATE' | 'UPDATE' | 'DELETE' | 'SETTINGS';
  target: string; // e.g., "Product: Example Product"
  timestamp: string;
  details?: string;
}

export type TimeRange = 'daily' | 'weekly' | 'monthly' | 'yearly';

export type ViewState = 'LOGIN' | 'DASHBOARD' | 'LIST' | 'CREATE' | 'EDIT' | 'CATEGORIES' | 'SETTINGS' | 'USERS' | 'LOGS';
