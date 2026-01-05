import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PerpustakaanComponent } from './perpustakaan.component';

describe('PerpustakaanComponent', () => {
  let component: PerpustakaanComponent;
  let fixture: ComponentFixture<PerpustakaanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PerpustakaanComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PerpustakaanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have quick access links', () => {
    expect(component.quickAccess.length).toBe(4);
  });

  it('should have all quick access with required fields', () => {
    component.quickAccess.forEach(access => {
      expect(access.icon).toBeDefined();
      expect(access.title).toBeDefined();
      expect(access.description).toBeDefined();
      expect(access.link).toBeDefined();
    });
  });

  it('should have stats data', () => {
    expect(component.stats.length).toBe(4);
  });

  it('should have collections data', () => {
    expect(component.collections.length).toBe(4);
  });

  it('should have all collections with items', () => {
    component.collections.forEach(collection => {
      expect(collection.icon).toBeDefined();
      expect(collection.nama).toBeDefined();
      expect(collection.deskripsi).toBeDefined();
      expect(collection.items.length).toBeGreaterThan(0);
    });
  });

  it('should have services data', () => {
    expect(component.services.length).toBe(6);
  });

  it('should have all services with number', () => {
    component.services.forEach(service => {
      expect(service.number).toBeDefined();
      expect(service.nama).toBeDefined();
      expect(service.deskripsi).toBeDefined();
    });
  });

  it('should have book categories', () => {
    expect(component.bookCategories.length).toBe(6);
  });

  it('should have all book categories with required fields', () => {
    component.bookCategories.forEach(category => {
      expect(category.kategori).toBeDefined();
      expect(category.jumlah).toBeGreaterThan(0);
      expect(category.icon).toBeDefined();
      expect(category.color).toBeDefined();
    });
  });

  it('should have unique colors for each book category', () => {
    const colors = component.bookCategories.map(cat => cat.color);
    const uniqueColors = new Set(colors);
    expect(uniqueColors.size).toBe(colors.length);
  });

  it('should have operating hours', () => {
    expect(component.operatingHours.length).toBe(4);
  });

  it('should have all operating hours with day and time', () => {
    component.operatingHours.forEach(hour => {
      expect(hour.hari).toBeDefined();
      expect(hour.jam).toBeDefined();
    });
  });

  it('should have library rules', () => {
    expect(component.rules.length).toBe(6);
  });

  it('should have all rules with icon and text', () => {
    component.rules.forEach(rule => {
      expect(rule.icon).toBeDefined();
      expect(rule.text).toBeDefined();
    });
  });

  it('should have correct total book count', () => {
    const totalBooks = component.bookCategories.reduce((sum, cat) => sum + cat.jumlah, 0);
    expect(totalBooks).toBeGreaterThan(0);
  });

  it('should have services numbered sequentially', () => {
    const numbers = component.services.map(s => s.number);
    expect(numbers).toEqual(['01', '02', '03', '04', '05', '06']);
  });
});
