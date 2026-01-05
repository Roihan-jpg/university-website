// src/app/admin/components/admin-programs/admin-programs.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import { ProgramService } from '../../../services/programs.service';
import { Program, NewsEvent } from '../../../models/program.model';

@Component({
  selector: 'app-admin-programs',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-gray-900">Programs Management</h1>
          <p class="text-gray-600 mt-1">Manage all university programs</p>
        </div>
        <button
          (click)="openCreateModal()"
          class="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          <span class="font-medium">Add Program</span>
        </button>
      </div>

      <!-- Search & Filters -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div class="md:col-span-2">
            <input
              type="text"
              [(ngModel)]="searchQuery"
              (ngModelChange)="applyFilters()"
              placeholder="Search programs..."
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <select
            [(ngModel)]="filterJenjang"
            (ngModelChange)="applyFilters()"
            class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Jenjang</option>
            <option value="D3">D3</option>
            <option value="D4">D4</option>
          </select>
          <select
            [(ngModel)]="filterField"
            (ngModelChange)="applyFilters()"
            class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Fields</option>
            <option value="Teknologi Informasi">Teknologi Informasi</option>
            <option value="Akuntansi & Keuangan">Akuntansi & Keuangan</option>
            <option value="Teknik & Rekayasa">Teknik & Rekayasa</option>
          </select>
        </div>
      </div>

      <!-- Programs Table -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-gray-50 border-b border-gray-200">
              <tr>
                <th class="text-left py-4 px-6 text-sm font-semibold text-gray-600">Program</th>
                <th class="text-left py-4 px-6 text-sm font-semibold text-gray-600">Degree</th>
                <th class="text-left py-4 px-6 text-sm font-semibold text-gray-600">Students</th>
                <th class="text-left py-4 px-6 text-sm font-semibold text-gray-600">Rating</th>
                <th class="text-left py-4 px-6 text-sm font-semibold text-gray-600">Employment</th>
                <th class="text-right py-4 px-6 text-sm font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100">
              <tr *ngFor="let program of filteredPrograms" class="hover:bg-gray-50">
                <td class="py-4 px-6">
                  <div class="flex items-center space-x-3">
                    <img [src]="program.image" class="w-12 h-12 rounded-lg object-cover" alt="{{ program.name }}" />
                    <div>
                      <p class="font-semibold text-gray-900">{{ program.name }}</p>
                      <p class="text-sm text-gray-600">{{ program.kodeProdi }}</p>
                    </div>
                  </div>
                </td>
                <td class="py-4 px-6">
                  <span
                    class="px-3 py-1 text-xs font-medium rounded-full"
                    [ngClass]="program.jenjang === 'D3' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'"
                  >
                    {{ program.degree }}
                  </span>
                </td>
                <td class="py-4 px-6 text-sm text-gray-900">{{ program.students }}</td>
                <td class="py-4 px-6">
                  <div class="flex items-center">
                    <svg class="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span class="text-sm font-medium text-gray-900">{{ program.rating }}</span>
                  </div>
                </td>
                <td class="py-4 px-6">
                  <span class="text-sm font-medium text-green-600">{{ program.employmentRate }}%</span>
                </td>
                <td class="py-4 px-6">
                  <div class="flex items-center justify-end space-x-2">
                    <button (click)="openEditModal(program)" class="p-2 text-green-600 hover:bg-green-50 rounded-lg transition" title="Edit">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button (click)="confirmDelete(program)" class="p-2 text-red-600 hover:bg-red-50 rounded-lg transition" title="Delete">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div *ngIf="filteredPrograms.length === 0" class="text-center py-12">
          <svg class="mx-auto w-16 h-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p class="text-gray-600">No programs found</p>
        </div>
      </div>

      <!-- Create/Edit Modal -->
      <div *ngIf="showModal" class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
          <div class="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 class="text-2xl font-bold text-gray-900">
              {{ isEditMode ? 'Edit Program' : 'Add New Program' }}
            </h2>
            <button (click)="closeModal()" class="p-2 hover:bg-gray-100 rounded-lg transition">
              <svg class="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form (ngSubmit)="saveProgram()" class="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
            <div class="space-y-4">
              <!-- Basic Info -->
              <div class="grid grid-cols-2 gap-4">
                <div class="col-span-2">
                  <label class="block text-sm font-medium text-gray-700 mb-2">Program Name *</label>
                  <input type="text" [(ngModel)]="formData.name" name="name" required
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Teknologi Informasi" />
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Kode Prodi *</label>
                  <input type="text" [(ngModel)]="formData.kodeProdi" name="kodeProdi" required
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., TI-D3" />
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Jenjang *</label>
                  <select [(ngModel)]="formData.jenjang" name="jenjang" required
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="D3">D3</option>
                    <option value="D4">D4</option>
                  </select>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Degree *</label>
                  <input type="text" [(ngModel)]="formData.degree" name="degree" required
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Diploma 3 (D3)" />
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Duration *</label>
                  <input type="text" [(ngModel)]="formData.duration" name="duration" required
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 3 Tahun" />
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Credits *</label>
                  <input type="number" [(ngModel)]="formData.credits" name="credits" required
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 144" />
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Tuition *</label>
                  <input type="text" [(ngModel)]="formData.tuition" name="tuition" required
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Rp 3.500.000/semester" />
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Field *</label>
                  <select [(ngModel)]="formData.field" name="field" required
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="Teknologi Informasi">Teknologi Informasi</option>
                    <option value="Akuntansi & Keuangan">Akuntansi & Keuangan</option>
                    <option value="Teknik & Rekayasa">Teknik & Rekayasa</option>
                  </select>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Jurusan</label>
                  <input type="text" [(ngModel)]="formData.jurusan" name="jurusan"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Jurusan Teknologi Informasi" />
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Akreditasi</label>
                  <select [(ngModel)]="formData.akreditasi" name="akreditasi"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="A">A</option>
                    <option value="B">B</option>
                    <option value="C">C</option>
                  </select>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Students *</label>
                  <input type="number" [(ngModel)]="formData.students" name="students" required
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 312" />
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Rating (0-5) *</label>
                  <input type="number" step="0.1" min="0" max="5" [(ngModel)]="formData.rating" name="rating" required
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 4.8" />
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Employment Rate (%) *</label>
                  <input type="number" min="0" max="100" [(ngModel)]="formData.employmentRate" name="employmentRate" required
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 96" />
                </div>

                <div class="col-span-2">
                  <label class="block text-sm font-medium text-gray-700 mb-2">Image URL</label>
                  <input type="url" [(ngModel)]="formData.image" name="image"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="https://example.com/image.jpg" />
                </div>

                <div class="col-span-2">
                  <label class="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                  <textarea [(ngModel)]="formData.description" name="description" required rows="3"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Short description..."></textarea>
                </div>

                <div class="col-span-2">
                  <label class="block text-sm font-medium text-gray-700 mb-2">Full Description</label>
                  <textarea [(ngModel)]="formData.fullDescription" name="fullDescription" rows="5"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Detailed full description..."></textarea>
                </div>
              </div>

              <!-- News & Events Section -->
              <div class="border-t border-gray-200 pt-6 mt-6">
                <h3 class="text-lg font-semibold text-gray-900 mb-4">Berita & Event</h3>
                <div class="space-y-4">
                  <div *ngFor="let news of formData.news; let i = index" class="p-4 border border-gray-200 rounded-lg bg-gray-50">
                    <div class="flex items-center justify-between mb-3">
                      <h4 class="font-medium text-gray-900">{{ news.category === 'event' ? 'Event' : 'Berita' }} #{{ i + 1 }}</h4>
                      <button type="button" (click)="removeNews(i)" class="p-1 text-red-600 hover:bg-red-100 rounded transition">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                    <div class="grid grid-cols-1 gap-3">
                      <div>
                        <label class="block text-xs font-medium text-gray-600 mb-1">Kategori *</label>
                        <select [(ngModel)]="news.category" [name]="'news-category-' + i" required
                          class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                          <option value="news">📰 News (Berita)</option>
                          <option value="event">📅 Event (Acara)</option>
                        </select>
                      </div>
                      
                      <div>
                        <label class="block text-xs font-medium text-gray-600 mb-1">Judul *</label>
                        <input type="text" [(ngModel)]="news.title" [name]="'news-title-' + i" required
                          placeholder="Judul berita/event..."
                          class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                      </div>
                      
                      <div>
                        <label class="block text-xs font-medium text-gray-600 mb-1">Tanggal *</label>
                        <input type="date" [(ngModel)]="news.date" [name]="'news-date-' + i" required
                          class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                      </div>
                      
                      <div>
                        <label class="block text-xs font-medium text-gray-600 mb-1">Deskripsi Singkat *</label>
                        <textarea [(ngModel)]="news.shortDescription" [name]="'news-desc-' + i" rows="2" required
                          placeholder="Deskripsi singkat untuk card preview..."
                          class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"></textarea>
                      </div>
                      
                      <div>
                        <label class="block text-xs font-medium text-gray-600 mb-1">URL Gambar</label>
                        <input type="url" [(ngModel)]="news.image" [name]="'news-image-' + i"
                          placeholder="https://example.com/image.jpg"
                          class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                      </div>
                      
                      <div>
                        <label class="block text-xs font-medium text-gray-600 mb-1">Konten Lengkap (Opsional)</label>
                        <textarea [(ngModel)]="news.content" [name]="'news-content-' + i" rows="3"
                          placeholder="Konten lengkap berita/event (opsional)..."
                          class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"></textarea>
                      </div>
                      
                      <div>
                        <label class="block text-xs font-medium text-gray-600 mb-1">Author (Opsional)</label>
                        <input type="text" [(ngModel)]="news.author" [name]="'news-author-' + i"
                          placeholder="Nama penulis/pembuat berita"
                          class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                      </div>
                      
                      <div class="flex items-center">
                        <input type="checkbox" [(ngModel)]="news.isPublished" [name]="'news-published-' + i" id="published-{{i}}"
                          class="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                        <label for="published-{{i}}" class="ml-2 text-sm text-gray-700 cursor-pointer">
                          ✅ Publish (Tampilkan di website)
                        </label>
                      </div>
                    </div>
                  </div>
                  
                  <button type="button" (click)="addNews()"
                    class="w-full px-4 py-3 border-2 border-dashed border-gray-300 text-gray-600 rounded-lg hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition font-medium">
                    + Tambah Berita/Event
                  </button>
                </div>
              </div>
            </div>

            <!-- Modal Footer -->
            <div class="flex items-center justify-end space-x-3 mt-6 pt-6 border-t border-gray-200">
              <button type="button" (click)="closeModal()"
                class="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition">
                Cancel
              </button>
              <button type="submit" [disabled]="isSaving"
                class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed">
                <span *ngIf="!isSaving">{{ isEditMode ? '💾 Update' : '✨ Create' }} Program</span>
                <span *ngIf="isSaving">⏳ Saving...</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Delete Confirmation Modal -->
      <div *ngIf="showDeleteConfirm" class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
          <div class="text-center">
            <div class="mx-auto w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <svg class="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Delete Program?</h3>
            <p class="text-gray-600 mb-6">
              Are you sure you want to delete <strong>{{ programToDelete?.name }}</strong>? This action cannot be undone.
            </p>
            <div class="flex items-center justify-center space-x-3">
              <button (click)="showDeleteConfirm = false"
                class="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition">
                Cancel
              </button>
              <button (click)="deleteProgram()" [disabled]="isDeleting"
                class="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition disabled:opacity-50">
                {{ isDeleting ? 'Deleting...' : 'Delete' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [],
})
export class AdminProgramsComponent implements OnInit, OnDestroy {
  programs: Program[] = [];
  filteredPrograms: Program[] = [];

  searchQuery = '';
  filterJenjang = 'all';
  filterField = 'all';

  showModal = false;
  isEditMode = false;
  showDeleteConfirm = false;
  isSaving = false;
  isDeleting = false;
  programToDelete: Program | null = null;

  formData: any = this.getEmptyForm();

  private destroy$ = new Subject<void>();

  constructor(private programService: ProgramService) {}

  ngOnInit(): void {
    this.loadPrograms();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadPrograms(): void {
    this.programService.programs$
      .pipe(takeUntil(this.destroy$))
      .subscribe((programs) => {
        this.programs = programs;
        this.applyFilters();
      });
  }

  applyFilters(): void {
    let filtered = [...this.programs];

    if (this.searchQuery) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(this.searchQuery.toLowerCase())
      );
    }

    if (this.filterJenjang !== 'all') {
      filtered = filtered.filter((p) => p.jenjang === this.filterJenjang);
    }

    if (this.filterField !== 'all') {
      filtered = filtered.filter((p) => p.field === this.filterField);
    }

    this.filteredPrograms = filtered;
  }

  openCreateModal(): void {
    this.isEditMode = false;
    this.formData = this.getEmptyForm();
    this.showModal = true;
  }

  openEditModal(program: Program): void {
    this.isEditMode = true;
    this.formData = JSON.parse(JSON.stringify(program)); // Deep clone
    
    // Initialize arrays if they don't exist
    this.formData.misi = this.formData.misi || [];
    this.formData.tujuan = this.formData.tujuan || [];
    this.formData.highlights = this.formData.highlights || [];
    this.formData.careers = this.formData.careers || [];
    this.formData.careerProspects = this.formData.careerProspects || [];
    this.formData.partners = this.formData.partners || [];
    this.formData.activities = this.formData.activities || [];
    this.formData.news = this.formData.news || [];
    
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.formData = this.getEmptyForm();
  }

  saveProgram(): void {
    this.isSaving = true;
    
    // Clean and validate data before sending
    const dataToSend = this.prepareDataForBackend(this.formData);
    
    console.log('💾 Sending data to backend:', dataToSend);

    const operation = this.isEditMode
      ? this.programService.updateProgram(dataToSend.id, dataToSend)
      : this.programService.createProgram(dataToSend);

    operation.pipe(takeUntil(this.destroy$)).subscribe({
      next: (response) => {
        console.log('✅ Success:', response);
        this.isSaving = false;
        this.closeModal();
        alert(`Program ${this.isEditMode ? 'updated' : 'created'} successfully!`);
      },
      error: (err) => {
        console.error('❌ Error:', err);
        console.error('Error details:', err.error);
        this.isSaving = false;
        alert(`Failed: ${err.error?.message || err.message || 'Unknown error'}`);
      },
    });
  }

  // CRITICAL: Prepare data untuk backend dengan validasi lengkap
  private prepareDataForBackend(data: any): any {
    const cleaned = { ...data };

    // Clean news/events - pastikan semua field required ada
    if (cleaned.news && Array.isArray(cleaned.news)) {
      cleaned.news = cleaned.news
        .filter((n: NewsEvent) => n.title && n.date && n.shortDescription) // Filter yang invalid
        .map((news: NewsEvent) => ({
          id: news.id || undefined, // Jangan kirim null id
          title: news.title.trim(),
          date: news.date,
          shortDescription: news.shortDescription.trim(),
          image: news.image || '',
          category: news.category || 'news',
          isPublished: news.isPublished === true,
          author: news.author || null,
          content: news.content || null,
          views: news.views || 0
        }));
    }

    // Clean career prospects
    if (cleaned.careerProspects && Array.isArray(cleaned.careerProspects)) {
      cleaned.careerProspects = cleaned.careerProspects
        .filter((cp: any) => cp.title && cp.description)
        .map((cp: any) => ({
          id: cp.id || undefined,
          title: cp.title.trim(),
          description: cp.description.trim(),
          image: cp.image || ''
        }));
    }

    // Clean partners
    if (cleaned.partners && Array.isArray(cleaned.partners)) {
      cleaned.partners = cleaned.partners
        .filter((p: any) => p.name)
        .map((p: any) => ({
          id: p.id || undefined,
          name: p.name.trim(),
          industry: p.industry || '',
          jobTypes: p.jobTypes || '',
          description: p.description || ''
        }));
    }

    // Clean activities
    if (cleaned.activities && Array.isArray(cleaned.activities)) {
      cleaned.activities = cleaned.activities
        .filter((a: any) => a.title)
        .map((a: any) => ({
          id: a.id || undefined,
          title: a.title.trim(),
          description: a.description || '',
          image: a.image || ''
        }));
    }

    // Remove empty arrays
    if (cleaned.news && cleaned.news.length === 0) delete cleaned.news;
    if (cleaned.careerProspects && cleaned.careerProspects.length === 0) delete cleaned.careerProspects;
    if (cleaned.partners && cleaned.partners.length === 0) delete cleaned.partners;
    if (cleaned.activities && cleaned.activities.length === 0) delete cleaned.activities;

    return cleaned;
  }

  confirmDelete(program: Program): void {
    this.programToDelete = program;
    this.showDeleteConfirm = true;
  }

  deleteProgram(): void {
    if (this.programToDelete) {
      this.isDeleting = true;
      this.programService
        .deleteProgram(this.programToDelete.id)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => {
            this.isDeleting = false;
            this.showDeleteConfirm = false;
            this.programToDelete = null;
            alert('Program deleted successfully!');
          },
          error: (err) => {
            console.error('Error deleting program:', err);
            this.isDeleting = false;
            alert('Failed to delete program');
          },
        });
    }
  }

  // Helper: Add new news
  addNews(): void {
    if (!this.formData.news) {
      this.formData.news = [];
    }
    this.formData.news.push({
      title: '',
      date: new Date().toISOString().split('T')[0], // Today's date
      shortDescription: '',
      image: '',
      category: 'news',
      isPublished: false,
      author: '',
      content: '',
      views: 0
    });
  }

  // Helper: Remove news
  removeNews(index: number): void {
    if (this.formData.news && confirm('Delete this news/event?')) {
      this.formData.news.splice(index, 1);
    }
  }

  // Helper: Get empty form structure
  getEmptyForm(): any {
    return {
      name: '',
      kodeProdi: '',
      degree: 'Diploma 3 (D3)',
      jenjang: 'D3',
      duration: '3 Tahun',
      credits: 144,
      tuition: '',
      description: '',
      fullDescription: '',
      image: '',
      field: 'Teknologi Informasi',
      jurusan: '',
      akreditasi: 'A',
      rating: 4.5,
      students: 0,
      employmentRate: 90,
      visi: '',
      misi: [],
      tujuan: [],
      profilLulusan: '',
      highlights: [],
      careers: [],
      careerProspects: [],
      partners: [],
      activities: [],
      news: [], // Empty array for news
    };
  }
}