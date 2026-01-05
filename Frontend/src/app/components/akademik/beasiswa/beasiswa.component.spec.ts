import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BeasiswaComponent } from './beasiswa.component';

describe('BeasiswaComponent', () => {
  let component: BeasiswaComponent;
  let fixture: ComponentFixture<BeasiswaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BeasiswaComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(BeasiswaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have beasiswa list data', () => {
    expect(component.beasiswaList.length).toBeGreaterThan(0);
  });

  it('should have featured beasiswa', () => {
    const featured = component.beasiswaList.filter(b => b.featured);
    expect(featured.length).toBeGreaterThan(0);
  });

  it('should have alur pendaftaran data', () => {
    expect(component.alurPendaftaran.length).toBe(6);
  });

  it('should have dokumen list data', () => {
    expect(component.dokumenList.length).toBeGreaterThan(0);
  });

  it('should have correct beasiswa categories', () => {
    const categories = [...new Set(component.beasiswaList.map(b => b.kategori))];
    expect(categories).toContain('Pemerintah');
    expect(categories).toContain('Internal');
    expect(categories).toContain('Mitra');
  });
});
