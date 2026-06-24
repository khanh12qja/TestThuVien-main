export interface Product {
  id: number;
  name: string;
  category: string;
  specs: string;
  image?: string | null;
  price?: string | null;
  description?: string | null;
  details?: string | null;
  createdAt: Date;
}

export interface Article {
  id: number;
  title: string;
  category: string;
  content: string;
  readTime: string;
  image?: string | null;
  subtitle?: string | null;
  summary?: string | null;
  dropCap?: string | null;
  quote?: string | null;
  recommendedProduct?: string | null;
  createdAt: Date;
}

export interface Lead {
  id: number;
  name: string;
  phone: string;
  projectType: string;
  createdAt: Date;
}

export interface AdminStats {
  leadCount: number;
  productCount: number;
  articleCount: number;
}
