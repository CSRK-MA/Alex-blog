export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  publishDate: string;
  readingTime: number;
  category: string;
  tags: string[];
  featuredImage: string;
  likes: number;
  featured?: boolean;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  color: string;
  count: number;
}

export interface Author {
  name: string;
  bio: string;
  avatar: string;
  social: {
    twitter?: string;
    linkedin?: string;
    instagram?: string;
    github?: string;
  };
}