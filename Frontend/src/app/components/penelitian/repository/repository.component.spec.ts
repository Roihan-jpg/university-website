import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RepositoryComponent } from './repository.component';

describe('RepositoryComponent', () => {
  let component: RepositoryComponent;
  let fixture: ComponentFixture<RepositoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RepositoryComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RepositoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have collections data', () => {
    expect(component.collections.length).toBe(6);
  });

  it('should have stats data', () => {
    expect(component.stats.length).toBe(4);
  });

  it('should have recent documents', () => {
    expect(component.recentDocuments.length).toBeGreaterThan(0);
  });

  it('should have categories filter', () => {
    expect(component.categories.length).toBeGreaterThan(0);
    expect(component.categories).toContain('Semua');
  });

  it('should set active category', () => {
    component.setCategory('Skripsi');
    expect(component.activeCategory).toBe('Skripsi');
  });

  it('should filter documents by category', () => {
    component.setCategory('Skripsi');
    const filtered = component.getFilteredDocuments();
    filtered.forEach(doc => {
      expect(doc.kategori).toBe('Skripsi');
    });
  });

  it('should show all documents when category is "Semua"', () => {
    component.setCategory('Semua');
    const filtered = component.getFilteredDocuments();
    expect(filtered.length).toBe(component.recentDocuments.length);
  });

  it('should format downloads correctly', () => {
    expect(component.formatDownloads(500)).toBe('500');
    expect(component.formatDownloads(1500)).toBe('1.5K');
    expect(component.formatDownloads(2000)).toBe('2.0K');
  });

  it('should have correct collection categories', () => {
    const categories = [...new Set(component.collections.map(c => c.kategori))];
    expect(categories).toContain('Mahasiswa');
    expect(categories).toContain('Dosen');
  });

  it('should have document counts in collections', () => {
    component.collections.forEach(collection => {
      expect(collection.count).toContain('+');
    });
  });
});
