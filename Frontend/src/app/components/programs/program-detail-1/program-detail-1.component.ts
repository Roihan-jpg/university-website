// src/app/components/programs/program-detail-1/program-detail-1.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import {
  LucideAngularModule,
  ArrowRight,
  CheckCircle,
  Download,
  Award,
  Users,
  Star,
} from 'lucide-angular';
import { ProgramService } from '../../../services/programs.service';
import { Program } from '../../../models/program.model';

@Component({
  selector: 'app-program-detail-1',
  standalone: true,
  imports: [CommonModule, RouterModule, LucideAngularModule],
  templateUrl: './program-detail-1.component.html',
  styleUrls: ['./program-detail-1.component.css'],
})
export class ProgramDetail1Component implements OnInit, OnDestroy {
  // Icons
  readonly ArrowRight = ArrowRight;
  readonly CheckCircle = CheckCircle;
  readonly Download = Download;
  readonly Award = Award;
  readonly Users = Users;
  readonly Star = Star;

  // Data
  program: Program | null = null;
  loading = true;

  // Cleanup
  private destroy$ = new Subject<void>();

  constructor(
    private programService: ProgramService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Get program ID from route (default to 1 for this component)
    this.route.params
      .pipe(takeUntil(this.destroy$))
      .subscribe((params: any) => {
        const id = params['id'] ? parseInt(params['id'], 10) : 1;
        this.loadProgram(id);
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadProgram(id: number): void {
    this.loading = true;
    this.programService
      .getProgramById(id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (program) => {
          this.program = program;
          this.loading = false;
        },
        error: (error) => {
          console.error('Program not found:', error);
          this.program = null;
          this.loading = false;
        },
      });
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
}
