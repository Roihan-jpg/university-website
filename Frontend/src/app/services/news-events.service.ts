// src/app/services/news-events.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, catchError, of } from 'rxjs';
import { NewsEvent } from '../models/news-events.model';

@Injectable({
  providedIn: 'root',
})
export class NewsEventsService {
  private apiUrl = 'http://localhost:8080/api/programs';

  constructor(private http: HttpClient) {}

  /**
   * Ambil semua news dari semua program
   */
  getAll(): Observable<NewsEvent[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map((programs) => {
        if (!Array.isArray(programs)) {
          console.warn('API response is not an array:', programs);
          return [];
        }

        const allNews = programs.flatMap((program) => {
          if (!program || !program.news) {
            return [];
          }
          return (program.news || []).map((news: any, index: number) =>
            this.mapToNewsEvent(news, program.id, index)
          );
        });

        console.log('Fetched news from API:', allNews.length, 'items');
        return allNews;
      }),
      catchError((error) => {
        console.error('Error fetching news from API:', error);
        console.error('API URL:', this.apiUrl);
        console.error('Error details:', {
          status: error?.status,
          statusText: error?.statusText,
          message: error?.message,
          error: error?.error,
        });
        return of([]);
      })
    );
  }

  /**
   * Khusus News (published)
   */
  getNews(): Observable<NewsEvent[]> {
    return this.getAll().pipe(
      map((items) => {
        const filtered = items;
        console.log('Filtered published news:', filtered.length, 'items');
        return filtered;
      })
    );
  }

  /**
   * Ambil news berdasarkan ID
   */
  getById(id: number): Observable<NewsEvent> {
    return this.getAll().pipe(
      map((newsList) => {
        const news = newsList.find((item) => item.id === id);
        if (!news) {
          throw new Error(`News with id ${id} not found`);
        }
        return news;
      }),
      catchError((error) => {
        console.error('Error fetching news by ID:', error);
        throw error;
      })
    );
  }

  /**
   * Tambah news baru
   */
  add(newsEvent: NewsEvent, programId: number): Observable<NewsEvent> {
    const url = `${this.apiUrl}/${programId}/news`;
    return this.http.post<NewsEvent>(url, newsEvent).pipe(
      catchError((error) => {
        console.error('Error adding news:', error);
        throw error;
      })
    );
  }

  /**
   * Update news yang sudah ada
   * FIXED: Sekarang return Observable
   */
  update(id: number, newsEvent: NewsEvent): Observable<NewsEvent> {
    const url = `${this.apiUrl}/news/${id}`;
    return this.http.put<NewsEvent>(url, newsEvent).pipe(
      catchError((error) => {
        console.error('Error updating news:', error);
        throw error;
      })
    );
  }

  /**
   * Hapus news
   * FIXED: Sekarang return Observable
   */
  delete(id: number): Observable<void> {
    const url = `${this.apiUrl}/news/${id}`;
    return this.http.delete<void>(url).pipe(
      catchError((error) => {
        console.error('Error deleting news:', error);
        throw error;
      })
    );
  }

  /**
   * Mapping dari API ke model NewsEvent
   */
  private mapToNewsEvent(
    news: any,
    programId?: number,
    index?: number
  ): NewsEvent {
    const id =
      news.id ?? (programId ? programId * 1000 + (index || 0) : Date.now());

    const generateDescription = (title: string): string => {
      return `Baca berita lengkap tentang ${title}`;
    };

    const title = news.title || 'Untitled';
    const description =
      news.description ||
      news.shortDescription ||
      news.content ||
      generateDescription(title);

    return {
      id: id,
      title: title,
      category: news.category || 'news',
      date: news.date || new Date().toISOString(),
      image: news.image || '',
      shortDescription: description,
      content: news.content || description,
      description: description,
      isPublished:
        news.published !== undefined
          ? news.published
          : news.isPublished !== undefined
          ? news.isPublished
          : true,
      createdAt: news.createdAt || news.date || new Date().toISOString(),
      author: news.author || undefined,
      views: news.views || undefined,
    };
  }
}

// Export alias
export { NewsEventsService as NewsService };
