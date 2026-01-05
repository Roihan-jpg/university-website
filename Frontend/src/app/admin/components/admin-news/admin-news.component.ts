// src/app/admin/components/admin-news/admin-news.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NewsEventsService } from '../../../services/news-events.service';
import { NewsEvent } from '../../../models/news-events.model';

@Component({
  selector: 'app-admin-news',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-news.component.html',
  styleUrls: ['./admin-news.component.css']
})
export class AdminNewsComponent implements OnInit {
  newsEvents: NewsEvent[] = [];
  filteredNewsEvents: NewsEvent[] = [];
  
  // Form state
  showForm = false;
  isEditMode = false;
  currentItem: NewsEvent = this.getEmptyItem();
  
  // Filter
  filterCategory: 'all' | 'news' | 'event' = 'all';
  searchTerm = '';

  // Program ID untuk create news
  selectedProgramId: number = 1; // Default, nanti bisa pakai dropdown

  constructor(private newsEventsService: NewsEventsService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.newsEventsService.getAll().subscribe({
      next: (data: NewsEvent[]) => {
        this.newsEvents = data;
        this.applyFilters();
      },
      error: (error: unknown) => {
        console.error('Error loading data:', error);
      }
    });
  }

  applyFilters(): void {
    let filtered = [...this.newsEvents];
    
    if (this.filterCategory !== 'all') {
      filtered = filtered.filter(item => item.category === this.filterCategory);
    }
    
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(item => 
        item.title.toLowerCase().includes(term) ||
        (item.shortDescription && item.shortDescription.toLowerCase().includes(term))
      );
    }
    
    this.filteredNewsEvents = filtered;
  }

  onFilterChange(): void {
    this.applyFilters();
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  // CRUD Operations
  openAddForm(): void {
    this.showForm = true;
    this.isEditMode = false;
    this.currentItem = this.getEmptyItem();
  }

  openEditForm(item: NewsEvent): void {
    this.showForm = true;
    this.isEditMode = true;
    this.currentItem = { ...item };
  }

  closeForm(): void {
    this.showForm = false;
    this.currentItem = this.getEmptyItem();
  }

  saveItem(): void {
    if (this.validateForm()) {
      // FIXED: Set description dari shortDescription jika kosong
      if (!this.currentItem.description && this.currentItem.shortDescription) {
        this.currentItem.description = this.currentItem.shortDescription;
      }
      
      // Jika description masih kosong, set default value
      if (!this.currentItem.description) {
        this.currentItem.description = this.currentItem.title || 'No description';
      }

      if (this.isEditMode) {
        // UPDATE existing news
        this.newsEventsService.update(this.currentItem.id, this.currentItem).subscribe({
          next: (response: NewsEvent) => {
            console.log('Update berhasil:', response);
            alert('Berhasil mengupdate news!');
            this.closeForm();
            this.loadData();
          },
          error: (error: unknown) => {
            console.error('Error updating news:', error);
            alert('Gagal mengupdate news! Cek console.');
          }
        });
      } else {
        // CREATE new news
        this.currentItem.createdAt = new Date().toISOString();
        this.newsEventsService.add(this.currentItem, this.selectedProgramId).subscribe({
          next: (response: NewsEvent) => {
            console.log('Add berhasil:', response);
            alert('Berhasil menambah news!');
            this.closeForm();
            this.loadData();
          },
          error: (error: unknown) => {
            console.error('Error adding news:', error);
            alert('Gagal menambah news! Cek console.');
          }
        });
      }
    }
  }

  deleteItem(id: number): void {
    if (confirm('Apakah Anda yakin ingin menghapus item ini?')) {
      this.newsEventsService.delete(id).subscribe({
        next: () => {
          console.log('Delete berhasil');
          alert('Berhasil menghapus news!');
          this.loadData();
        },
        error: (error: unknown) => {
          console.error('Error deleting news:', error);
          alert('Gagal menghapus news! Cek console.');
        }
      });
    }
  }

  togglePublish(item: NewsEvent): void {
    const updated = { ...item, isPublished: !item.isPublished };
    this.newsEventsService.update(item.id, updated).subscribe({
      next: () => {
        console.log('Toggle publish berhasil');
        this.loadData();
      },
      error: (error: unknown) => {
        console.error('Error toggling publish:', error);
        alert('Gagal mengubah status publish!');
      }
    });
  }

  // Helper methods
  validateForm(): boolean {
    if (!this.currentItem.title || !this.currentItem.category || !this.currentItem.date) {
      alert('Judul, Kategori, dan Tanggal wajib diisi!');
      return false;
    }
    if (!this.currentItem.shortDescription) {
      alert('Deskripsi singkat wajib diisi!');
      return false;
    }
    return true;
  }

  getEmptyItem(): NewsEvent {
    return {
      id: 0,
      title: '',
      category: 'news',
      date: new Date().toISOString().split('T')[0],
      shortDescription: '',
      content: '',
      description: '', // FIXED: Tambahkan field description
      image: '',
      author: '',
      isPublished: false,
      views: 0,
      createdAt: new Date().toISOString()
    };
  }

  formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    return date.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  }

  getCategoryBadgeClass(category: string): string {
    return category === 'news' ? 'badge-news' : 'badge-event';
  }

  getCategoryLabel(category: string): string {
    return category === 'news' ? 'News' : 'Event';
  }
}
