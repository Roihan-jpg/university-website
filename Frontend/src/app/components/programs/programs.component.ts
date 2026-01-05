// src/app/components/programs/programs.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import {
  LucideAngularModule,
  Search,
  BookOpen,
  Clock,
  Users,
  Star,
  ArrowRight,
  CheckCircle,
  Download,
  Award,
} from 'lucide-angular';
import { ProgramService } from '../../services/programs.service';
import { Program } from '../../models/program.model';

@Component({
  selector: 'app-programs',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, LucideAngularModule],
  templateUrl: './programs.component.html',
  styleUrls: ['./programs.component.css'],
})
export class ProgramsComponent implements OnInit, OnDestroy {
  // Icons
  readonly Search = Search;
  readonly BookOpen = BookOpen;
  readonly Clock = Clock;
  readonly Users = Users;
  readonly Star = Star;
  readonly ArrowRight = ArrowRight;
  readonly CheckCircle = CheckCircle;
  readonly Download = Download;
  readonly Award = Award;

  // Data
  allPrograms: Program[] = [];
  filteredPrograms: Program[] = [];
  selectedProgram: Program | null = null;

  // Filters
  searchQuery = '';
  filterDegree = 'all';
  filterField = 'all';
  filterJurusan = 'all';
  filterJenjang = 'all';

  // Loading state
  loading = true;

  // Cleanup
  private destroy$ = new Subject<void>();

  constructor(
    private programService: ProgramService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // ✅ UBAH: Subscribe ke programs$ observable dari service
    this.programService.programs$.pipe(takeUntil(this.destroy$)).subscribe({
      next: (programs: Program[]) => {
        this.allPrograms = programs;
        this.applyFilters();
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading programs:', error);
        this.loading = false;
      },
    });

    // Check for program ID in route
    this.route.params
      .pipe(takeUntil(this.destroy$))
      .subscribe((params: any) => {
        if (params['id']) {
          const id = parseInt(params['id'], 10);
          // ✅ UBAH: Gunakan Observable untuk getProgramById
          this.programService
            .getProgramById(id)
            .pipe(takeUntil(this.destroy$))
            .subscribe({
              next: (program) => {
                this.selectedProgram = program;
              },
              error: (error) => {
                console.error('Program not found:', error);
                this.selectedProgram = null;
              },
            });
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  applyFilters(): void {
    // ✅ UBAH: Gunakan Observable untuk searchPrograms
    this.programService
      .searchPrograms(this.searchQuery, this.filterDegree, this.filterField)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (filtered) => {
          // Apply additional filters
          let result = filtered;

          if (this.filterJurusan !== 'all') {
            result = result.filter(
              (program: Program) => program.jurusan === this.filterJurusan
            );
          }

          if (this.filterJenjang !== 'all') {
            result = result.filter(
              (program: Program) => program.jenjang === this.filterJenjang
            );
          }

          this.filteredPrograms = result;
        },
        error: (error) => {
          console.error('Error filtering programs:', error);
        },
      });
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  onDegreeChange(): void {
    this.applyFilters();
  }

  onFieldChange(): void {
    this.applyFilters();
  }

  onFakultasChange(): void {
    this.applyFilters();
  }

  onJenjangChange(): void {
    this.applyFilters();
  }

  selectProgram(program: Program): void {
    this.selectedProgram = program;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  backToList(): void {
    this.selectedProgram = null;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  downloadBrochure(): void {
    alert('Downloading brochure...');
  }

  contactAdvisor(): void {
    alert('Opening contact form...');
  }

  startApplication(): void {
    alert('Redirecting to application...');
  }

  // Helper methods untuk template
  getAccreditationBadge(akreditasi: string): string {
    switch (akreditasi) {
      case 'A':
        return 'bg-green-100 text-green-800';
      case 'B':
        return 'bg-blue-100 text-blue-800';
      case 'C':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }

  getJenjangColor(jenjang: string): string {
    switch (jenjang) {
      case 'D3':
        return 'border-blue-500 text-blue-600 bg-blue-50';
      case 'D4':
        return 'border-green-500 text-green-600 bg-green-50';
      default:
        return 'border-gray-500 text-gray-600 bg-gray-50';
    }
  }

  getDisplayText(): string {
    return 'Teks dengan karakter }';
  }
}
