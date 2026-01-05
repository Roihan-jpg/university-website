// src/app/components/news-event/news-event.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { LucideAngularModule, Calendar, Eye, ArrowRight } from 'lucide-angular';

import { NewsEventsService } from '../../services/news-events.service';
import { NewsEvent } from '../../models/news-events.model';

@Component({
  selector: 'app-news-event',
  standalone: true,
  imports: [CommonModule, RouterModule, LucideAngularModule],
  templateUrl: './news-events.component.html',
  styleUrls: ['./news-events.component.css'],
})
export class NewsEventComponent implements OnInit, OnDestroy {
  readonly Calendar = Calendar;
  readonly Eye = Eye;
  readonly ArrowRight = ArrowRight;

  news: NewsEvent[] = [];
  loading = true;

  private destroy$ = new Subject<void>();

  constructor(private newsService: NewsEventsService) {}

  ngOnInit(): void {
    this.newsService
      .getNews()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.news = data;
          this.loading = false;
        },
        error: (err) => {
          console.error('Gagal load news', err);
          this.loading = false;
        },
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  formatDate(date: string): string {
    if (!date) return '-';
    return new Date(date).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  }

  navigateToDetail(id: number): void {
    // Navigation handled by routerLink in template
  }
}
