// src/app/components/news-events/news-detail/news-detail.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import {
  LucideAngularModule,
  Calendar,
  Eye,
  ArrowLeft,
  Clock,
  User,
  Share2,
  Facebook,
  Twitter,
  Linkedin,
  Copy,
  Check,
} from 'lucide-angular';

import { NewsEventsService } from '../../../services/news-events.service';
import { NewsEvent } from '../../../models/news-events.model';

@Component({
  selector: 'app-news-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, LucideAngularModule],
  templateUrl: './news-detail.component.html',
  styleUrls: ['./news-detail.component.css'],
})
export class NewsDetailComponent implements OnInit, OnDestroy {
  readonly Calendar = Calendar;
  readonly Eye = Eye;
  readonly ArrowLeft = ArrowLeft;
  readonly Clock = Clock;
  readonly User = User;
  readonly Share2 = Share2;
  readonly Facebook = Facebook;
  readonly Twitter = Twitter;
  readonly Linkedin = Linkedin;
  readonly Copy = Copy;
  readonly Check = Check;

  news: NewsEvent | null = null;
  loading = true;
  error = false;
  relatedNews: NewsEvent[] = [];
  showShareMenu = false;
  linkCopied = false;

  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private newsService: NewsEventsService
  ) {}

  ngOnInit(): void {
    this.route.params.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      const id = parseInt(params['id'], 10);
      if (id) {
        this.loadNews(id);
      } else {
        this.error = true;
        this.loading = false;
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadNews(id: number): void {
    this.loading = true;
    this.error = false;

    this.newsService.getById(id).subscribe({
      next: (news) => {
        this.news = news;
        this.loading = false;
        this.loadRelatedNews(id);
      },
      error: (err) => {
        console.error('Error loading news:', err);
        this.error = true;
        this.loading = false;
      },
    });
  }

  loadRelatedNews(currentId: number): void {
    this.newsService.getAll().subscribe({
      next: (allNews) => {
        // Ambil 3 news lainnya (exclude current)
        this.relatedNews = allNews
          .filter((news) => news.id !== currentId)
          .slice(0, 3);
      },
    });
  }

  formatDate(date: string): string {
    if (!date) return '-';
    return new Date(date).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }

  formatTime(date: string): string {
    if (!date) return '';
    return new Date(date).toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  goBack(): void {
    this.router.navigate(['/news-events']);
  }

  toggleShareMenu(): void {
    this.showShareMenu = !this.showShareMenu;
  }

  copyLink(): void {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      this.linkCopied = true;
      setTimeout(() => {
        this.linkCopied = false;
        this.showShareMenu = false;
      }, 2000);
    });
  }

  shareOnFacebook(): void {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
    this.showShareMenu = false;
  }

  shareOnTwitter(): void {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(this.news?.title || '');
    window.open(
      `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
      '_blank'
    );
    this.showShareMenu = false;
  }

  shareOnLinkedIn(): void {
    const url = encodeURIComponent(window.location.href);
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      '_blank'
    );
    this.showShareMenu = false;
  }

  navigateToNews(id: number): void {
    this.router.navigate(['/news-events', id]);
    this.loadNews(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}






