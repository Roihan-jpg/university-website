// src/app/admin/components/admin-dashboard/admin-dashboard.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProgramService } from '../../../services/programs.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="space-y-6">
      <!-- Page Header -->
      <div>
        <h1 class="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p class="text-gray-600 mt-1">Welcome back! Here's what's happening today.</p>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <!-- Total Programs -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600">Total Programs</p>
              <p class="text-3xl font-bold text-gray-900 mt-2">{{ stats.totalPrograms }}</p>
              <p class="text-sm text-green-600 mt-2">
                <span class="font-medium">+12%</span> from last month
              </p>
            </div>
            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
          </div>
        </div>

        <!-- Total Students -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600">Total Students</p>
              <p class="text-3xl font-bold text-gray-900 mt-2">{{ stats.totalStudents }}</p>
              <p class="text-sm text-green-600 mt-2">
                <span class="font-medium">+8%</span> from last month
              </p>
            </div>
            <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
          </div>
        </div>

        <!-- Partners -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600">Active Partners</p>
              <p class="text-3xl font-bold text-gray-900 mt-2">{{ stats.totalPartners }}</p>
              <p class="text-sm text-blue-600 mt-2">
                <span class="font-medium">+3</span> new this month
              </p>
            </div>
            <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
          </div>
        </div>

        <!-- Avg Employment Rate -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600">Avg Employment</p>
              <p class="text-3xl font-bold text-gray-900 mt-2">{{ stats.avgEmployment }}%</p>
              <p class="text-sm text-green-600 mt-2">
                <span class="font-medium">+2%</span> from last year
              </p>
            </div>
            <div class="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Actions & Recent Activity -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Quick Actions -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 class="text-lg font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div class="space-y-3">
            <button 
              routerLink="/admin/programs"
              class="w-full flex items-center justify-between p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition group"
            >
              <div class="flex items-center space-x-3">
                <div class="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <div class="text-left">
                  <p class="font-semibold text-gray-900">Add New Program</p>
                  <p class="text-sm text-gray-600">Create a new study program</p>
                </div>
              </div>
              <svg class="w-5 h-5 text-gray-400 group-hover:text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <button 
              routerLink="/admin/partners"
              class="w-full flex items-center justify-between p-4 bg-green-50 hover:bg-green-100 rounded-lg transition group"
            >
              <div class="flex items-center space-x-3">
                <div class="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                  <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <div class="text-left">
                  <p class="font-semibold text-gray-900">Add Partner</p>
                  <p class="text-sm text-gray-600">Register new industry partner</p>
                </div>
              </div>
              <svg class="w-5 h-5 text-gray-400 group-hover:text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <button 
              routerLink="/admin/news"
              class="w-full flex items-center justify-between p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition group"
            >
              <div class="flex items-center space-x-3">
                <div class="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                  <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <div class="text-left">
                  <p class="font-semibold text-gray-900">Post News</p>
                  <p class="text-sm text-gray-600">Create news or event</p>
                </div>
              </div>
              <svg class="w-5 h-5 text-gray-400 group-hover:text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Recent Activity -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 class="text-lg font-bold text-gray-900 mb-4">Recent Activity</h2>
          <div class="space-y-4">
            <div class="flex items-start space-x-3">
              <div class="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
              <div class="flex-1">
                <p class="text-sm font-medium text-gray-900">New program added</p>
                <p class="text-xs text-gray-600">Teknologi Informasi D3 has been created</p>
                <p class="text-xs text-gray-400 mt-1">2 hours ago</p>
              </div>
            </div>

            <div class="flex items-start space-x-3">
              <div class="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
              <div class="flex-1">
                <p class="text-sm font-medium text-gray-900">Partner registered</p>
                <p class="text-xs text-gray-600">PT Telkom Indonesia joined</p>
                <p class="text-xs text-gray-400 mt-1">5 hours ago</p>
              </div>
            </div>

            <div class="flex items-start space-x-3">
              <div class="w-2 h-2 bg-purple-600 rounded-full mt-2"></div>
              <div class="flex-1">
                <p class="text-sm font-medium text-gray-900">News published</p>
                <p class="text-xs text-gray-600">Workshop Python event posted</p>
                <p class="text-xs text-gray-400 mt-1">1 day ago</p>
              </div>
            </div>

            <div class="flex items-start space-x-3">
              <div class="w-2 h-2 bg-yellow-600 rounded-full mt-2"></div>
              <div class="flex-1">
                <p class="text-sm font-medium text-gray-900">Program updated</p>
                <p class="text-xs text-gray-600">Akuntansi D3 curriculum modified</p>
                <p class="text-xs text-gray-400 mt-1">2 days ago</p>
              </div>
            </div>

            <div class="flex items-start space-x-3">
              <div class="w-2 h-2 bg-red-600 rounded-full mt-2"></div>
              <div class="flex-1">
                <p class="text-sm font-medium text-gray-900">Career prospect added</p>
                <p class="text-xs text-gray-600">Web Developer added to TI program</p>
                <p class="text-xs text-gray-400 mt-1">3 days ago</p>
              </div>
            </div>
          </div>

          <button class="w-full mt-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-700">
            View all activity →
          </button>
        </div>
      </div>

      <!-- Programs Overview -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-lg font-bold text-gray-900">Programs Overview</h2>
          <button 
            routerLink="/admin/programs"
            class="text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            View all →
          </button>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b border-gray-200">
                <th class="text-left py-3 px-4 text-sm font-semibold text-gray-600">Program</th>
                <th class="text-left py-3 px-4 text-sm font-semibold text-gray-600">Degree</th>
                <th class="text-left py-3 px-4 text-sm font-semibold text-gray-600">Students</th>
                <th class="text-left py-3 px-4 text-sm font-semibold text-gray-600">Rating</th>
                <th class="text-left py-3 px-4 text-sm font-semibold text-gray-600">Employment</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let program of recentPrograms" class="border-b border-gray-100 hover:bg-gray-50">
                <td class="py-3 px-4">
                  <p class="font-medium text-gray-900">{{ program.name }}</p>
                  <p class="text-sm text-gray-600">{{ program.field }}</p>
                </td>
                <td class="py-3 px-4">
                  <span class="px-3 py-1 text-xs font-medium rounded-full"
                        [ngClass]="program.jenjang === 'D3' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'">
                    {{ program.degree }}
                  </span>
                </td>
                <td class="py-3 px-4 text-sm text-gray-900">{{ program.students }}</td>
                <td class="py-3 px-4">
                  <div class="flex items-center">
                    <svg class="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span class="text-sm font-medium text-gray-900">{{ program.rating }}</span>
                  </div>
                </td>
                <td class="py-3 px-4">
                  <span class="text-sm font-medium text-green-600">{{ program.employmentRate }}%</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class AdminDashboardComponent implements OnInit {
  stats = {
    totalPrograms: 0,
    totalStudents: 0,
    totalPartners: 0,
    avgEmployment: 0
  };

  recentPrograms: any[] = [];

  constructor(private programService: ProgramService) {}

  ngOnInit(): void {
    this.loadStats();
    this.loadRecentPrograms();
  }

  loadStats(): void {
    this.programService.programs$.subscribe(programs => {
      this.stats.totalPrograms = programs.length;
      this.stats.totalStudents = programs.reduce((sum, p) => sum + p.students, 0);
      this.stats.totalPartners = programs.reduce((sum, p) => sum + (p.partners?.length || 0), 0);
      this.stats.avgEmployment = Math.round(
        programs.reduce((sum, p) => sum + p.employmentRate, 0) / programs.length
      );
    });
  }

  loadRecentPrograms(): void {
    this.programService.programs$.subscribe(programs => {
      this.recentPrograms = programs.slice(0, 5);
    });
  }
}