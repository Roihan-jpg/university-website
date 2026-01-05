// ============================================
// 2. Admin Partners Component
// src/app/admin/components/admin-partners/admin-partners.component.ts
// ============================================
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-partners',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6">
      <div>
        <h1 class="text-3xl font-bold text-gray-900">Partners Management</h1>
        <p class="text-gray-600 mt-1">Manage industry and institutional partners</p>
      </div>
      
      <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
        <svg class="mx-auto w-16 h-16 text-green-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        <h3 class="text-xl font-semibold text-gray-900 mb-2">Partners CRUD</h3>
        <p class="text-gray-600">Full CRUD interface will be implemented here</p>
        <p class="text-sm text-gray-500 mt-4">Manage partner companies with name, industry, job types, and description</p>
      </div>
    </div>
  `
})
export class AdminPartnersComponent {}