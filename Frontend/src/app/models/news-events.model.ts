// src/app/models/news-events.model.ts
export interface NewsEvent {
  id: number;
  title: string;
  category: 'news' | 'event';
  date: string;
  image?: string;
  shortDescription?: string;
  content?: string;
  description?: string;
  isPublished: boolean;
  createdAt: string;
    author?: string;      // Tambahkan ini
  views?: number; 
}

// Tambahkan type alias untuk backward compatibility
export type News = NewsEvent;
export type Event = NewsEvent;
export type NewsEvents = NewsEvent;
