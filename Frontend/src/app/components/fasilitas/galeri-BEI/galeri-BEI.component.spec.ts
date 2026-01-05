import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GaleriBEIComponent } from './galeri-BEI.component';

describe('GaleriBEIComponent', () => {
  let component: GaleriBEIComponent;
  let fixture: ComponentFixture<GaleriBEIComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GaleriBEIComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(GaleriBEIComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have partners data', () => {
    expect(component.partners.length).toBe(4);
  });

  it('should have facilities data', () => {
    expect(component.facilities.length).toBe(6);
  });

  it('should have services data', () => {
    expect(component.services.length).toBe(5);
  });

  it('should have programs data', () => {
    expect(component.programs.length).toBe(4);
  });

  it('should have stats data', () => {
    expect(component.stats.length).toBe(4);
  });

  it('should have gallery images', () => {
    expect(component.galleryImages.length).toBe(12);
  });

  it('should have categories', () => {
    expect(component.categories.length).toBeGreaterThan(0);
    expect(component.categories).toContain('Semua');
  });

  it('should set active category', () => {
    component.setCategory('Fasilitas');
    expect(component.activeCategory).toBe('Fasilitas');
  });

  it('should filter images by category', () => {
    component.setCategory('Fasilitas');
    const filtered = component.getFilteredImages();
    filtered.forEach(img => {
      expect(img.category).toBe('Fasilitas');
    });
  });

  it('should show all images when category is "Semua"', () => {
    component.setCategory('Semua');
    const filtered = component.getFilteredImages();
    expect(filtered.length).toBe(component.galleryImages.length);
  });

  it('should open lightbox with correct image', () => {
    const testImage = component.galleryImages[0];
    component.openLightbox(testImage, 0);
    expect(component.lightboxOpen).toBe(true);
    expect(component.lightboxImage).toBe(testImage);
    expect(component.lightboxIndex).toBe(0);
  });

  it('should close lightbox', () => {
    component.lightboxOpen = true;
    component.closeLightbox();
    expect(component.lightboxOpen).toBe(false);
    expect(component.lightboxImage).toBe(null);
  });

  it('should navigate to next image', () => {
    component.setCategory('Semua');
    component.lightboxIndex = 0;
    component.nextImage();
    expect(component.lightboxIndex).toBe(1);
  });

  it('should navigate to previous image', () => {
    component.setCategory('Semua');
    component.lightboxIndex = 1;
    component.prevImage();
    expect(component.lightboxIndex).toBe(0);
  });

  it('should loop to last image when going prev from first', () => {
    component.setCategory('Semua');
    component.lightboxIndex = 0;
    component.prevImage();
    expect(component.lightboxIndex).toBe(component.galleryImages.length - 1);
  });

  it('should loop to first image when going next from last', () => {
    component.setCategory('Semua');
    const lastIndex = component.galleryImages.length - 1;
    component.lightboxIndex = lastIndex;
    component.nextImage();
    expect(component.lightboxIndex).toBe(0);
  });

  it('should have all gallery images with required fields', () => {
    component.galleryImages.forEach(img => {
      expect(img.url).toBeDefined();
      expect(img.title).toBeDefined();
      expect(img.category).toBeDefined();
    });
  });
});
