// src/app/services/auth.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Student } from '../models/student.model';

// Interface untuk Admin User
export interface AdminUser {
  username: string;
  email?: string;
  role: 'admin';
  loginTime: Date;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Admin Authentication State
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  private currentAdminSubject = new BehaviorSubject<AdminUser | null>(null);
  public currentAdmin$ = this.currentAdminSubject.asObservable();

  // Student Observable (untuk backward compatibility dengan student-portal component)
  private currentStudentSubject = new BehaviorSubject<Student | null>(null);
  public currentStudent$ = this.currentStudentSubject.asObservable();

  // Storage keys
  private readonly ADMIN_TOKEN_KEY = 'admin_auth_token';
  private readonly ADMIN_USER_KEY = 'admin_user_data';

  constructor() {
    // Check for existing admin session on service initialization
    this.checkExistingSession();
  }

  // ============================================
  // ADMIN AUTHENTICATION METHODS
  // ============================================

  /**
   * Admin login - method utama untuk login admin
   * @param username - Username admin
   * @param password - Password admin
   * @returns boolean - true jika login berhasil
   */
  login(username: string, password: string): boolean {
    // Mock authentication - ganti dengan API call di production
    // Demo credentials: admin / admin123
    if (username === 'admin' && password === 'admin123') {
      const adminUser: AdminUser = {
        username: username,
        email: 'admin@university.edu',
        role: 'admin',
        loginTime: new Date()
      };

      this.isAuthenticatedSubject.next(true);
      this.currentAdminSubject.next(adminUser);
      
      // Simpan ke localStorage untuk persistence
      localStorage.setItem(this.ADMIN_TOKEN_KEY, this.generateToken());
      localStorage.setItem(this.ADMIN_USER_KEY, JSON.stringify(adminUser));
      
      return true;
    }
    return false;
  }

  /**
   * Admin logout
   */
  logout(): void {
    this.isAuthenticatedSubject.next(false);
    this.currentAdminSubject.next(null);
    this.currentStudentSubject.next(null);
    localStorage.removeItem(this.ADMIN_TOKEN_KEY);
    localStorage.removeItem(this.ADMIN_USER_KEY);
  }

  /**
   * Check if admin is authenticated
   * @returns boolean
   */
  isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value;
  }

  /**
   * Check if user is logged in (alias for isAuthenticated for compatibility)
   * @returns boolean
   */
  isLoggedIn(): boolean {
    return this.isAuthenticatedSubject.value;
  }

  /**
   * Get admin username
   * @returns string - Username atau 'Admin' sebagai default
   */
  getUsername(): string {
    const admin = this.currentAdminSubject.value;
    return admin ? admin.username : 'Admin';
  }

  /**
   * Get current admin user object
   * @returns AdminUser | null
   */
  getCurrentAdmin(): AdminUser | null {
    return this.currentAdminSubject.value;
  }

  /**
   * Get current student (untuk backward compatibility)
   * @returns Student | null
   */
  getCurrentStudent(): Student | null {
    return this.currentStudentSubject.value;
  }

  /**
   * Get admin token
   * @returns string | null
   */
  getToken(): string | null {
    return localStorage.getItem(this.ADMIN_TOKEN_KEY);
  }

  // ============================================
  // HELPER METHODS
  // ============================================

  /**
   * Check for existing authentication session
   * Dipanggil saat service diinisialisasi
   */
  private checkExistingSession(): void {
    const adminToken = localStorage.getItem(this.ADMIN_TOKEN_KEY);
    const adminUserData = localStorage.getItem(this.ADMIN_USER_KEY);
    
    if (adminToken && adminUserData) {
      try {
        const adminUser: AdminUser = JSON.parse(adminUserData);
        
        // Validasi token (opsional - bisa ditambahkan validasi expiry)
        if (this.isTokenValid(adminToken)) {
          this.isAuthenticatedSubject.next(true);
          this.currentAdminSubject.next(adminUser);
        } else {
          // Token expired atau tidak valid
          this.logout();
        }
      } catch (error) {
        console.error('Error parsing admin user data:', error);
        this.logout();
      }
    }
  }

  /**
   * Generate mock token
   * Di production, token ini akan datang dari backend
   */
  private generateToken(): string {
    return 'admin_token_' + Math.random().toString(36).substring(2) + Date.now();
  }

  /**
   * Validate token
   * Di production, bisa ditambahkan validasi expiry time
   */
  private isTokenValid(token: string): boolean {
    // Mock validation - selalu return true
    // Di production, tambahkan logic untuk check token expiry
    if (!token) {
      return false;
    }
    return token.startsWith('admin_token_');
  }

  // ============================================
  // ADDITIONAL UTILITY METHODS (Optional)
  // ============================================

  /**
   * Update admin profile
   * @param updates - Partial admin data untuk update
   */
  updateAdminProfile(updates: Partial<AdminUser>): void {
    const currentAdmin = this.currentAdminSubject.value;
    if (currentAdmin) {
      const updatedAdmin = { ...currentAdmin, ...updates };
      this.currentAdminSubject.next(updatedAdmin);
      localStorage.setItem(this.ADMIN_USER_KEY, JSON.stringify(updatedAdmin));
    }
  }

  /**
   * Check if session is still active
   * Bisa digunakan untuk auto-logout setelah periode inaktif
   */
  isSessionActive(): boolean {
    const admin = this.currentAdminSubject.value;
    if (!admin || !admin.loginTime) {
      return false;
    }

    // Contoh: session valid selama 8 jam
    const sessionDuration = 8 * 60 * 60 * 1000; // 8 hours in milliseconds
    const now = new Date().getTime();
    const loginTime = new Date(admin.loginTime).getTime();
    
    return (now - loginTime) < sessionDuration;
  }

  /**
   * Clear all authentication data
   */
  clearAllData(): void {
    this.logout();
  }
}