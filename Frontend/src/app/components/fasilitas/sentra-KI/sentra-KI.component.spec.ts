import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SentraKIComponent } from './sentra-KI.component';

describe('SentraKIComponent', () => {
  let component: SentraKIComponent;
  let fixture: ComponentFixture<SentraKIComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SentraKIComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SentraKIComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have HKI types', () => {
    expect(component.hkiTypes.length).toBe(6);
  });

  it('should have all HKI types with required fields', () => {
    component.hkiTypes.forEach(hki => {
      expect(hki.icon).toBeDefined();
      expect(hki.nama).toBeDefined();
      expect(hki.deskripsi).toBeDefined();
      expect(hki.durasi).toBeDefined();
      expect(hki.color).toBeDefined();
    });
  });

  it('should have unique colors for each HKI type', () => {
    const colors = component.hkiTypes.map(hki => hki.color);
    const uniqueColors = new Set(colors);
    expect(uniqueColors.size).toBe(colors.length);
  });

  it('should have services data', () => {
    expect(component.services.length).toBe(6);
  });

  it('should have all services with icon, name, and description', () => {
    component.services.forEach(service => {
      expect(service.icon).toBeDefined();
      expect(service.nama).toBeDefined();
      expect(service.deskripsi).toBeDefined();
    });
  });

  it('should have registration steps', () => {
    expect(component.registrationSteps.length).toBe(7);
  });

  it('should have registration steps in correct order', () => {
    component.registrationSteps.forEach((step, index) => {
      expect(step.step).toBe(index + 1);
    });
  });

  it('should have all registration steps with required fields', () => {
    component.registrationSteps.forEach(step => {
      expect(step.step).toBeDefined();
      expect(step.title).toBeDefined();
      expect(step.description).toBeDefined();
      expect(step.duration).toBeDefined();
    });
  });

  it('should have requirements data', () => {
    expect(component.requirements.length).toBe(4);
  });

  it('should have all requirements with category and items', () => {
    component.requirements.forEach(req => {
      expect(req.kategori).toBeDefined();
      expect(req.items.length).toBeGreaterThan(0);
    });
  });

  it('should have achievements data', () => {
    expect(component.achievements.length).toBe(4);
  });

  it('should have all achievements with icon, number, and label', () => {
    component.achievements.forEach(achievement => {
      expect(achievement.icon).toBeDefined();
      expect(achievement.number).toBeDefined();
      expect(achievement.label).toBeDefined();
    });
  });

  it('should have fees object', () => {
    expect(component.fees).toBeDefined();
    expect(component.fees.hakCipta).toBeDefined();
    expect(component.fees.merek).toBeDefined();
    expect(component.fees.paten).toBeDefined();
    expect(component.fees.desainIndustri).toBeDefined();
  });

  it('should have FAQs', () => {
    expect(component.faqs.length).toBe(3);
  });

  it('should have all FAQs with question and answer', () => {
    component.faqs.forEach(faq => {
      expect(faq.question).toBeDefined();
      expect(faq.answer).toBeDefined();
    });
  });

  it('should toggle FAQ correctly', () => {
    expect(component.activeFaq).toBe(null);
    
    component.toggleFaq(0);
    expect(component.activeFaq).toBe(0);
    
    component.toggleFaq(0);
    expect(component.activeFaq).toBe(null);
    
    component.toggleFaq(1);
    expect(component.activeFaq).toBe(1);
  });

  it('should only have one active FAQ at a time', () => {
    component.toggleFaq(0);
    expect(component.activeFaq).toBe(0);
    
    component.toggleFaq(1);
    expect(component.activeFaq).toBe(1);
  });

  it('should have HKI types including major categories', () => {
    const categories = component.hkiTypes.map(hki => hki.nama);
    expect(categories).toContain('Hak Cipta');
    expect(categories).toContain('Merek');
    expect(categories).toContain('Paten');
    expect(categories).toContain('Desain Industri');
  });

  it('should have valid duration formats', () => {
    component.hkiTypes.forEach(hki => {
      expect(hki.durasi).toBeTruthy();
      expect(hki.durasi.length).toBeGreaterThan(0);
    });
  });
});
