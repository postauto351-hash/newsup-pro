
export interface NewsArticle {
  id: string;
  title: string;
  content: string;
  summary?: string;
  // Fixed: Use Category type instead of string to ensure consistency across the app
  category: Category;
  author: string;
  date: string;
  imageUrl: string;
  isFeatured?: boolean;
}

export type Category = 'General' | 'Politics' | 'Technology' | 'Sports' | 'Entertainment' | 'Business';

export const CATEGORIES: Category[] = ['General', 'Politics', 'Technology', 'Sports', 'Entertainment', 'Business'];