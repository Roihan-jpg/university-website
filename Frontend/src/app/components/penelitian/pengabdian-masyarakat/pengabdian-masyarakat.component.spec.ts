import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PengabdianMasyarakatComponent } from './pengabdian-masyarakat.component';

describe('PengabdianMasyarakatComponent', () => {
  let component: PengabdianMasyarakatComponent;
  let fixture: ComponentFixture<PengabdianMasyarakatComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PengabdianMasyarakatComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PengabdianMasyarakatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have programs data', () => {
    expect(component.programs.length).toBe(8);
  });

  it('should have stats data', () => {
    expect(component.stats.length).toBe(4);
  });

  it('should have kegiatan list', () => {
    expect(component.kegiatanList.length).toBeGreaterThan(0);
  });

  it('should have mitra list', () => {
    expect(component.mitra.length).toBe(6);
  });

  it('should have area fokus', () => {
    expect(component.areaFokus.length).toBe(4);
  });

  it('should have correct program categories', () => {
    const categories = [...new Set(component.programs.map(p => p.kategori))];
    expect(categories).toContain('Pemberdayaan');
    expect(categories).toContain('Teknologi');
    expect(categories).toContain('Ekonomi');
    expect(categories).toContain('Pendidikan');
  });

  it('should have kegiatan with required fields', () => {
    component.kegiatanList.forEach(kegiatan => {
      expect(kegiatan.judul).toBeDefined();
      expect(kegiatan.tanggal).toBeDefined();
      expect(kegiatan.lokasi).toBeDefined();
      expect(kegiatan.peserta).toBeGreaterThan(0);
      expect(kegiatan.kategori).toBeDefined();
    });
  });

  it('should have mitra with name and icon', () => {
    component.mitra.forEach(m => {
      expect(m.nama).toBeDefined();
      expect(m.icon).toBeDefined();
    });
  });

  it('should have area fokus with complete data', () => {
    component.areaFokus.forEach(area => {
      expect(area.judul).toBeDefined();
      expect(area.deskripsi).toBeDefined();
      expect(area.icon).toBeDefined();
    });
  });

  it('should have valid stats values', () => {
    component.stats.forEach(stat => {
      expect(stat.label).toBeDefined();
      expect(stat.value).toBeDefined();
      expect(stat.icon).toBeDefined();
    });
  });
});
