import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Program } from '../models/program.model';

@Injectable({
  providedIn: 'root',
})
export class ProgramService {
  private apiUrl = 'http://localhost:8080/api/programs';
  
  private programsSubject = new BehaviorSubject<Program[]>([]);
  public programs$ = this.programsSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadPrograms();
  }

  // Load programs dari backend
  private loadPrograms(): void {
    this.http.get<Program[]>(this.apiUrl).subscribe({
      next: (programs) => this.programsSubject.next(programs),
      error: (error) => console.error('Error loading programs:', error)
    });
  }

  // Get all programs
  getPrograms(): Observable<Program[]> {
    return this.programs$;
  }

  // Get program by ID
  getProgramById(id: number): Observable<Program> {
    return this.http.get<Program>(`${this.apiUrl}/${id}`);
  }

  // Search programs
  searchPrograms(query: string, degree: string, field: string): Observable<Program[]> {
    let url = `${this.apiUrl}/filter?keyword=${query}`;
    if (degree !== 'all') url += `&jenjang=${degree}`;
    if (field !== 'all') url += `&field=${field}`;
    return this.http.get<Program[]>(url);
  }

  // Get by jurusan
  getProgramsByJurusan(jurusan: string): Observable<Program[]> {
    if (jurusan === 'all') return this.getPrograms();
    return this.http.get<Program[]>(`${this.apiUrl}/jurusan/${jurusan}`);
  }

  // Get by jenjang
  getProgramsByJenjang(jenjang: string): Observable<Program[]> {
    if (jenjang === 'all') return this.getPrograms();
    return this.http.get<Program[]>(`${this.apiUrl}/jenjang/${jenjang}`);
  }

  // Create program (untuk admin nanti)
  createProgram(program: Program): Observable<Program> {
    return this.http.post<Program>(this.apiUrl, program).pipe(
      tap(() => this.loadPrograms())
    );
  }

  // Update program (untuk admin nanti)
  updateProgram(id: number, program: Program): Observable<Program> {
    return this.http.put<Program>(`${this.apiUrl}/${id}`, program).pipe(
      tap(() => this.loadPrograms())
    );
  }

  // Delete program (untuk admin nanti)
  deleteProgram(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => this.loadPrograms())
    );
  }

  // Helper methods
  getJurusanList(): string[] {
    const programs = this.programsSubject.value;
    const jurusanList = programs
      .map((p) => p.jurusan)
      .filter((f): f is string => f !== undefined && f !== null && f !== '');
    return [...new Set(jurusanList)];
  }

  getJenjangList(): Array<'D3' | 'D4'> {
    const programs = this.programsSubject.value;
    const jenjangList = programs
      .map((p) => p.jenjang)
      .filter((j): j is 'D3' | 'D4' => j === 'D3' || j === 'D4');
    return [...new Set(jenjangList)];
  }
}